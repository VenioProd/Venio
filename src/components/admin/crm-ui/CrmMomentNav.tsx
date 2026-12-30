import { Link } from 'react-router-dom'
import { useCurrentInView } from '../../../hooks/useCurrentInView'
import './crm-ui.css'

export interface CrmMomentLink {
  id: string
  label: string
  to: string
  /** Une ligne sous le libellé, seulement si elle repose sur une donnée réelle. */
  hint?: string
  current?: boolean
}

/** Moments du CRM, écrits en grand en tête de chaque écran : le moment courant sert de titre. */
export default function CrmMomentNav({ label, moments }: { label: string; moments: readonly CrmMomentLink[] }) {
  const strip = useCurrentInView<HTMLUListElement>(moments.find((moment) => moment.current)?.id)
  return (
    <nav aria-label={label}>
      <ul className="crm-ui-moments" ref={strip}>
        {moments.map((moment) => (
          <li key={moment.id}>
            <Link
              className="crm-ui-moment"
              to={moment.to}
              aria-current={moment.current ? 'page' : undefined}
              data-moment={moment.id}
            >
              <span className="crm-ui-moment__label">{moment.label}</span>
              {moment.hint && <span className="crm-ui-moment__hint">{moment.hint}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
