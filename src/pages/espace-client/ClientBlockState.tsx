import LoadError from '../../components/ui/LoadError'
import { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'

interface Props {
  resource: { status: 'loading' | 'ready' | 'error'; reload: () => Promise<void> }
  error: MessageKey
}

export default function ClientBlockState({ resource, error }: Props) {
  const { t } = useI18n()
  if (resource.status === 'error') return <LoadError message={t(error)} onRetry={resource.reload} />
  if (resource.status === 'loading') return <p role="status">{t('client.project.loadingBlock')}</p>
  return null
}
