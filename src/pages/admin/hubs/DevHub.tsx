import { lazyWithRetry as lazy } from '../../../lib/lazyWithRetry'
import AdminHub from './AdminHub'
import { ADMIN_HUBS } from '../../../lib/adminHubs'

const DevWorkspace = lazy(() => import('../dev-workspace'))
const Roadmap = lazy(() => import('../dev-workspace/Roadmap'))
const DevIdeas = lazy(() => import('../dev-workspace/IdeasBox'))
const BetaWorkspace = lazy(() => import('../beta'))

export default function DevHub() {
  return (
    <AdminHub
      definition={ADMIN_HUBS.dev}
      panels={{
        workspace: <DevWorkspace />,
        roadmap: <Roadmap />,
        idees: <DevIdeas />,
        recette: <BetaWorkspace />,
      }}
    />
  )
}
