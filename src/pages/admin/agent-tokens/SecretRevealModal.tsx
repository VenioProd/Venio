import { useI18n } from '../../../context/I18nContext'
import SecretRevealDialog from '../../../components/ui/SecretRevealDialog'

interface Props {
  secret: string
  tokenName: string
  onClose: () => void
}

/** Secret du token agent, affiché une seule fois : fermeture protégée (audit UX-08). */
export default function SecretRevealModal({ secret, tokenName, onClose }: Props) {
  const { t } = useI18n()
  return (
    <SecretRevealDialog
      title={t('adminTech.agentTokens.createdTitle', { name: tokenName })}
      warning={t('adminTech.agentTokens.secretWarning')}
      secrets={[
        {
          value: secret,
          copyLabel: t('adminTech.agentTokens.copySecret'),
          copiedLabel: t('adminTech.agentTokens.copied'),
        },
      ]}
      closeLabel={t('adminTech.agentTokens.copiedClose')}
      onClose={onClose}
    />
  )
}
