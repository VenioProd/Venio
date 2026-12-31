import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { User } from '../../../../types/auth.types'
import type { HomeQueue, QueueItem } from '../../../../services/home'
import { apiFetch } from '../../../../lib/api'
import Accueil, { DOUBLE_CLICK_MS, UNDO_DELAY_MS } from '..'
import { ToastProvider } from '../../../../context/ToastContext'
import ToastContainer from '../../../../components/ToastContainer'
import { DialogHost, resetDialogs } from '../../../../components/ui/dialogs'

let currentUser: User
vi.mock('../../../../context/AuthContext', () => ({ useAuth: () => ({ user: currentUser }) }))
vi.mock('../../../../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../../../lib/api')>()),
  apiFetch: vi.fn(),
}))
let style: import('../../../../context/ThemeContext').PortalStyle = 'bento'
vi.mock('../../../../context/ThemeContext', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../../../context/ThemeContext')>()),
  useTheme: () => ({ theme: 'dark', style, toggleTheme: vi.fn() }),
}))
const fetchMock = vi.mocked(apiFetch)

const yesterday = new Date(Date.now() - 86_400_000).toISOString()

function item(partial: Partial<QueueItem> & Pick<QueueItem, 'id' | 'kind' | 'title'>): QueueItem {
  return {
    sourceId: partial.id.split(':')[1],
    subtitle: null,
    priority: 'NORMAL',
    status: 'OPEN',
    dueAt: null,
    slaDueAt: null,
    overdue: false,
    dueToday: false,
    createdAt: yesterday,
    score: 50,
    link: null,
    actions: [],
    meta: {},
    ...partial,
  }
}

const queue: HomeQueue = {
  items: [
    item({
      id: 'decision:d1',
      kind: 'decision',
      title: 'Budget refonte',
      priority: 'URGENT',
      dueAt: yesterday,
      overdue: true,
      score: 90,
      link: '/admin/decisions',
      actions: ['approve', 'improve', 'reject'],
      meta: { category: 'BUDGET' },
    }),
    item({
      id: 'task:t1',
      kind: 'task',
      title: 'Envoyer le bilan',
      dueAt: yesterday,
      overdue: true,
      score: 70,
      link: '/admin/projets/p1',
      actions: ['complete', 'postpone', 'open'],
      meta: { source: 'PROJECT', projectId: 'p1' },
    }),
    item({
      id: 'ticket:k1',
      kind: 'ticket',
      title: 'Export PDF tronqué',
      score: 40,
      link: '/admin/demandes/equipe',
      actions: ['open'],
    }),
  ],
  counts: { all: 3, decision: 1, task: 1, ticket: 1, request: 0, crm: 0, dev: 0 },
  overdue: 2,
  dueToday: 0,
  kinds: ['decision', 'task', 'ticket'],
  generatedAt: new Date().toISOString(),
}

function routeApi(overrides: Record<string, unknown> = {}) {
  fetchMock.mockImplementation(async (path: string, options?: { method?: string }) => {
    if (options?.method && options.method !== 'GET') return {}
    const routes: Record<string, unknown> = {
      '/api/auth/me': { user: currentUser },
      '/api/admin/home/queue': queue,
      '/api/admin/workspace/overview': {
        kpis: [],
        overdue: [],
        week: [],
        pinned: [{ _id: 'p1', title: 'Pipeline T4', link: '/admin/crm' }],
        activity: [
          {
            _id: 'n1',
            title: 'Groupe Valcourt',
            message: 'a commenté les maquettes',
            link: '/admin/inbox',
            createdAt: new Date().toISOString(),
            isRead: false,
          },
          { _id: 'n2', title: 'Déjà lue', message: '', link: '', createdAt: yesterday, isRead: true },
        ],
      },
      '/api/admin/projects/overview': {
        pulse: {
          total: 3,
          active: 2,
          done: 1,
          late: 1,
          atRisk: 1,
          dueIn7Days: 1,
          dueIn48h: 0,
          toBill: 0,
          budget: { total: 0, invoiced: 0, pct: null },
          load: { pct: null, overloaded: 0 },
        },
        queue: [],
        upcoming: [],
        workload: [],
        items: [
          {
            _id: 'pr1',
            name: 'Identité et landing',
            status: 'EN_COURS',
            overdueDays: 3,
            progress: 94,
            client: { _id: 'c', name: 'Studio Fenwick' },
            endDate: yesterday,
          },
          {
            _id: 'pr2',
            name: 'Dans les temps',
            status: 'EN_COURS',
            overdueDays: 0,
            progress: 20,
            client: null,
            endDate: null,
          },
        ],
      },
      '/api/admin/home/money': {
        receivables: {
          total: 11700,
          overdue: 2100,
          others: [],
          invoices: [
            {
              id: 'f1',
              number: 'FAC-1',
              projectId: 'pr1',
              clientName: 'Studio Fenwick',
              dueAt: yesterday,
              remainingTtc: 2100,
              currency: 'EUR',
              daysLate: 1,
              overdue: true,
            },
            {
              id: 'f2',
              number: 'FAC-2',
              projectId: 'pr2',
              clientName: 'Cabinet Aubry',
              dueAt: null,
              remainingTtc: 9600,
              currency: 'EUR',
              daysLate: 0,
              overdue: false,
            },
          ],
        },
        treasury: null,
      },
      '/api/admin/crm/worklist': {
        groups: { overdue: [], today: [], upcoming: [], drifting: [] },
        counts: { overdue: 0, today: 0, upcoming: 0, drifting: 0 },
      },
      '/api/admin/dashboard/pulse': { pipelineValue: 126400, totalRevenue: 48320, activeProjectCount: 2 },
      '/api/admin/tickets/stats': { open: 10, inProgress: 2, total: 12 },
      ...overrides,
    }
    const key = Object.keys(routes).find((k) => path.startsWith(k))
    if (key) return routes[key]
    if (path.startsWith('/api/admin/calendar/events')) return { events: [] }
    if (path.startsWith('/api/admin/education/sessions')) return { sessions: [] }
    if (path.startsWith('/api/admin/education/calendar')) return { events: [] }
    throw new Error(`unexpected ${path}`)
  })
}

const mount = (path = '/?vue=actions') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <ToastProvider>
        <Link to="/admin/autre">Changer de page</Link>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/admin/autre" element={<p>Autre page</p>} />
        </Routes>
        <ToastContainer />
        <DialogHost />
      </ToastProvider>
    </MemoryRouter>,
  )

const queueCard = () => screen.getByRole('region', { name: /File d’actions/ })

let session = 0
beforeEach(() => {
  vi.resetAllMocks()
  style = 'bento'
  currentUser = {
    _id: `u${++session}`,
    name: 'Raphaël Bentvelzen',
    email: 'r@v.test',
    role: 'SUPER_ADMIN',
    permissions: [],
  }
  routeApi()
})
afterEach(() => {
  act(resetDialogs)
  vi.useRealTimers()
})

describe('Accueil', () => {
  it('présente cinq actions sur 181 et change de tri sur toute la file', async () => {
    const items = Array.from({ length: 181 }, (_, i) =>
      item({
        id: 'task:' + i,
        kind: 'task',
        title: 'Action ' + i,
        priority: i === 180 ? 'URGENT' : 'NORMAL',
        dueAt: i === 175 ? yesterday : null,
        overdue: i === 175,
      }),
    )
    routeApi({ '/api/admin/home/queue': { ...queue, items, counts: { ...queue.counts, all: 181 } } })
    mount()
    await screen.findByText('Action 0')
    const card = within(queueCard())
    expect(card.getAllByRole('listitem')).toHaveLength(5)
    fireEvent.click(card.getByText(/Voir la suite/))
    expect(card.getAllByRole('listitem')).toHaveLength(25)
    const sort = card.getByRole('combobox')
    fireEvent.change(sort, { target: { value: 'importance' } })
    expect(card.getAllByRole('listitem')[0]).toHaveTextContent('Action 180')
    fireEvent.change(sort, { target: { value: 'deadline' } })
    expect(card.getAllByRole('listitem')[0]).toHaveTextContent('Action 175')
    expect(card.getAllByRole('listitem')).toHaveLength(5)
  })
  it('annonce le nombre d’éléments en attente, dont en retard', async () => {
    mount('/?vue=agenda')
    expect(await screen.findByText(/3 éléments attendent votre action/)).toBeInTheDocument()
    expect(screen.getByText(/dont 2 en retard et 0 à traiter aujourd’hui/)).toBeInTheDocument()
  })

  it('filtre la file par type, avec les seuls types autorisés par le serveur', async () => {
    mount()
    await screen.findByText('Budget refonte')
    const filters = within(queueCard()).getByRole('group', { name: 'Filtrer par type' })
    expect(
      within(filters)
        .getAllByRole('button')
        .map((b) => b.textContent),
    ).toEqual(['Tout3', 'Décisions1', 'Tâches en retard1', 'Tickets1'])
    fireEvent.click(within(filters).getByRole('button', { name: /Tickets/ }))
    expect(screen.queryByText('Budget refonte')).not.toBeInTheDocument()
    expect(screen.getByText('Export PDF tronqué')).toBeInTheDocument()
    expect(within(queueCard()).getByRole('link', { name: 'Ouvrir « Export PDF tronqué »' })).toHaveAttribute(
      'href',
      '/admin/demandes/equipe',
    )
  })

  it('diffère la validation de 5 s et permet de l’annuler', async () => {
    mount()
    await screen.findByText('Budget refonte')
    vi.useFakeTimers()
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }))
    expect(screen.queryByText('Budget refonte', { selector: 'b' })).not.toBeInTheDocument()
    expect(screen.getByTestId('toast')).toHaveTextContent('Décision validée')

    fireEvent.click(screen.getByRole('button', { name: 'Annuler' }))
    act(() => {
      vi.advanceTimersByTime(UNDO_DELAY_MS + 100)
    })
    expect(fetchMock).not.toHaveBeenCalledWith('/api/admin/decisions/d1/approve', expect.anything())
    expect(screen.getByText('Budget refonte', { selector: 'b' })).toBeInTheDocument()
  })

  it('envoie le refus une fois le délai écoulé', async () => {
    mount()
    await screen.findByText('Budget refonte')
    vi.useFakeTimers()
    fireEvent.click(screen.getByRole('button', { name: 'Refuser' }))
    expect(fetchMock).not.toHaveBeenCalledWith('/api/admin/decisions/d1/reject', expect.anything())
    await act(async () => {
      vi.advanceTimersByTime(UNDO_DELAY_MS)
    })
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/admin/decisions/d1/reject',
      expect.objectContaining({ method: 'POST' }),
    )
  })

  it('avertit avant le rechargement et annule une décision si le compte a changé', async () => {
    mount()
    await screen.findByText('Budget refonte')
    vi.useFakeTimers()
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }))
    const unload = new Event('beforeunload', { cancelable: true })
    window.dispatchEvent(unload)
    expect(unload.defaultPrevented).toBe(true)

    routeApi({ '/api/auth/me': { user: { _id: 'autre-super-admin' } } })
    await act(async () => vi.advanceTimersByTimeAsync(UNDO_DELAY_MS))
    expect(fetchMock).not.toHaveBeenCalledWith('/api/admin/decisions/d1/approve', expect.anything())
    expect(screen.getByRole('alertdialog')).toHaveTextContent('Le compte connecté a changé')
  })

  it('envoie le verdict en keepalive uniquement au départ confirmé', async () => {
    const keepalive = vi.fn().mockRejectedValue(new Error('Connexion interrompue'))
    vi.stubGlobal('fetch', keepalive)
    try {
      const view = mount()
      await screen.findByText('Budget refonte')
      vi.useFakeTimers()
      fireEvent.click(screen.getByRole('button', { name: 'Valider' }))
      expect(window.dispatchEvent(new Event('beforeunload', { cancelable: true }))).toBe(false)
      expect(keepalive).not.toHaveBeenCalled()
      await act(async () => {
        window.dispatchEvent(new Event('pagehide'))
      })
      expect(keepalive).toHaveBeenCalledWith(
        '/api/admin/decisions/d1/approve',
        expect.objectContaining({
          keepalive: true,
          method: 'POST',
          body: JSON.stringify({ expectedUserId: currentUser._id }),
        }),
      )
      view.unmount()
      currentUser = { ...currentUser, _id: 'nouveau-compte' }
      vi.useRealTimers()
      mount()
      expect(await screen.findByRole('alertdialog')).toHaveTextContent('Le compte connecté a changé')
      expect(fetchMock).not.toHaveBeenCalledWith('/api/admin/decisions/d1/approve', expect.anything())
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('garde un délai distinct pour chaque décision et affiche un échec après navigation', async () => {
    const second = item({
      id: 'decision:d2',
      kind: 'decision',
      title: 'Planning équipe',
      actions: ['approve'],
    })
    routeApi({ '/api/admin/home/queue': { ...queue, items: [...queue.items, second] } })
    const respond = fetchMock.getMockImplementation()!
    fetchMock.mockImplementation((path, options) => {
      if (path === '/api/admin/decisions/d1/approve') return Promise.reject(new Error('500'))
      return respond(path, options)
    })
    mount()
    await screen.findByText(second.title)
    vi.useFakeTimers()
    fireEvent.click(screen.getAllByRole('button', { name: 'Valider' })[0])
    await act(async () => vi.advanceTimersByTimeAsync(2000))
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }))
    fireEvent.click(screen.getByRole('link', { name: 'Changer de page' }))
    const sent = () =>
      fetchMock.mock.calls.filter(
        ([path, options]) => path.startsWith('/api/admin/decisions/') && options?.method === 'POST',
      )
    expect(sent()).toHaveLength(0)
    await act(async () => vi.advanceTimersByTimeAsync(3000))
    expect(sent().map(([path]) => path)).toEqual(['/api/admin/decisions/d1/approve'])
    expect(screen.getByRole('button', { name: 'Annuler' })).toBeVisible()
    await act(async () => vi.advanceTimersByTimeAsync(2000))
    expect(sent().map(([path]) => path)).toEqual(['/api/admin/decisions/d1/approve', '/api/admin/decisions/d2/approve'])
    expect(screen.getByRole('alertdialog')).toHaveTextContent('Budget refonte')
    await act(async () => vi.advanceTimersByTimeAsync(10_000))
    expect(screen.getByRole('alertdialog')).toHaveTextContent('Budget refonte')
  })

  it('demande le pouls léger avant les sources secondaires', async () => {
    vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'setTimeout', 'clearTimeout'] })
    mount()
    const called = (prefix: string) => fetchMock.mock.calls.some(([path]) => path.startsWith(prefix))
    const secondary = [
      '/api/admin/calendar/events',
      '/api/admin/education/sessions',
      '/api/admin/education/calendar',
      '/api/admin/tickets/stats',
    ]
    expect(called('/api/admin/dashboard/pulse')).toBe(true)
    expect(secondary.some(called)).toBe(false)
    await act(async () => vi.advanceTimersByTimeAsync(50))
    expect(secondary.every(called)).toBe(true)
  })

  it('termine et reporte une tâche sur sa route d’origine', async () => {
    mount()
    await screen.findByText('Envoyer le bilan')
    fireEvent.click(screen.getByRole('button', { name: 'Reporter « Envoyer le bilan » à demain' }))
    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith(
        '/api/admin/projects/p1/tasks/t1',
        expect.objectContaining({ method: 'PATCH' }),
      ),
    )
    const body = JSON.parse(
      (fetchMock.mock.calls.find((c) => c[0] === '/api/admin/projects/p1/tasks/t1')![1] as { body: string }).body,
    )
    expect(new Date(body.dueDate).getTime()).toBeGreaterThan(Date.now())
    expect(await screen.findByText('« Envoyer le bilan » est reportée à demain.')).toBeInTheDocument()
  })

  it('remet la tâche dans la file si l’écriture échoue', async () => {
    mount()
    await screen.findByText('Envoyer le bilan')
    fetchMock.mockImplementationOnce(async () => {
      throw new Error('500')
    })
    fireEvent.click(screen.getByRole('button', { name: 'Terminer « Envoyer le bilan »' }))
    expect(await screen.findByText(/n’a pas pu être enregistrée/)).toBeInTheDocument()
    expect(screen.getByText('Envoyer le bilan')).toBeInTheDocument()
  })

  it('n’affiche pas d’action de décision sans le droit de trancher', async () => {
    routeApi({
      '/api/admin/home/queue': {
        ...queue,
        items: queue.items.slice(1),
        kinds: ['task', 'ticket'],
        counts: { ...queue.counts, all: 2, decision: 0 },
      },
    })
    currentUser = { ...currentUser, role: 'VIEWER' }
    mount()
    await screen.findByText('Envoyer le bilan')
    expect(screen.queryByRole('button', { name: 'Valider' })).not.toBeInTheDocument()
    expect(within(queueCard()).queryByRole('button', { name: /Décisions/ })).not.toBeInTheDocument()
  })

  it('montre l’argent dû, les projets en retard, les notifications non lues et les épinglés', async () => {
    mount()
    const owed = await screen.findByRole('region', { name: 'À encaisser' })
    await waitFor(() => expect(owed).toHaveTextContent(/11\s700\s€/))
    expect(owed).toHaveTextContent('Studio Fenwick')
    await waitFor(() => expect(screen.getByRole('region', { name: 'Projets' })).toHaveTextContent('1 projet en retard'))

    const since = await screen.findByRole('region', { name: /Depuis votre dernière visite/ })
    expect(within(since).getByText('Groupe Valcourt')).toBeInTheDocument()
    expect(within(since).queryByText('Déjà lue')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Pipeline T4' })).toHaveAttribute('href', '/admin/crm')
  })

  it('propose l’action du moment sur l’accueil et agrandit la tuile demandée', async () => {
    mount('/')
    const action = screen.getByRole('region', { name: 'À faire maintenant' })
    expect(await within(action).findByText('Budget refonte')).toBeInTheDocument()
    expect(within(action).getByRole('button', { name: 'Valider' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Agrandir : À encaisser' }))
    const owed = screen.getByRole('region', { name: 'À encaisser' })
    expect(await within(owed).findByText('Cabinet Aubry')).toBeInTheDocument()
    fireEvent.click(within(owed).getByRole('button', { name: 'Réduire : À encaisser' }))
    expect(within(owed).queryByText('Cabinet Aubry')).not.toBeInTheDocument()
  })

  it.each(['bento', 'platine', 'aurore'] as const)(
    '%s : un double-clic ne valide pas aussi la décision suivante',
    async (look) => {
      style = look
      const next = { ...queue.items[0]!, id: 'decision:d2', sourceId: 'd2', title: 'Nouveau fournisseur' }
      routeApi({
        '/api/admin/home/queue': {
          ...queue,
          items: [queue.items[0], next],
          counts: { ...queue.counts, all: 2, decision: 2 },
        },
      })
      mount('/')
      const button = await screen.findByRole('button', { name: 'Valider' })
      vi.useFakeTimers({ now: Date.now() })
      fireEvent.click(button)
      fireEvent.click(screen.getByRole('button', { name: 'Valider' }))
      expect(screen.getAllByTestId('toast')).toHaveLength(1)
      expect(screen.getAllByText('Nouveau fournisseur')[0]).toBeInTheDocument()
      expect(fireEvent.keyDown(screen.getByRole('button', { name: 'Valider' }), { key: 'Enter', repeat: true })).toBe(
        false,
      )
      act(() => {
        vi.advanceTimersByTime(DOUBLE_CLICK_MS)
      })
      // Double-clic lent, mais compté comme tel par le système.
      fireEvent.click(screen.getByRole('button', { name: 'Valider' }), { detail: 2 })
      expect(screen.getAllByTestId('toast')).toHaveLength(1)
      fireEvent.click(screen.getByRole('button', { name: 'Valider' }))
      expect(screen.getAllByTestId('toast')).toHaveLength(2)
    },
  )

  it('un double-clic n’ouvre pas non plus l’élément suivant', async () => {
    style = 'aurore'
    const task = queue.items.find((entry) => entry.kind === 'task')!
    const ticket = { ...queue.items.find((entry) => entry.kind === 'ticket')!, link: '/admin/autre' }
    routeApi({ '/api/admin/home/queue': { ...queue, items: [task, ticket], counts: { ...queue.counts, all: 2 } } })
    mount('/')
    fireEvent.click(await screen.findByRole('button', { name: /^Terminer/ }))
    fireEvent.click(await screen.findByRole('link', { name: 'Ouvrir « Export PDF tronqué »' }), { detail: 1 })
    expect(screen.queryByText('Autre page')).not.toBeInTheDocument()
    // Au clavier ou ailleurs sur l'écran, l'action suivante est voulue.
    fireEvent.click(screen.getByRole('link', { name: 'Ouvrir « Export PDF tronqué »' }))
    expect(await screen.findByText('Autre page')).toBeInTheDocument()
  })

  it('mène à l’onglet du projet qui contient la facture', async () => {
    mount('/?vue=encaisser')
    const owed = screen.getByRole('region', { name: 'À encaisser' })
    expect(await within(owed).findByRole('link', { name: /Cabinet Aubry/ })).toHaveAttribute(
      'href',
      '/admin/projets/pr2?tab=details',
    )
  })

  it('ne montre ni l’argent ni la prospection sans les droits', async () => {
    currentUser = { ...currentUser, role: 'VIEWER', deniedPermissions: ['view_billing', 'view_accounting', 'view_crm'] }
    mount('/?vue=compter')
    await screen.findByText('Budget refonte')
    expect(screen.queryByRole('region', { name: 'À encaisser' })).not.toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'En banque' })).not.toBeInTheDocument()
    expect(fetchMock.mock.calls.some(([path]) => path.startsWith('/api/admin/home/money'))).toBe(false)
  })

  it('n’affiche ni grille personnalisable ni bloc décoratif', async () => {
    mount()
    await screen.findByText('Budget refonte')
    expect(screen.queryByRole('button', { name: /Personnaliser/ })).not.toBeInTheDocument()
  })
})

describe('Accueil en Platine et Aurore', () => {
  it('Platine : décide depuis l’écran, avec le même délai d’annulation', async () => {
    style = 'platine'
    mount('/')
    const dial = await screen.findByRole('slider')
    const row = await screen.findByRole('button', { name: /Budget refonte/ })
    fireEvent.click(row)
    expect(dial).toHaveAttribute('aria-valuetext', expect.stringContaining('Budget refonte'))
    fireEvent.click(screen.getByRole('button', { name: /^Valider/ }))
    expect(screen.getByTestId('toast')).toHaveTextContent('Décision validée')
    expect(fetchMock).not.toHaveBeenCalledWith('/api/admin/decisions/d1/approve', expect.anything())
    fireEvent.click(screen.getByRole('button', { name: 'Annuler' }))
    expect(await screen.findByRole('button', { name: /Budget refonte/ })).toBeInTheDocument()
  })

  it('Platine : ouvre la vue complète d’un domaine, puis revient', async () => {
    style = 'platine'
    mount('/?plein=1')
    expect(await screen.findByRole('group', { name: 'Filtrer par type' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Revenir à l’accueil' }))
    expect(await screen.findByRole('slider')).toBeInTheDocument()
  })

  it('Aurore : montre la charge, pas la banque, à qui ne voit pas les finances', async () => {
    style = 'aurore'
    currentUser = { ...currentUser, role: 'VIEWER', deniedPermissions: ['view_billing', 'view_accounting', 'view_crm'] }
    mount('/')
    expect(await screen.findByRole('slider')).toBeInTheDocument()
    expect(screen.queryByText('En banque')).not.toBeInTheDocument()
    expect(fetchMock.mock.calls.some(([path]) => String(path).startsWith('/api/admin/home/money'))).toBe(false)
  })

  it('Aurore : dit que l’agenda est indisponible au lieu de l’annoncer vide', async () => {
    style = 'aurore'
    const serve = fetchMock.getMockImplementation()!
    fetchMock.mockImplementation((path, options) =>
      path.startsWith('/api/admin/calendar/events') ? Promise.reject(new Error('boom')) : serve(path, options),
    )
    mount('/')
    const agenda = (await screen.findByRole('heading', { name: 'Agenda' })).closest('section')!
    expect(within(agenda).queryByText(/Rien de prévu/)).not.toBeInTheDocument()
    expect(await within(agenda).findByRole('alert')).toBeInTheDocument()
    routeApi()
    fireEvent.click(within(agenda).getByRole('button', { name: 'Réessayer' }))
    expect(await within(agenda).findByText(/Rien de prévu/)).toBeInTheDocument()
  })
})
