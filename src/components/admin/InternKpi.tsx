import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiFetch } from '../../lib/api'
import { exportToCsv } from '../../lib/exportCsv'
import { loadJsPdf } from '../../lib/loadPdf'
import { useI18n } from '../../context/I18nContext'
import { formatDate } from '../../i18n/format'
import './InternKpi.css'

interface InternKpiData {
  intern: {
    _id: string
    name: string
    email: string
    poste: string
    departement: string
    dateDebut: string
    dateFin: string
    tuteur: string | null
    ecole: string
    status: string
  }
  kpis: {
    totalReports: number
    validated: number
    pending: number
    drafts: number
    validationRate: number
    totalTaches: number
    totalAttachments: number
    lastActivity: string | null
    daysSinceLastReport: number | null
    regularite: number
    progress: number
    daysRemaining: number
    totalDays: number
    elapsedDays: number
  }
  weeks: { weekLabel: string; reports: number; taches: number; validated: number }[]
}

const fmtDate = (d: string) => formatDate(d, { day: '2-digit', month: 'short', year: 'numeric' })

export default function InternKpi() {
  const { t } = useI18n()
  const filterLabel = (s: string) =>
    s === 'ACTIF'
      ? t('compA.internKpi.filterActive')
      : s === 'TERMINE'
        ? t('compA.internKpi.filterFinished')
        : t('compA.internKpi.filterAll')
  const navigate = useNavigate()
  const [data, setData] = useState<InternKpiData[]>([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState<string>('ACTIF')
  const [expandedIntern, setExpandedIntern] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    apiFetch<InternKpiData[]>(`/api/admin/interns/kpis?status=${filterStatus}`)
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [filterStatus])

  // ── Export CSV ──
  const handleExportCsv = () => {
    const headers = [
      t('compA.internKpi.csvName'),
      t('compA.internKpi.csvEmail'),
      t('compA.internKpi.csvRole'),
      t('compA.internKpi.csvDepartment'),
      t('compA.internKpi.csvSchool'),
      t('compA.internKpi.csvTutor'),
      t('compA.internKpi.csvStart'),
      t('compA.internKpi.csvEnd'),
      t('compA.internKpi.csvDaysLeft'),
      t('compA.internKpi.csvProgress'),
      t('compA.internKpi.csvReports'),
      t('compA.internKpi.csvValid'),
      t('compA.internKpi.csvPending'),
      t('compA.internKpi.csvDrafts'),
      t('compA.internKpi.csvRate'),
      t('compA.internKpi.csvTasks'),
      t('compA.internKpi.csvFiles'),
      t('compA.internKpi.csvRegularity'),
      t('compA.internKpi.csvLastActivity'),
      t('compA.internKpi.csvDaysNoReport'),
    ]
    const rows = data.map((d) => [
      d.intern.name,
      d.intern.email,
      d.intern.poste,
      d.intern.departement,
      d.intern.ecole,
      d.intern.tuteur || '',
      fmtDate(d.intern.dateDebut),
      fmtDate(d.intern.dateFin),
      String(d.kpis.daysRemaining),
      `${d.kpis.progress}%`,
      String(d.kpis.totalReports),
      String(d.kpis.validated),
      String(d.kpis.pending),
      String(d.kpis.drafts),
      `${d.kpis.validationRate}%`,
      String(d.kpis.totalTaches),
      String(d.kpis.totalAttachments),
      `${d.kpis.regularite}%`,
      d.kpis.lastActivity ? fmtDate(d.kpis.lastActivity) : t('compA.internKpi.none'),
      d.kpis.daysSinceLastReport !== null ? String(d.kpis.daysSinceLastReport) : '—',
    ])
    const date = new Date().toISOString().split('T')[0]
    exportToCsv(`kpi-stagiaires-${date}.csv`, headers, rows)
  }

  // ── Export PDF ──
  const handleExportPdf = async () => {
    const jsPDF = await loadJsPdf()
    const doc = new jsPDF()
    const now = formatDate(new Date())
    let y = 20

    // Titre
    doc.setFontSize(18)
    doc.setTextColor(14, 165, 233)
    doc.text(t('compA.internKpi.pdfTitle'), 14, y)
    y += 10
    doc.setFontSize(10)
    doc.setTextColor(100)
    doc.text(t('compA.internKpi.pdfSubtitle', { date: now, filter: filterLabel(filterStatus) }), 14, y)
    y += 14

    // Resume global
    const totalInterns = data.length
    const avgValidation =
      totalInterns > 0 ? Math.round(data.reduce((s, d) => s + d.kpis.validationRate, 0) / totalInterns) : 0
    const avgRegularite =
      totalInterns > 0 ? Math.round(data.reduce((s, d) => s + d.kpis.regularite, 0) / totalInterns) : 0
    const totalReportsAll = data.reduce((s, d) => s + d.kpis.totalReports, 0)

    doc.setFontSize(13)
    doc.setTextColor(30)
    doc.text(t('compA.internKpi.pdfSummary'), 14, y)
    y += 8
    doc.setFontSize(10)
    doc.setTextColor(60)
    doc.text(t('compA.internKpi.pdfInterns', { n: totalInterns }), 14, y)
    y += 6
    doc.text(t('compA.internKpi.pdfReportsTotal', { n: totalReportsAll }), 14, y)
    y += 6
    doc.text(t('compA.internKpi.pdfAvgValidation', { n: avgValidation }), 14, y)
    y += 6
    doc.text(t('compA.internKpi.pdfAvgRegularity', { n: avgRegularite }), 14, y)
    y += 14

    // Tableau par stagiaire
    data.forEach((d, idx) => {
      // Nouvelle page si besoin
      if (y > 240) {
        doc.addPage()
        y = 20
      }

      doc.setFontSize(12)
      doc.setTextColor(14, 165, 233)
      doc.text(`${idx + 1}. ${d.intern.name}`, 14, y)
      y += 7

      doc.setFontSize(9)
      doc.setTextColor(80)
      doc.text(
        t('compA.internKpi.pdfRole', {
          role: d.intern.poste + (d.intern.departement ? ' — ' + d.intern.departement : ''),
        }),
        20,
        y,
      )
      y += 5
      doc.text(
        t('compA.internKpi.pdfInternship', {
          start: fmtDate(d.intern.dateDebut),
          end: fmtDate(d.intern.dateFin),
          progress: d.kpis.progress,
          days: d.kpis.daysRemaining,
        }),
        20,
        y,
      )
      y += 5
      if (d.intern.tuteur) {
        doc.text(t('compA.internKpi.pdfTutor', { name: d.intern.tuteur }), 20, y)
        y += 5
      }
      if (d.intern.ecole) {
        doc.text(t('compA.internKpi.pdfSchool', { name: d.intern.ecole }), 20, y)
        y += 5
      }
      y += 2

      doc.setTextColor(40)
      doc.text(
        t('compA.internKpi.pdfReportsLine', {
          total: d.kpis.totalReports,
          valid: d.kpis.validated,
          pending: d.kpis.pending,
          drafts: d.kpis.drafts,
        }),
        20,
        y,
      )
      y += 5
      doc.text(
        t('compA.internKpi.pdfRatesLine', { validation: d.kpis.validationRate, regularity: d.kpis.regularite }),
        20,
        y,
      )
      y += 5
      doc.text(t('compA.internKpi.pdfTasksLine', { tasks: d.kpis.totalTaches, files: d.kpis.totalAttachments }), 20, y)
      y += 5
      doc.text(
        t('compA.internKpi.pdfLastActivity', {
          date: d.kpis.lastActivity ? fmtDate(d.kpis.lastActivity) : t('compA.internKpi.none'),
        }) +
          (d.kpis.daysSinceLastReport !== null
            ? ' (' + t('compA.internKpi.daysShort', { n: d.kpis.daysSinceLastReport }) + ')'
            : ''),
        20,
        y,
      )
      y += 5

      // Breakdown hebdo
      if (d.weeks.length > 0) {
        y += 2
        doc.setFontSize(9)
        doc.setTextColor(100)
        doc.text(t('compA.internKpi.pdfWeekHeader'), 20, y)
        y += 5
        d.weeks.forEach((w) => {
          if (y > 275) {
            doc.addPage()
            y = 20
          }
          doc.setTextColor(60)
          doc.text(`${w.weekLabel}      ${w.reports}          ${w.taches}        ${w.validated}`, 20, y)
          y += 4.5
        })
      }

      y += 10
    })

    const date = new Date().toISOString().split('T')[0]
    doc.save(`kpi-stagiaires-${date}.pdf`)
  }

  if (loading)
    return (
      <p className="intern-kpi__empty" style={{ color: 'rgba(255,255,255,0.4)' }}>
        {t('compA.internKpi.loading')}
      </p>
    )

  // Stats globales
  const totalInterns = data.length
  const avgValidation =
    totalInterns > 0 ? Math.round(data.reduce((s, d) => s + d.kpis.validationRate, 0) / totalInterns) : 0
  const avgRegularite =
    totalInterns > 0 ? Math.round(data.reduce((s, d) => s + d.kpis.regularite, 0) / totalInterns) : 0
  const totalReportsAll = data.reduce((s, d) => s + d.kpis.totalReports, 0)
  const alertCount = data.filter((d) => d.kpis.daysSinceLastReport !== null && d.kpis.daysSinceLastReport > 3).length

  return (
    <div className="intern-kpi">
      {/* Toolbar */}
      <div className="intern-kpi__toolbar">
        <div className="intern-kpi__btn-group">
          {['ACTIF', 'TERMINE', ''].map((s) => (
            <button
              key={s || 'all'}
              onClick={() => setFilterStatus(s)}
              className="intern-kpi__filter"
              style={{
                background: filterStatus === s ? 'var(--primary)' : 'rgba(255,255,255,0.06)',
                color: filterStatus === s ? '#fff' : 'rgba(255,255,255,0.5)',
              }}
            >
              {filterLabel(s)}
            </button>
          ))}
        </div>
        <div className="intern-kpi__btn-group">
          <button
            onClick={handleExportCsv}
            className="intern-kpi__export"
            style={{
              border: '1px solid rgba(14, 165, 233, 0.3)',
              background: 'rgba(14, 165, 233, 0.08)',
            }}
          >
            <svg
              aria-hidden="true"
              focusable="false"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="intern-kpi__export-icon"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            CSV
          </button>
          <button
            onClick={handleExportPdf}
            className="intern-kpi__export"
            style={{
              border: '1px solid rgba(14, 165, 233, 0.3)',
              background: 'rgba(14, 165, 233, 0.08)',
            }}
          >
            <svg
              aria-hidden="true"
              focusable="false"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="intern-kpi__export-icon"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            PDF
          </button>
        </div>
      </div>

      {/* Stats globales */}
      <div className="ticket-stats intern-kpi__stats">
        <div className="ticket-stat-card">
          <span className="intern-kpi__stat-value intern-kpi__stat-value--primary">{totalInterns}</span>
          <span className="intern-kpi__stat-label" style={{ color: 'rgba(255,255,255,0.6)' }}>
            {t('compA.internKpi.statInterns')}
          </span>
        </div>
        <div className="ticket-stat-card">
          <span className="intern-kpi__stat-value" style={{ color: '#22c55e' }}>
            {totalReportsAll}
          </span>
          <span className="intern-kpi__stat-label" style={{ color: 'rgba(255,255,255,0.6)' }}>
            {t('compA.internKpi.csvReports')}
          </span>
        </div>
        <div className="ticket-stat-card">
          <span className="intern-kpi__stat-value intern-kpi__stat-value--primary">{avgValidation}%</span>
          <span className="intern-kpi__stat-label" style={{ color: 'rgba(255,255,255,0.6)' }}>
            {t('compA.internKpi.statAvgValidation')}
          </span>
        </div>
        <div className="ticket-stat-card">
          <span className="intern-kpi__stat-value" style={{ color: '#f59e0b' }}>
            {avgRegularite}%
          </span>
          <span className="intern-kpi__stat-label" style={{ color: 'rgba(255,255,255,0.6)' }}>
            {t('compA.internKpi.statAvgRegularity')}
          </span>
        </div>
        {alertCount > 0 && (
          <div className="ticket-stat-card" style={{ borderColor: '#ef4444' }}>
            <span className="intern-kpi__stat-value" style={{ color: '#ef4444' }}>
              {alertCount}
            </span>
            <span className="intern-kpi__stat-label" style={{ color: 'rgba(255,255,255,0.6)' }}>
              {t('compA.internKpi.statAlerts')}
            </span>
          </div>
        )}
      </div>

      {/* Graphique comparatif */}
      {data.length > 0 && (
        <div className="portal-card intern-kpi__chart">
          <div className="intern-kpi__chart-title" style={{ color: 'rgba(255,255,255,0.4)' }}>
            {t('compA.internKpi.compareView')}
          </div>
          <div className="intern-kpi__chart-list">
            {data.map((d) => {
              const colors = ['#0ea5e9', '#9b9b9b', '#ffffff', '#0284c7', '#6e6e6e', '#0ea5e9']
              const avatarColor = colors[d.intern.name.charCodeAt(0) % colors.length]
              const valColor =
                d.kpis.validationRate >= 80 ? '#22c55e' : d.kpis.validationRate >= 50 ? '#f59e0b' : '#ef4444'
              const regColor = d.kpis.regularite >= 70 ? '#22c55e' : d.kpis.regularite >= 40 ? '#f59e0b' : '#ef4444'
              return (
                <div key={d.intern._id} className="intern-kpi__chart-row">
                  <div className="intern-kpi__chart-ident">
                    <div
                      className="intern-kpi__avatar intern-kpi__avatar--sm"
                      style={{ background: avatarColor + '22', color: avatarColor }}
                    >
                      {d.intern.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="intern-kpi__chart-name" style={{ color: 'rgba(255,255,255,0.8)' }}>
                      {d.intern.name.split(' ')[0]}
                    </span>
                  </div>
                  <div className="intern-kpi__bars">
                    {/* Validation */}
                    <div className="intern-kpi__bar-row">
                      <span className="intern-kpi__bar-label" style={{ color: 'rgba(255,255,255,0.3)' }}>
                        {t('compA.internKpi.barValidation')}
                      </span>
                      <div className="intern-kpi__bar-track" style={{ background: 'rgba(255,255,255,0.06)' }}>
                        <div
                          className="intern-kpi__bar-fill"
                          style={{ width: `${d.kpis.validationRate}%`, background: valColor }}
                        />
                      </div>
                      <span className="intern-kpi__bar-value intern-kpi__bar-value--strong" style={{ color: valColor }}>
                        {d.kpis.validationRate}%
                      </span>
                    </div>
                    {/* Régularité */}
                    <div className="intern-kpi__bar-row">
                      <span className="intern-kpi__bar-label" style={{ color: 'rgba(255,255,255,0.3)' }}>
                        {t('compA.internKpi.barRegularity')}
                      </span>
                      <div className="intern-kpi__bar-track" style={{ background: 'rgba(255,255,255,0.06)' }}>
                        <div
                          className="intern-kpi__bar-fill"
                          style={{ width: `${d.kpis.regularite}%`, background: regColor }}
                        />
                      </div>
                      <span className="intern-kpi__bar-value intern-kpi__bar-value--strong" style={{ color: regColor }}>
                        {d.kpis.regularite}%
                      </span>
                    </div>
                    {/* Progression stage */}
                    <div className="intern-kpi__bar-row">
                      <span className="intern-kpi__bar-label" style={{ color: 'rgba(255,255,255,0.3)' }}>
                        {t('compA.internKpi.barInternship')}
                      </span>
                      <div className="intern-kpi__bar-track" style={{ background: 'rgba(255,255,255,0.06)' }}>
                        <div
                          className="intern-kpi__bar-fill intern-kpi__bar-fill--faded"
                          style={{ width: `${d.kpis.progress}%`, background: avatarColor }}
                        />
                      </div>
                      <span className="intern-kpi__bar-value" style={{ color: 'rgba(255,255,255,0.4)' }}>
                        {d.kpis.progress}%
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Tableau KPI par stagiaire */}
      {data.length === 0 ? (
        <p className="intern-kpi__empty" style={{ color: 'rgba(255,255,255,0.4)' }}>
          {t('compA.internKpi.empty')}
        </p>
      ) : (
        <div className="intern-kpi__table-wrap">
          <table className="intern-kpi__table">
            <caption className="sr-only">{t('compA.internKpi.tableCaption')}</caption>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                {(
                  [
                    'compA.internKpi.thIntern',
                    'compA.internKpi.thRole',
                    'compA.internKpi.thReports',
                    'compA.internKpi.thValid',
                    'compA.internKpi.thPending',
                    'compA.internKpi.thRate',
                    'compA.internKpi.thTasks',
                    'compA.internKpi.thRegularity',
                    'compA.internKpi.thLastReport',
                    'compA.internKpi.thProgress',
                  ] as const
                ).map((h) => (
                  <th scope="col" key={h} className="intern-kpi__th" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    {t(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((d) => {
                const k = d.kpis
                const isExpanded = expandedIntern === d.intern._id
                const alertLevel =
                  k.daysSinceLastReport === null
                    ? 'none'
                    : k.daysSinceLastReport > 3
                      ? 'danger'
                      : k.daysSinceLastReport > 1
                        ? 'warning'
                        : 'ok'
                const colors = ['#0ea5e9', '#9b9b9b', '#ffffff', '#0284c7', '#6e6e6e', '#0ea5e9']
                const avatarColor = colors[d.intern.name.charCodeAt(0) % colors.length]

                return (
                  <tr
                    key={d.intern._id}
                    onClick={(event) => {
                      // Confort souris : le nom est un bouton natif aria-expanded (A11Y-02).
                      if (!(event.target as HTMLElement).closest('button, a, input, label'))
                        setExpandedIntern(isExpanded ? null : d.intern._id)
                    }}
                    className="intern-kpi__row"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td className="intern-kpi__td">
                      <div className="intern-kpi__name-cell">
                        <div
                          className="intern-kpi__avatar intern-kpi__avatar--md"
                          style={{ background: avatarColor + '22', color: avatarColor }}
                        >
                          {d.intern.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <button
                            type="button"
                            className="a11y-inline-btn intern-kpi__name-btn"
                            aria-expanded={isExpanded}
                            onClick={() => setExpandedIntern(isExpanded ? null : d.intern._id)}
                            style={{ color: '#fff' }}
                          >
                            {d.intern.name}
                          </button>
                          <div className="intern-kpi__email" style={{ color: 'rgba(255,255,255,0.35)' }}>
                            {d.intern.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="intern-kpi__td" style={{ color: 'rgba(255,255,255,0.7)' }}>
                      {d.intern.poste}
                    </td>
                    <td className="intern-kpi__td intern-kpi__td--strong" style={{ color: '#fff' }}>
                      {k.totalReports}
                    </td>
                    <td className="intern-kpi__td intern-kpi__td--strong" style={{ color: '#22c55e' }}>
                      {k.validated}
                    </td>
                    <td
                      className="intern-kpi__td intern-kpi__td--strong"
                      style={{ color: k.pending > 0 ? '#f59e0b' : 'rgba(255,255,255,0.3)' }}
                    >
                      {k.pending}
                    </td>
                    <td className="intern-kpi__td">
                      <span
                        className="intern-kpi__badge"
                        style={{
                          background:
                            (k.validationRate >= 80 ? '#22c55e' : k.validationRate >= 50 ? '#f59e0b' : '#ef4444') +
                            '22',
                          color: k.validationRate >= 80 ? '#22c55e' : k.validationRate >= 50 ? '#f59e0b' : '#ef4444',
                        }}
                      >
                        {k.validationRate}%
                      </span>
                    </td>
                    <td className="intern-kpi__td" style={{ color: 'rgba(255,255,255,0.7)' }}>
                      {k.totalTaches}
                    </td>
                    <td className="intern-kpi__td">
                      <div className="intern-kpi__mini">
                        <div
                          className="intern-kpi__mini-track intern-kpi__mini-track--regularity"
                          style={{ background: 'rgba(255,255,255,0.06)' }}
                        >
                          <div
                            className="intern-kpi__mini-fill"
                            style={{
                              width: `${k.regularite}%`,
                              background: k.regularite >= 70 ? '#22c55e' : k.regularite >= 40 ? '#f59e0b' : '#ef4444',
                            }}
                          />
                        </div>
                        <span
                          className="intern-kpi__mini-value intern-kpi__mini-value--strong"
                          style={{
                            color: k.regularite >= 70 ? '#22c55e' : k.regularite >= 40 ? '#f59e0b' : '#ef4444',
                          }}
                        >
                          {k.regularite}%
                        </span>
                      </div>
                    </td>
                    <td className="intern-kpi__td">
                      {alertLevel === 'danger' && (
                        <span className="intern-kpi__badge" style={{ background: '#ef444422', color: '#ef4444' }}>
                          {t('compA.internKpi.daysShort', { n: k.daysSinceLastReport ?? 0 })}
                        </span>
                      )}
                      {alertLevel === 'warning' && (
                        <span className="intern-kpi__badge" style={{ background: '#f59e0b22', color: '#f59e0b' }}>
                          {t('compA.internKpi.daysShort', { n: k.daysSinceLastReport ?? 0 })}
                        </span>
                      )}
                      {alertLevel === 'ok' && (
                        <span className="intern-kpi__last-report" style={{ color: '#22c55e' }}>
                          {k.daysSinceLastReport === 0
                            ? t('compA.internKpi.today')
                            : t('compA.internKpi.daysShort', { n: k.daysSinceLastReport ?? 0 })}
                        </span>
                      )}
                      {alertLevel === 'none' && (
                        <span className="intern-kpi__last-report" style={{ color: 'rgba(255,255,255,0.3)' }}>
                          —
                        </span>
                      )}
                    </td>
                    <td className="intern-kpi__td">
                      <div className="intern-kpi__mini">
                        <div
                          className="intern-kpi__mini-track intern-kpi__mini-track--progress"
                          style={{ background: 'rgba(255,255,255,0.06)' }}
                        >
                          <div
                            className="intern-kpi__mini-fill"
                            style={{
                              width: `${k.progress}%`,
                              background:
                                k.progress >= 90 ? '#ef4444' : k.progress >= 70 ? '#f59e0b' : 'var(--primary)',
                            }}
                          />
                        </div>
                        <span className="intern-kpi__mini-value" style={{ color: 'rgba(255,255,255,0.5)' }}>
                          {k.progress}%
                        </span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {/* Detail expanded — breakdown hebdo */}
          {expandedIntern &&
            (() => {
              const d = data.find((x) => x.intern._id === expandedIntern)
              if (!d) return null
              return (
                <div className="portal-card intern-kpi__detail">
                  <div className="intern-kpi__detail-body">
                    <div className="intern-kpi__detail-header">
                      <h4 className="intern-kpi__detail-title">
                        {t('compA.internKpi.weeklyDetail', { name: d.intern.name })}
                      </h4>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          navigate(`/admin/stagiaires/${d.intern._id}`)
                        }}
                        className="intern-kpi__profile-btn"
                        style={{
                          border: '1px solid rgba(14, 165, 233, 0.3)',
                          background: 'rgba(14, 165, 233, 0.08)',
                        }}
                      >
                        {t('compA.internKpi.viewProfile')}
                      </button>
                    </div>

                    {/* Infos rapides */}
                    <div className="intern-kpi__infos">
                      <span className="intern-kpi__info" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        {t('compA.internKpi.internshipRange', {
                          start: fmtDate(d.intern.dateDebut),
                          end: fmtDate(d.intern.dateFin),
                        })}
                      </span>
                      {d.intern.tuteur && (
                        <span className="intern-kpi__info" style={{ color: 'rgba(255,255,255,0.5)' }}>
                          {t('compA.internKpi.pdfTutor', { name: d.intern.tuteur })}
                        </span>
                      )}
                      <span className="intern-kpi__info" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        {t('compA.internKpi.attachedFiles', { n: d.kpis.totalAttachments })}
                      </span>
                    </div>

                    {/* Barres hebdomadaires */}
                    <div className="intern-kpi__weeks">
                      {d.weeks.map((w, i) => {
                        const maxReports = Math.max(1, ...d.weeks.map((wk) => wk.reports))
                        const barHeight = w.reports > 0 ? Math.max(20, (w.reports / maxReports) * 80) : 4
                        return (
                          <div key={i} className="intern-kpi__week" style={{ background: 'rgba(255,255,255,0.02)' }}>
                            <div className="intern-kpi__week-chart">
                              <div
                                className="intern-kpi__week-bar"
                                style={{
                                  height: barHeight,
                                  background:
                                    w.reports === 0
                                      ? 'rgba(255,255,255,0.06)'
                                      : w.validated === w.reports
                                        ? '#22c55e44'
                                        : 'rgba(14, 165, 233, 0.27)',
                                  border:
                                    w.reports > 0
                                      ? `1px solid ${w.validated === w.reports ? '#22c55e' : '#0ea5e9'}`
                                      : 'none',
                                }}
                              />
                            </div>
                            <div className="intern-kpi__week-count" style={{ color: '#fff' }}>
                              {w.reports}
                            </div>
                            <div className="intern-kpi__week-label" style={{ color: 'rgba(255,255,255,0.4)' }}>
                              {t('compA.internKpi.reportsLabel')}
                            </div>
                            <div className="intern-kpi__week-tasks" style={{ color: 'rgba(255,255,255,0.35)' }}>
                              {t('compA.internKpi.tasksCount', { n: w.taches })}
                            </div>
                            <div className="intern-kpi__week-name" style={{ color: 'rgba(255,255,255,0.3)' }}>
                              {w.weekLabel}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            })()}
        </div>
      )}
    </div>
  )
}
