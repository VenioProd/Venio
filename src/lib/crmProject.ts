import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CRM_PROJECTS } from '../pages/admin/crm-board/constants'

/**
 * Projet actif du CRM (Artosera, Arrow, Venio…). Il vit dans l'adresse (`?project=`), pour qu'un lien garde le
 * projet, et se retient d'une visite à l'autre dans le navigateur. Vide : tous les projets.
 */
export const CRM_PROJECT_PARAM = 'project'
const STORAGE_KEY = 'venio.crm.project'

export function isCrmProject(value: unknown): value is string {
  return typeof value === 'string' && CRM_PROJECTS.some((project) => project.key === value)
}

/** Projet retenu par ce navigateur ; `null` si aucun choix n'a été fait (ou stockage indisponible). */
export function storedCrmProject(): string | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === '' || isCrmProject(value) ? value : null
  } catch {
    return null
  }
}

export function storeCrmProject(project: string) {
  try {
    localStorage.setItem(STORAGE_KEY, isCrmProject(project) ? project : '')
  } catch {}
}

/** Ajoute le projet actif à une adresse du CRM (sans écraser un `project` déjà présent). */
export function withCrmProject(to: string, project: string): string {
  if (!isCrmProject(project)) return to
  const [path, hash = ''] = to.split('#')
  const [base, search = ''] = path!.split('?')
  const params = new URLSearchParams(search)
  if (!params.has(CRM_PROJECT_PARAM)) params.set(CRM_PROJECT_PARAM, project)
  return `${base}?${params}${hash ? `#${hash}` : ''}`
}

export function useCrmProject(): [string, (project: string) => void] {
  const [params, setParams] = useSearchParams()
  const raw = params.get(CRM_PROJECT_PARAM) ?? ''
  const project = isCrmProject(raw) ? raw : ''
  const setProject = useCallback(
    (next: string) => {
      storeCrmProject(next)
      setParams(
        (current) => {
          const updated = new URLSearchParams(current)
          if (isCrmProject(next)) updated.set(CRM_PROJECT_PARAM, next)
          else updated.delete(CRM_PROJECT_PARAM)
          return updated
        },
        { replace: true },
      )
    },
    [setParams],
  )
  return [project, setProject]
}

/** File de travail du CRM, restreinte au projet actif : ses compteurs alimentent la coque. */
export function worklistUrl(project: string): string {
  return isCrmProject(project) ? `/api/admin/crm/worklist?project=${project}` : '/api/admin/crm/worklist'
}
