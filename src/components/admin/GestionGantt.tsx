import { useState, useMemo, useCallback } from 'react'
import type { Task } from '../../types/task.types'
import { useI18n } from '../../context/I18nContext'
import { formatDate } from '../../i18n/format'
import type { MessageKey } from '../../i18n'
import { CalendarRange } from 'lucide-react'
import MenuButton from '../ui/MenuButton'
import { announce } from '../../lib/announce'

const PRIORITY_COLORS: Record<string, string> = {
  BASSE: '#64748b',
  NORMALE: '#0ea5e9',
  HAUTE: '#f59e0b',
  URGENTE: '#ef4444',
}

const STATUS_LABEL_KEYS: Record<string, MessageKey> = {
  A_FAIRE: 'compA.taskStatus.todo',
  EN_COURS: 'compA.taskStatus.inProgress',
  EN_REVIEW: 'compA.taskStatus.inReview',
  TERMINE: 'compA.taskStatus.done',
  VALIDE: 'compA.taskStatus.valid',
  NON_VALIDE: 'compA.taskStatus.invalid',
  A_MODIFIER: 'compA.taskStatus.toEdit',
}

const PRIORITY_LABEL_KEYS: Record<string, MessageKey> = {
  BASSE: 'compA.priority.low',
  NORMALE: 'compA.priority.normal',
  HAUTE: 'compA.priority.high',
  URGENTE: 'compA.priority.urgent',
}

type ViewMode = 'day' | 'week' | 'month'

interface Props {
  tasks: Task[]
  loading: boolean
  onUpdate: (projectId: string, taskId: string, data: Record<string, unknown>) => Promise<void>
  getProjectId: (task: Task) => string
  readOnly?: boolean
}

function addDays(date: Date, days: number): Date {
  const r = new Date(date)
  r.setDate(r.getDate() + days)
  return r
}

function diffDays(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24))
}

function formatDateShort(d: Date): string {
  return formatDate(d, { day: '2-digit', month: 'short' })
}

function startOfDay(d: Date): Date {
  const r = new Date(d)
  r.setHours(0, 0, 0, 0)
  return r
}

function startOfWeek(d: Date): Date {
  const r = startOfDay(d)
  const day = r.getDay()
  const diff = day === 0 ? -6 : 1 - day // Monday
  r.setDate(r.getDate() + diff)
  return r
}

function startOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1)
}

export default function GestionGantt({ tasks, loading, onUpdate, getProjectId, readOnly }: Props) {
  const { t, locale } = useI18n()
  const [viewMode, setViewMode] = useState<ViewMode>('week')
  const [currentDate, setCurrentDate] = useState<Date>(startOfDay(new Date()))
  const [dragState, setDragState] = useState<{
    taskId: string
    type: 'move' | 'resize'
    startX: number
    origStart: Date
    origEnd: Date
  } | null>(null)

  // Compute visible range based on view mode
  const { rangeStart, rangeEnd, totalDays, colWidth, columns, rangeLabel } = useMemo(() => {
    let rStart: Date, rEnd: Date, cw: number
    const cols: { date: Date; label: string; sub?: string }[] = []

    if (viewMode === 'day') {
      // Show 1 day, columns = hours (8h-20h)
      rStart = startOfDay(currentDate)
      rEnd = addDays(rStart, 1)
      cw = 70
      for (let h = 8; h <= 20; h++) {
        const d = new Date(rStart)
        d.setHours(h)
        cols.push({ date: d, label: t('compA.gantt.hour', { h }) })
      }
      return {
        rangeStart: rStart,
        rangeEnd: rEnd,
        totalDays: 1,
        colWidth: cw,
        columns: cols,
        rangeLabel: formatDate(rStart, {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
      }
    } else if (viewMode === 'week') {
      rStart = startOfWeek(currentDate)
      rEnd = addDays(rStart, 7)
      cw = 120
      const dayNames = [
        t('compA.gantt.dayMon'),
        t('compA.gantt.dayTue'),
        t('compA.gantt.dayWed'),
        t('compA.gantt.dayThu'),
        t('compA.gantt.dayFri'),
        t('compA.gantt.daySat'),
        t('compA.gantt.daySun'),
      ]
      for (let i = 0; i < 7; i++) {
        const d = addDays(rStart, i)
        cols.push({ date: d, label: dayNames[i], sub: d.getDate().toString() })
      }
      return {
        rangeStart: rStart,
        rangeEnd: rEnd,
        totalDays: 7,
        colWidth: cw,
        columns: cols,
        rangeLabel: `${formatDateShort(rStart)} — ${formatDateShort(addDays(rEnd, -1))}`,
      }
    } else {
      rStart = startOfMonth(currentDate)
      const nextMonth = new Date(rStart.getFullYear(), rStart.getMonth() + 1, 1)
      rEnd = nextMonth
      const daysInMonth = diffDays(rStart, rEnd)
      cw = 36
      for (let i = 0; i < daysInMonth; i++) {
        const d = addDays(rStart, i)
        cols.push({ date: d, label: d.getDate().toString(), sub: d.getDay() === 0 || d.getDay() === 6 ? 'we' : '' })
      }
      return {
        rangeStart: rStart,
        rangeEnd: rEnd,
        totalDays: daysInMonth,
        colWidth: cw,
        columns: cols,
        rangeLabel: formatDate(rStart, { month: 'long', year: 'numeric' }),
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewMode, currentDate, locale])

  // Navigate
  const navigate = (dir: -1 | 1) => {
    if (viewMode === 'day') setCurrentDate((prev) => addDays(prev, dir))
    else if (viewMode === 'week') setCurrentDate((prev) => addDays(prev, dir * 7))
    else setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + dir, 1))
  }

  const goToday = () => setCurrentDate(startOfDay(new Date()))

  // Prepare tasks with dates
  const ganttTasks = useMemo(() => {
    return (
      tasks
        .filter((t) => t.startDate || t.dueDate || t.createdAt)
        .map((t) => {
          const start = startOfDay(
            t.startDate ? new Date(t.startDate) : t.dueDate ? addDays(new Date(t.dueDate), -3) : new Date(t.createdAt),
          )
          const end = startOfDay(
            t.dueDate
              ? new Date(t.dueDate)
              : addDays(start, t.estimatedDuration ? Math.ceil(t.estimatedDuration / 8) : 3),
          )
          const safeEnd = end > start ? end : addDays(start, 1)
          return { ...t, _start: start, _end: safeEnd }
        })
        // Filter to tasks visible in range
        .filter((t) => t._end > rangeStart && t._start < rangeEnd)
        .sort((a, b) => a._start.getTime() - b._start.getTime())
    )
  }, [tasks, rangeStart, rangeEnd])

  const chartWidth = viewMode === 'day' ? columns.length * colWidth : totalDays * colWidth
  const rowHeight = 48

  const getBarPosition = (task: (typeof ganttTasks)[0]) => {
    if (viewMode === 'day') {
      // For day view, bar spans full day
      const dayStart = 8 // 8h
      const dayEnd = 20
      const totalHours = dayEnd - dayStart
      return { left: 0, width: totalHours * colWidth }
    }
    const clampedStart = task._start < rangeStart ? rangeStart : task._start
    const clampedEnd = task._end > rangeEnd ? rangeEnd : task._end
    const startOffset = diffDays(rangeStart, clampedStart)
    const duration = Math.max(diffDays(clampedStart, clampedEnd), 1)
    const left = startOffset * colWidth
    const width = Math.max(duration * colWidth - 4, 20)
    return { left: left + 2, width }
  }

  const getProjectName = (task: Task) => {
    if (typeof task.project === 'object' && task.project?.name) return task.project.name
    return ''
  }

  // Drag handlers
  const handleMouseDown = useCallback(
    (e: React.MouseEvent, taskId: string, type: 'move' | 'resize', start: Date, end: Date) => {
      e.preventDefault()
      e.stopPropagation()
      setDragState({ taskId, type, startX: e.clientX, origStart: new Date(start), origEnd: new Date(end) })
    },
    [],
  )

  const handleMouseUp = useCallback(
    async (e: React.MouseEvent) => {
      if (!dragState) return
      const dx = e.clientX - dragState.startX
      const daysDelta = Math.round(dx / colWidth)
      if (daysDelta === 0) {
        setDragState(null)
        return
      }

      const task = ganttTasks.find((t) => t._id === dragState.taskId)
      if (!task) {
        setDragState(null)
        return
      }

      if (dragState.type === 'move') {
        const newStart = addDays(dragState.origStart, daysDelta)
        const newEnd = addDays(dragState.origEnd, daysDelta)
        await onUpdate(getProjectId(task), task._id, {
          startDate: newStart.toISOString(),
          dueDate: newEnd.toISOString(),
        })
      } else {
        const newEnd = addDays(dragState.origEnd, daysDelta)
        if (newEnd > dragState.origStart) {
          await onUpdate(getProjectId(task), task._id, { dueDate: newEnd.toISOString() })
        }
      }
      setDragState(null)
    },
    [dragState, colWidth, ganttTasks, onUpdate, getProjectId],
  )

  /**
   * Alternative clavier et pointeur simple au glisser des barres (WCAG 2.1.1, 2.5.7) :
   * décaler la tâche ou modifier son échéance d'un jour, puis annoncer les nouvelles dates.
   */
  const shiftTask = async (task: (typeof ganttTasks)[0], startDelta: number, endDelta: number) => {
    const newStart = addDays(task._start, startDelta)
    const newEnd = addDays(task._end, endDelta)
    if (newEnd <= newStart) return
    await onUpdate(
      getProjectId(task),
      task._id,
      startDelta === 0
        ? { dueDate: newEnd.toISOString() }
        : { startDate: newStart.toISOString(), dueDate: newEnd.toISOString() },
    )
    announce(
      t('compA.gantt.shifted', {
        name: task.title,
        start: formatDateShort(newStart),
        end: formatDateShort(newEnd),
      }),
    )
  }

  const today = startOfDay(new Date())

  if (loading) return <div className="gestion-loading">{t('common.loading')}</div>

  return (
    <div className="gestion-gantt-wrap">
      {/* Controls */}
      <div className="gestion-gantt-controls">
        <div className="gantt-mode-group">
          {[
            { mode: 'day' as ViewMode, labelKey: 'compA.gantt.modeDay' as MessageKey },
            { mode: 'week' as ViewMode, labelKey: 'compA.gantt.modeWeek' as MessageKey },
            { mode: 'month' as ViewMode, labelKey: 'compA.gantt.modeMonth' as MessageKey },
          ].map(({ mode, labelKey }) => (
            <button
              key={mode}
              className={`gestion-gantt-mode-btn ${viewMode === mode ? 'active' : ''}`}
              onClick={() => setViewMode(mode)}
            >
              {t(labelKey)}
            </button>
          ))}
        </div>
        <div className="gantt-nav">
          <button type="button" aria-label={t('a11y.previous')} className="gantt-nav-btn" onClick={() => navigate(-1)}>
            ←
          </button>
          <button className="gantt-nav-today" onClick={goToday}>
            {t('compA.gantt.today')}
          </button>
          <button type="button" aria-label={t('a11y.next')} className="gantt-nav-btn" onClick={() => navigate(1)}>
            →
          </button>
        </div>
        <span className="gantt-range-label">{rangeLabel}</span>
      </div>

      {ganttTasks.length === 0 ? (
        <div className="gestion-empty-state" style={{ padding: '40px 0' }}>
          <p>{t('compA.gantt.empty')}</p>
        </div>
      ) : (
        <div
          className="gantt-container"
          role="presentation"
          onMouseUp={handleMouseUp}
          onMouseLeave={() => setDragState(null)}
        >
          {/* Left panel: task list */}
          <div className="gantt-list">
            <div className="gantt-list-header" style={{ height: 52 }}>
              <span>{t('compA.gantt.colTask')}</span>
              <span>{t('compA.gantt.colDates')}</span>
            </div>
            {ganttTasks.map((task) => (
              <div key={task._id} className="gantt-list-row" style={{ height: rowHeight }}>
                <div className="gantt-list-name">
                  <span
                    className="gantt-list-dot"
                    style={{ background: PRIORITY_COLORS[task.priority] }}
                    aria-hidden="true"
                  />
                  <div className="gantt-list-text">
                    <span className="gantt-list-title">{task.title}</span>
                    <span className="gantt-list-project">{getProjectName(task)}</span>
                    <span className="sr-only">
                      {t('compA.gKanban.priority', {
                        priority: PRIORITY_LABEL_KEYS[task.priority]
                          ? t(PRIORITY_LABEL_KEYS[task.priority])
                          : task.priority,
                      })}
                    </span>
                  </div>
                </div>
                <div className="gantt-list-dates">
                  {formatDateShort(task._start)} → {formatDateShort(task._end)}
                </div>
                {!readOnly && (
                  <MenuButton
                    label={t('compA.gantt.adjust', { name: task.title })}
                    title={t('compA.gantt.adjust', { name: task.title })}
                    triggerClassName="ui-menu-trigger"
                    align="end"
                    items={[
                      {
                        id: 'earlier',
                        label: t('compA.gantt.earlier'),
                        onSelect: () => void shiftTask(task, -1, -1),
                      },
                      { id: 'later', label: t('compA.gantt.later'), onSelect: () => void shiftTask(task, 1, 1) },
                      { id: 'extend', label: t('compA.gantt.extend'), onSelect: () => void shiftTask(task, 0, 1) },
                      {
                        id: 'shorten',
                        label: t('compA.gantt.shorten'),
                        onSelect: () => void shiftTask(task, 0, -1),
                        disabled: diffDays(task._start, task._end) <= 1,
                      },
                    ]}
                  >
                    <CalendarRange size={14} aria-hidden="true" />
                  </MenuButton>
                )}
              </div>
            ))}
          </div>

          {/* Right panel: chart */}
          {/* Vue graphique au pointeur ; la liste ci-contre en donne l'équivalent accessible. */}
          <div className="gantt-chart-scroll" aria-hidden="true">
            <div className="gantt-chart" style={{ width: chartWidth, minHeight: ganttTasks.length * rowHeight + 52 }}>
              {/* Column headers */}
              <div className="gantt-col-headers" style={{ height: 52 }}>
                {columns.map((col, i) => (
                  <div
                    key={i}
                    className={`gantt-col-header ${col.sub === 'we' ? 'gantt-col-weekend' : ''}`}
                    style={{ left: i * colWidth, width: colWidth }}
                  >
                    <span className="gantt-col-label">{col.label}</span>
                    {col.sub && col.sub !== 'we' && <span className="gantt-col-sub">{col.sub}</span>}
                  </div>
                ))}
              </div>

              {/* Grid lines */}
              {columns.map((col, i) => (
                <div
                  key={i}
                  className={`gantt-grid-line ${col.sub === 'we' ? 'gantt-grid-weekend' : ''}`}
                  style={{ left: i * colWidth, top: 52, width: colWidth }}
                />
              ))}

              {/* Today highlight */}
              {viewMode !== 'day' &&
                (() => {
                  const todayOff = diffDays(rangeStart, today)
                  if (todayOff >= 0 && todayOff < totalDays) {
                    return (
                      <div
                        className="gantt-today-col"
                        style={{ left: todayOff * colWidth, width: colWidth, top: 52 }}
                      />
                    )
                  }
                  return null
                })()}

              {/* Rows & bars */}
              {ganttTasks.map((task, idx) => {
                const { left, width } = getBarPosition(task)
                const color = PRIORITY_COLORS[task.priority] || '#0ea5e9'
                const isOverdue =
                  task.dueDate &&
                  task.status !== 'TERMINE' &&
                  task.status !== 'VALIDE' &&
                  new Date(task.dueDate) < today

                return (
                  <div
                    key={task._id}
                    className={`gantt-row ${idx % 2 === 0 ? 'gantt-row-even' : ''}`}
                    style={{ top: 52 + idx * rowHeight, height: rowHeight }}
                  >
                    <div
                      aria-hidden="true"
                      className={`gantt-bar ${dragState?.taskId === task._id ? 'gantt-bar-dragging' : ''}`}
                      style={{ left, width }}
                      onMouseDown={
                        readOnly ? undefined : (e) => handleMouseDown(e, task._id, 'move', task._start, task._end)
                      }
                      title={`${task.title}\n${formatDateShort(task._start)} → ${formatDateShort(task._end)}\n${STATUS_LABEL_KEYS[task.status] ? t(STATUS_LABEL_KEYS[task.status]) : undefined} — ${task.progress}%`}
                    >
                      <div className="gantt-bar-track" style={{ background: `${color}25`, borderColor: `${color}50` }}>
                        <div
                          className="gantt-bar-fill"
                          style={{
                            width: `${Math.max(task.progress, 8)}%`,
                            background: color,
                            opacity: task.progress > 0 ? 1 : 0.3,
                          }}
                        />
                      </div>
                      {isOverdue && <div className="gantt-bar-overdue-indicator" />}
                      {task.assignee && (
                        <span className="gantt-bar-avatar" style={{ background: color }}>
                          {task.assignee.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')
                            .toUpperCase()}
                        </span>
                      )}
                      {/* Resize handle */}
                      {!readOnly && (
                        <div
                          aria-hidden="true"
                          className="gantt-bar-handle"
                          onMouseDown={(e) => {
                            e.stopPropagation()
                            handleMouseDown(e, task._id, 'resize', task._start, task._end)
                          }}
                        />
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
