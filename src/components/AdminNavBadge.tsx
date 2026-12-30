import type { AdminBadges } from '../hooks/useAdminBadges'
import { useI18n } from '../context/I18nContext'

/** Pastille de compteur d'une entrée de navigation ; rien à zéro. */
const AdminNavBadge = ({ badge }: { badge: AdminBadges[keyof AdminBadges] }) => {
  const { t } = useI18n()
  if (!badge?.count) return null
  return (
    <span className="admin-nav-badge" aria-label={t(badge.label, { count: badge.count })}>
      {badge.count > 99 ? '99+' : badge.count}
    </span>
  )
}

export default AdminNavBadge
