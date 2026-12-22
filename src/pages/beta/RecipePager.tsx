import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useI18n } from '../../context/I18nContext'

export default function RecipePager({
  current,
  pages,
  onChange,
  footer,
  disabled = false,
}: {
  footer?: boolean
  disabled?: boolean
  current: number
  pages: number
  onChange: (page: number) => void
}) {
  const { t } = useI18n()
  if (pages < 2) return null
  const suffix = footer ? ' · ' + (current + 1) + ' / ' + pages : ''
  return (
    <div className="recipe-pager">
      <button
        type="button"
        disabled={disabled || !current}
        aria-label={t('beta.recipe.previous') + suffix}
        onClick={() => onChange(current - 1)}
      >
        <ChevronLeft size={16} aria-hidden />
      </button>
      <select
        aria-label={t('beta.recipe.page') + suffix}
        disabled={disabled}
        value={current}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {Array.from({ length: pages }, (_, i) => (
          <option key={i} value={i}>
            {i + 1} / {pages}
          </option>
        ))}
      </select>
      <button
        type="button"
        disabled={disabled || current === pages - 1}
        aria-label={t('beta.recipe.next') + suffix}
        onClick={() => onChange(current + 1)}
      >
        <ChevronRight size={16} aria-hidden />
      </button>
    </div>
  )
}
