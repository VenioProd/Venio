import Foundation
import SwiftData
import Synchronization
import Testing
@testable import VenioCore

// Élévation MFA de l'app native : un compte 2FA reçoit MFA_STEP_UP_REQUIRED sur
// une action sensible plus de 15 min après la connexion de l'appareil.

private final class StepUpTokens: TokenStore {
    private let value: Mutex<StoredSession?>
    private let installation = UUID()
    init(_ session: StoredSession?) { value = Mutex(session) }
    func load() throws -> StoredSession? { value.withLock { $0 } }
    func save(_ session: StoredSession) throws { value.withLock { $0 = session } }
    func clear() throws { value.withLock { $0 = nil } }
    func installationID() throws -> UUID { installation }
}
private actor StepUpTransport: HTTPTransport {
    let handler: @Sendable (URLRequest) async throws -> (Int, Data)
    private(set) var requests: [URLRequest] = []
    init(_ handler: @escaping @Sendable (URLRequest) async throws -> (Int, Data)) { self.handler = handler }
    func send(_ request: URLRequest) async throws -> (Data, HTTPURLResponse) {
        requests.append(request)
        let (status, data) = try await handler(request)
        return (data, HTTPURLResponse(url: request.url!, statusCode: status, httpVersion: nil, headerFields: nil)!)
    }
    var paths: [String] { requests.map { $0.url!.path } }
}
private actor Prompts {
    private(set) var retries: [Bool] = []
    private var answers: [StepUpCredential?]
    init(_ answers: [StepUpCredential?]) { self.answers = answers }
    func next(_ retry: Bool) -> StepUpCredential? {
        retries.append(retry)
        return answers.isEmpty ? nil : answers.removeFirst()
    }
}

private let base = URL(string: "https://transport.invalid")!
private let device = Device(id: "device", name: "Test", platform: "ios", model: "iPhone", osVersion: "27", appVersion: "1", createdAt: .distantPast, lastSeenAt: .distantPast, expiresAt: .distantFuture, pushEnabled: false, current: true)
private let user = MobileUser(id: "user", name: "Test", email: "test@example.invalid", role: "ADMIN", permissions: ["view_billing"])
private let stale = TokenPair(accessToken: "fixture-access-stale", accessTokenExpiresAt: .distantFuture, refreshToken: "fixture-refresh", refreshTokenExpiresAt: .distantFuture)
private let required = Data(#"{"error":"MFA_STEP_UP_REQUIRED","code":"MFA_STEP_UP_REQUIRED"}"#.utf8)
private let elevated = Data(#"{"accessToken":"fixture-access-elevated","accessTokenExpiresAt":"2099-01-01T00:00:00.000Z","mfaVerifiedAt":1}"#.utf8)

private func session(_ transport: StepUpTransport, _ tokens: StepUpTokens) async throws -> AuthSession {
    let store = SyncStore(modelContainer: try ModelContainer(for: Schema([SyncedRecord.self, SyncCursor.self, PendingWrite.self]),
        configurations: ModelConfiguration(isStoredInMemoryOnly: true)))
    let auth = try AuthSession(baseURL: base, transport: transport, tokenStore: tokens,
        deviceInfo: DeviceInfo(platform: "ios", name: "Test", model: "iPhone", osVersion: "27", appVersion: "1"), dataStore: store)
    try await auth.restore()
    return auth
}
private func sensitive() -> URLRequest {
    var request = URLRequest(url: base.appendingPathComponent("api/admin/billing/invoices/1/send"))
    request.httpMethod = "POST"
    return request
}
/// Serveur minimal : l'action sensible exige l'access token élevé ; seul le code 654321 est accepté.
private func server(_ request: URLRequest) -> (Int, Data) {
    let bearer = request.value(forHTTPHeaderField: "Authorization")
    if request.url!.path == "/api/auth/mobile/step-up" {
        let body = (try? JSONSerialization.jsonObject(with: request.httpBody ?? Data())) as? [String: String] ?? [:]
        if body["code"] == "654321" || body["recoveryCode"] == "abcd-efgh" { return (200, elevated) }
        return (403, Data(#"{"error":"Code MFA invalide","code":"MFA_STEP_UP_INVALID"}"#.utf8))
    }
    return bearer == "Bearer fixture-access-elevated" ? (200, Data(#"{"ok":true}"#.utf8)) : (403, required)
}

@Test func stepUpAsksForCodeRetriesAndReplaysWithElevatedToken() async throws {
    let tokens = StepUpTokens(StoredSession(tokens: stale, user: user, device: device))
    let transport = StepUpTransport { server($0) }
    let auth = try await session(transport, tokens)
    let prompts = Prompts([.totp("000 000"), .totp("654 321")])
    await auth.setStepUpPrompt { retry in await prompts.next(retry) }

    let (_, response) = try await auth.send(sensitive())

    #expect(response.statusCode == 200)
    #expect(await prompts.retries == [false, true])
    #expect(await transport.paths == ["/api/admin/billing/invoices/1/send", "/api/auth/mobile/step-up",
                                      "/api/auth/mobile/step-up", "/api/admin/billing/invoices/1/send"])
    let stepUp = await transport.requests[2]
    #expect(stepUp.value(forHTTPHeaderField: "Authorization") == "Bearer fixture-access-stale")
    let body = try JSONSerialization.jsonObject(with: stepUp.httpBody!) as? [String: String]
    #expect(body == ["code": "654321"])
    // L'access token élevé est conservé ; le refresh token ne change pas.
    #expect(try tokens.load()?.tokens.accessToken == "fixture-access-elevated")
    #expect(try tokens.load()?.tokens.refreshToken == "fixture-refresh")
}

@Test func stepUpAcceptsRecoveryCode() async throws {
    let tokens = StepUpTokens(StoredSession(tokens: stale, user: user, device: device))
    let transport = StepUpTransport { server($0) }
    let auth = try await session(transport, tokens)
    await auth.setStepUpPrompt { _ in .recovery(" abcd-efgh ") }
    #expect(try await auth.send(sensitive()).1.statusCode == 200)
}

@Test func cancelledOrMissingPromptReturnsTheRefusal() async throws {
    for prompt in [nil, { @Sendable (_: Bool) async -> StepUpCredential? in nil }] as [StepUpPrompt?] {
        let tokens = StepUpTokens(StoredSession(tokens: stale, user: user, device: device))
        let transport = StepUpTransport { server($0) }
        let auth = try await session(transport, tokens)
        await auth.setStepUpPrompt(prompt)
        let (data, response) = try await auth.send(sensitive())
        #expect(response.statusCode == 403)
        #expect(HTTPFailure(data: data, response: response).code == "MFA_STEP_UP_REQUIRED")
        #expect(await transport.paths == ["/api/admin/billing/invoices/1/send"])
        #expect(await auth.state != .signedOut)
    }
}

@Test func repeatedInvalidCodesStopAfterThreeAttempts() async throws {
    let tokens = StepUpTokens(StoredSession(tokens: stale, user: user, device: device))
    let transport = StepUpTransport { server($0) }
    let auth = try await session(transport, tokens)
    let prompts = Prompts([.totp("111111"), .totp("222222"), .totp("333333"), .totp("654321")])
    await auth.setStepUpPrompt { retry in await prompts.next(retry) }
    await #expect(throws: LoginFailure.self) { _ = try await auth.send(sensitive()) }
    #expect(await prompts.retries.count == 3)
    #expect(try tokens.load()?.tokens.accessToken == "fixture-access-stale")
}

@Test func concurrentRefusalsShareOnePrompt() async throws {
    let tokens = StepUpTokens(StoredSession(tokens: stale, user: user, device: device))
    let transport = StepUpTransport { server($0) }
    let auth = try await session(transport, tokens)
    let prompts = Prompts([.totp("654321")])
    await auth.setStepUpPrompt { retry in
        try? await Task.sleep(for: .milliseconds(50))
        return await prompts.next(retry)
    }
    try await withThrowingTaskGroup(of: Int.self) { group in
        for _ in 0..<3 { group.addTask { try await auth.send(sensitive()).1.statusCode } }
        for try await status in group { #expect(status == 200) }
    }
    #expect(await prompts.retries == [false])
}

@Test func legacyErrorFieldCarriesTheMachineCode() {
    let response = HTTPURLResponse(url: base, statusCode: 403, httpVersion: nil, headerFields: nil)!
    #expect(HTTPFailure(data: Data(#"{"error":"MFA_STEP_UP_REQUIRED"}"#.utf8), response: response).code == "MFA_STEP_UP_REQUIRED")
    #expect(HTTPFailure(data: Data(#"{"error":"Accès refusé"}"#.utf8), response: response).code == "HTTP_403")
}
