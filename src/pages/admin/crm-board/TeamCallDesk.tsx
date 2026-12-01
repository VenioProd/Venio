import '../../espace-client/ClientPortal.css'
import '../AdminPortal.css'
import './crm.css'
import './teamCallDesk.css'
import { CallDesk } from '../../commercial/CommercialCalls'
import { teamDesk } from './teamDeskApi'
import { useCrmProject } from '../../../lib/crmProject'

/** File d'appels de l'équipe : l'écran du commercial, branché sur `/api/admin/call-desk`. */
export default function TeamCallDesk() {
  const [project] = useCrmProject()
  return (
    <section className="crm-call-desk">
      {/* Nouveau projet, nouvelle file : le poste repart de zéro (l'appel en cours vit dans le dock). */}
      <CallDesk key={project} desk={teamDesk} />
    </section>
  )
}
