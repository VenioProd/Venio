import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { safeReturnTo } from '../lib/returnTo'

interface ProtectedRouteProps {
  children: React.ReactNode
  role?: string | string[]
  redirectTo: string
}

const ProtectedRoute = ({ children, role, redirectTo }: ProtectedRouteProps) => {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <div className="portal-spinner" />
      </div>
    )
  }

  if (!user) {
    // Audit parcours P5 : revenir sur la page demandée après la connexion.
    const returnTo = safeReturnTo(`${location.pathname}${location.search}`)
    const target =
      returnTo && !redirectTo.includes('?') ? `${redirectTo}?returnTo=${encodeURIComponent(returnTo)}` : redirectTo
    return <Navigate to={target} replace />
  }

  if (role) {
    const allowedRoles = Array.isArray(role) ? role : [role]
    if (!allowedRoles.includes(user.role)) {
      return <Navigate to={redirectTo} replace />
    }
  }

  return children
}

export default ProtectedRoute
