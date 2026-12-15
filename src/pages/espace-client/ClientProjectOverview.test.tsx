import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ClientProjectOverview, { nextDeadline, stepStates } from './ClientProjectOverview'
import type { Project, ProjectPhase } from '../../types/project.types'

const project = { _id: 'p1', name: 'Site vitrine', status: 'EN_COURS' } as Project
const phase = (over: Partial<ProjectPhase>): ProjectPhase =>
  ({
    _id: 'ph',
    title: 'Maquette',
    order: 0,
    dueAt: null,
    status: 'A_VENIR',
    requiresClientValidation: false,
    linkedItems: [],
    validation: {},
    revisionRequests: [],
    ...over,
  }) as ProjectPhase

const renderOverview = (props: Partial<Parameters<typeof ClientProjectOverview>[0]> = {}) => {
  const onOpenTab = vi.fn()
  render(
    <MemoryRouter>
      <ClientProjectOverview
        project={project}
        phases={[]}
        taskProgress={null}
        canWrite
        onOpenTab={onOpenTab}
        {...props}
      />
    </MemoryRouter>,
  )
  return onOpenTab
}

describe('ClientProjectOverview', () => {
  it('calcule l’avancement depuis les étapes et signale la validation attendue', () => {
    const onOpenTab = renderOverview({
      phases: [
        phase({ _id: 'a', status: 'TERMINEE' }),
        phase({ _id: 'b', title: 'Design', status: 'EN_ATTENTE_VALIDATION', requiresClientValidation: true }),
      ],
    })
    expect(screen.getByText('50%')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Design')
    fireEvent.click(screen.getByRole('button', { name: /valider/i }))
    expect(onOpenTab).toHaveBeenCalledWith('progress')
  })

  it('n’affiche le lien d’aperçu que s’il est en https', () => {
    renderOverview({ project: { ...project, previewUrl: 'javascript:alert(1)' } })
    expect(screen.queryByRole('link', { name: /visualiser/i })).toBeNull()
  })

  it('affiche l’aperçu https et la demande de modification liée au projet', () => {
    renderOverview({ project: { ...project, previewUrl: 'https://preview.example.com/' } })
    expect(screen.getByRole('link', { name: /visualiser/i })).toHaveAttribute('href', 'https://preview.example.com/')
    expect(screen.getByRole('link', { name: /modification/i })).toHaveAttribute(
      'href',
      '/espace-client/demandes/nouvelle?projectId=p1',
    )
  })

  it('en mode manuel, affiche le pourcentage choisi sans le détail réel des étapes', () => {
    renderOverview({
      project: { ...project, progressMode: 'MANUAL', progressManualPercent: 30 },
      phases: [phase({ _id: 'a', status: 'TERMINEE' }), phase({ _id: 'b', status: 'TERMINEE' })],
    })
    expect(screen.getByText('30%')).toBeInTheDocument()
    expect(screen.queryByText(/étape\(s\) sur/)).toBeNull()
  })

  it('calcule l’état des points d’étapes, en auto comme en manuel', () => {
    const ps = [
      phase({ _id: 'a', status: 'TERMINEE' }),
      phase({ _id: 'b', status: 'EN_ATTENTE_VALIDATION', requiresClientValidation: true }),
      phase({ _id: 'c' }),
    ]
    expect(stepStates(ps, null)).toEqual(['done', 'waiting', 'todo'])
    expect(stepStates(ps, 40)).toEqual(['done', 'current', 'todo'])
    expect(stepStates(ps, 0)).toEqual(['current', 'todo', 'todo'])
    expect(stepStates(ps, 100)).toEqual(['done', 'done', 'done'])
  })

  it('masque les actions d’écriture pour un lecteur', () => {
    renderOverview({ canWrite: false })
    expect(screen.queryByRole('link', { name: /modification/i })).toBeNull()
  })

  it('choisit la prochaine échéance à venir', () => {
    const now = new Date('2026-01-10')
    const d = nextDeadline(
      { ...project, deadlines: [{ label: 'x', dueAt: '2026-03-01' }] } as Project,
      [phase({ dueAt: '2026-02-01' }), phase({ dueAt: '2025-12-01' })],
      now,
    )
    expect(d?.toISOString().slice(0, 10)).toBe('2026-02-01')
  })
})
