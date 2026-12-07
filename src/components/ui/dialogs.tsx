import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import Modal from './Modal'
import ConfirmDialog, { type ConfirmVariant } from './ConfirmDialog'
import { translate } from '../../i18n'

/**
 * Remplaçants de `window.confirm`, `window.alert` et `window.prompt` (audit UX-03).
 *
 * Appelables depuis n'importe où (composant, hook, module `lib/`) : ils renvoient une
 * promesse et s'affichent dans l'hôte `<DialogHost />` monté par l'application. Si aucun
 * hôte n'est monté (test isolé, page hors App), un hôte autonome est créé à la volée.
 */

export interface ConfirmOptions {
  title?: string
  message?: ReactNode
  /** Toujours explicite pour une action destructive : « Supprimer la mission ». */
  confirmLabel?: string
  cancelLabel?: string
  variant?: ConfirmVariant
  /** Texte à recopier avant que la confirmation ne s'active (action irréversible). */
  requireText?: string
  requireTextLabel?: ReactNode
}

export interface AlertOptions {
  title?: string
  message: ReactNode
  okLabel?: string
}

export interface PromptOptions {
  title: string
  message?: ReactNode
  label?: string
  placeholder?: string
  initialValue?: string
  confirmLabel?: string
  cancelLabel?: string
  multiline?: boolean
  maxLength?: number
  /** Valeur vide autorisée (sinon « Champ requis »). */
  allowEmpty?: boolean
  inputType?: 'text' | 'datetime-local' | 'date' | 'number'
  inputMode?: 'text' | 'numeric'
  autoComplete?: string
  validate?: (value: string) => string | null
}

type Request =
  | { id: number; kind: 'confirm'; options: ConfirmOptions; resolve: (value: boolean) => void }
  | { id: number; kind: 'alert'; options: AlertOptions; resolve: () => void }
  | { id: number; kind: 'prompt'; options: PromptOptions; resolve: (value: string | null) => void }

let queue: Request[] = []
let nextId = 1
const listeners = new Set<() => void>()
let mountedHosts = 0
let fallbackRoot: Root | null = null

function emit() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function snapshot() {
  return queue
}

function ensureHost() {
  if (mountedHosts > 0 || fallbackRoot || typeof document === 'undefined') return
  const node = document.createElement('div')
  node.setAttribute('data-dialog-host', '')
  document.body.appendChild(node)
  fallbackRoot = createRoot(node)
  fallbackRoot.render(<DialogHost standalone />)
}

function enqueue(request: Request) {
  queue = [...queue, request]
  ensureHost()
  emit()
}

function settle(id: number) {
  queue = queue.filter((request) => request.id !== id)
  emit()
}

export function confirmDialog(options: ConfirmOptions | string): Promise<boolean> {
  const opts = typeof options === 'string' ? { message: options } : options
  return new Promise((resolve) => enqueue({ id: nextId++, kind: 'confirm', options: opts, resolve }))
}

export function alertDialog(options: AlertOptions | string): Promise<void> {
  const opts = typeof options === 'string' ? { message: options } : options
  return new Promise((resolve) => enqueue({ id: nextId++, kind: 'alert', options: opts, resolve }))
}

export function promptDialog(options: PromptOptions): Promise<string | null> {
  return new Promise((resolve) => enqueue({ id: nextId++, kind: 'prompt', options, resolve }))
}

/** Tests : ferme tout ce qui est ouvert (les promesses se résolvent comme une annulation). */
export function resetDialogs() {
  for (const request of queue) {
    if (request.kind === 'confirm') request.resolve(false)
    else if (request.kind === 'prompt') request.resolve(null)
    else request.resolve()
  }
  queue = []
  emit()
}

export function DialogHost({ standalone = false }: { standalone?: boolean }) {
  const requests = useSyncExternalStore(subscribe, snapshot, snapshot)

  useEffect(() => {
    mountedHosts += 1
    // L'hôte de l'application remplace l'hôte autonome éventuel (jamais deux boîtes à la fois).
    if (!standalone && fallbackRoot) {
      const root = fallbackRoot
      fallbackRoot = null
      queueMicrotask(() => root.unmount())
    }
    return () => {
      mountedHosts -= 1
    }
  }, [standalone])

  // Une seule boîte à la fois, dans l'ordre d'arrivée.
  const current = requests[0]
  if (!current) return null

  if (current.kind === 'confirm') {
    const { options } = current
    return (
      <ConfirmDialog
        key={current.id}
        open
        title={options.title || translate('shell.confirm.defaultTitle')}
        message={options.message}
        confirmLabel={options.confirmLabel}
        cancelLabel={options.cancelLabel}
        variant={options.variant ?? 'info'}
        requireText={options.requireText}
        requireTextLabel={options.requireTextLabel}
        onConfirm={() => {
          settle(current.id)
          current.resolve(true)
        }}
        onCancel={() => {
          settle(current.id)
          current.resolve(false)
        }}
      />
    )
  }

  if (current.kind === 'alert') {
    return <AlertBox key={current.id} request={current} />
  }

  return <PromptBox key={current.id} request={current} />
}

function AlertBox({ request }: { request: Extract<Request, { kind: 'alert' }> }) {
  const okRef = useRef<HTMLButtonElement>(null)
  const close = () => {
    settle(request.id)
    request.resolve()
  }
  return (
    <Modal
      open
      onClose={close}
      title={request.options.title || translate('shell.dialog.alertTitle')}
      description={request.options.message}
      role="alertdialog"
      size="sm"
      initialFocusRef={okRef}
      footer={
        <button
          ref={okRef}
          type="button"
          className="confirm-modal__btn confirm-modal__btn--confirm confirm-modal__btn--info"
          onClick={close}
        >
          {request.options.okLabel ?? translate('shell.dialog.ok')}
        </button>
      }
    />
  )
}

function PromptBox({ request }: { request: Extract<Request, { kind: 'prompt' }> }) {
  const { options } = request
  return (
    <PromptForm
      options={options}
      onSubmit={(value) => {
        settle(request.id)
        request.resolve(value)
      }}
      onCancel={() => {
        settle(request.id)
        request.resolve(null)
      }}
    />
  )
}

export function PromptForm({
  options,
  onSubmit,
  onCancel,
}: {
  options: PromptOptions
  onSubmit: (value: string) => void
  onCancel: () => void
}) {
  const [value, setValue] = useState(options.initialValue ?? '')
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null)
  const inputId = `prompt-${useId()}`
  const errorId = `${inputId}-error`

  const submit = () => {
    const trimmed = value.trim()
    if (!trimmed && !options.allowEmpty) {
      setError(translate('shell.prompt.required'))
      inputRef.current?.focus()
      return
    }
    const validation = options.validate?.(trimmed) ?? null
    if (validation) {
      setError(validation)
      inputRef.current?.focus()
      return
    }
    onSubmit(trimmed)
  }

  const fieldProps = {
    id: inputId,
    ref: inputRef,
    className: `prompt-modal__input${options.multiline ? ' prompt-modal__input--multiline' : ''}`,
    value,
    placeholder: options.placeholder,
    maxLength: options.maxLength,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    'aria-label': options.label ? undefined : options.title,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValue(event.target.value)
      setError(null)
    },
  }

  return (
    <Modal
      open
      onClose={onCancel}
      title={options.title}
      description={options.message}
      size="sm"
      initialFocusRef={inputRef}
      closeOnBackdrop={false}
      onSubmit={submit}
      footer={
        <>
          <button type="button" className="confirm-modal__btn confirm-modal__btn--cancel" onClick={onCancel}>
            {options.cancelLabel ?? translate('common.cancel')}
          </button>
          <button type="submit" className="confirm-modal__btn confirm-modal__btn--confirm confirm-modal__btn--info">
            {options.confirmLabel ?? translate('shell.prompt.submit')}
          </button>
        </>
      }
    >
      {options.label ? (
        <label className="prompt-modal__label" htmlFor={inputId}>
          {options.label}
        </label>
      ) : null}
      {options.multiline ? (
        <textarea
          {...fieldProps}
          rows={4}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
              event.preventDefault()
              submit()
            }
          }}
        />
      ) : (
        <input
          {...fieldProps}
          type={options.inputType ?? 'text'}
          inputMode={options.inputMode}
          autoComplete={options.autoComplete ?? 'off'}
        />
      )}
      {error && (
        <p id={errorId} className="prompt-modal__error" role="alert">
          {error}
        </p>
      )}
    </Modal>
  )
}
