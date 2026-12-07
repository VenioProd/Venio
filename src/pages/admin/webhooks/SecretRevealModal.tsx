import { useI18n } from '../../../context/I18nContext'
import SecretRevealDialog from '../../../components/ui/SecretRevealDialog'

interface Props {
  secret: string
  endpointName: string
  onClose: () => void
}

/**
 * Révélation unique du secret d'un endpoint : le serveur ne le renverra
 * jamais plus, l'avertissement doit donc être explicite et la fermeture
 * protégée (audit UX-08).
 */
export default function SecretRevealModal({ secret, endpointName, onClose }: Props) {
  const { t } = useI18n()
  return (
    <SecretRevealDialog
      title={t('adminTech.webhooks.secretTitle', { name: endpointName })}
      warning={
        <>
          {t('adminTech.webhooks.secretWarningLead')} <code>X-Venio-Signature</code>{' '}
          {t('adminTech.webhooks.secretWarningTail')}
        </>
      }
      secrets={[
        {
          value: secret,
          copyLabel: t('adminTech.webhooks.copySecret'),
          copiedLabel: t('adminTech.webhooks.copied'),
        },
      ]}
      closeLabel={t('adminTech.webhooks.copiedClose')}
      onClose={onClose}
    />
  )
}
