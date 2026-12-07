import { useI18n } from '../../../../context/I18nContext'
import SecretRevealDialog from '../../../../components/ui/SecretRevealDialog'

interface RotateKeyModalProps {
  apiKey: string
  webhookSecret: string
  warning?: string
  /** Création d'une source : titre et avertissement propres (sinon ceux de la rotation). */
  mode?: 'rotate' | 'create'
  onClose: () => void
}

/**
 * Clé API et secret webhook d'une source externe, affichés une seule fois :
 * fermeture protégée tant qu'ils n'ont pas été copiés (audit UX-08).
 */
export default function RotateKeyModal({
  apiKey,
  webhookSecret,
  warning,
  mode = 'rotate',
  onClose,
}: RotateKeyModalProps) {
  const { t } = useI18n()
  return (
    <SecretRevealDialog
      title={mode === 'create' ? t('accVat.src.credsHeading') : t('accVat.esd.rotateHeading')}
      warning={
        <>
          {mode === 'create' ? t('accVat.src.credsWarning') : t('accVat.esd.rotateWarning')}
          {warning && <div style={{ marginTop: 6, fontSize: '0.82rem', opacity: 0.85 }}>{warning}</div>}
        </>
      }
      secrets={[
        {
          label: mode === 'create' ? t('accVat.src.apiKeyHeading') : t('accVat.esd.apiKey'),
          value: apiKey,
          copyLabel: t('accVat.src.copyKey'),
          copiedLabel: t('accVat.modal.copied'),
        },
        {
          label: t('accVat.esd.webhookSecret'),
          value: webhookSecret,
          copyLabel: t('accVat.src.copySecret'),
          copiedLabel: t('accVat.modal.copied'),
        },
      ]}
      closeLabel={t('accVat.src.noted')}
      onClose={onClose}
    />
  )
}
