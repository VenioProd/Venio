#if !os(watchOS)
import Foundation
import Observation
import SwiftUI
import VenioCore
import VenioTheme

/// Relie la demande d'élévation MFA de `AuthSession` à une feuille SwiftUI : la
/// requête refusée attend ici que l'utilisateur saisisse son code ou renonce.
@Observable @MainActor public final class StepUpPromptModel {
    public struct Request: Identifiable, Equatable { public let id = UUID(); public let retry: Bool }
    public private(set) var request: Request?
    private var continuation: CheckedContinuation<StepUpCredential?, Never>?

    public init() {}

    public func ask(retry: Bool) async -> StepUpCredential? {
        // Une demande encore ouverte est abandonnée : une seule feuille à la fois.
        finish(nil)
        let id = UUID()
        return await withTaskCancellationHandler {
            await withCheckedContinuation { continuation in
                self.continuation = continuation
                self.request = Request(retry: retry)
                self.pendingID = id
            }
        } onCancel: {
            Task { @MainActor [weak self] in if self?.pendingID == id { self?.finish(nil) } }
        }
    }
    private var pendingID: UUID?

    public func submit(_ credential: StepUpCredential) { finish(credential) }
    public func cancel() { finish(nil) }

    private func finish(_ value: StepUpCredential?) {
        let pending = continuation
        continuation = nil
        request = nil
        pendingID = nil
        pending?.resume(returning: value)
    }
}

struct StepUpSheet: View {
    @Environment(\.locale) private var locale
    let model: StepUpPromptModel
    let retry: Bool
    @State private var code = ""
    @State private var recovery = false
    var body: some View {
        NavigationStack {
            VStack(alignment: .leading, spacing: 18) {
                VText("Vérification requise").font(.title2.bold())
                VText("Saisissez le code de votre application d’authentification pour confirmer cette action.")
                TextField(CommercialStrings.text(recovery ? "Code de secours" : "Code de vérification", locale: locale), text: $code)
                    .textContentType(.oneTimeCode).textFieldStyle(.roundedBorder)
                    #if os(iOS)
                    .keyboardType(recovery ? .asciiCapable : .numberPad).textInputAutocapitalization(.never).autocorrectionDisabled()
                    #endif
                    .onSubmit(submit)
                Toggle(isOn: $recovery) { VText("Utiliser un code de secours") }
                    .onChange(of: recovery) { _, _ in code = "" }
                if retry { MobileErrorView(key: "Code de vérification invalide") }
                HStack {
                    Button { model.cancel() } label: { VText("Annuler") }
                    Spacer()
                    Button(action: submit) { VText("Valider") }.venioPrimaryButton()
                        .disabled(code.trimmingCharacters(in: .whitespaces).isEmpty)
                }
                Spacer(minLength: 0)
            }.padding()
        }
        .interactiveDismissDisabled()
    }
    private func submit() {
        let value = code.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !value.isEmpty else { return }
        model.submit(recovery ? .recovery(value) : .totp(value))
    }
}
#endif
