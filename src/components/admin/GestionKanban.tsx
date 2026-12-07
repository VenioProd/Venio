import { useState, type DragEvent } from 'react'
import type { Task, TaskStatus } from '../../types/task.types'
import { useI18n } from '../../context/I18nContext'
import { formatDate } from '../../i18n/format'
import type { MessageKey } from '../../i18n'
import CardMoveMenu from '../ui/CardMoveMenu'

const COLUMNS: { key: TaskStatus; labelKey: MessageKey; color: string }[] = [
  { key: 'A_FAIRE', labelKey: 'compA.taskStatus.todo', color: '#64748b' },
  { key: 'EN_COURS', labelKey: 'compA.taskStatus.inProgress', color: 'var(--primary)' },
  { key: 'EN_REVIEW', labelKey: 'compA.taskStatus.inReview', color: '#f59e0b' },
  { key: 'VALIDE', labelKey: 'compA.taskStatus.valid', color: '#22c55e' },
  { key: 'NON_VALIDE', labelKey: 'compA.taskStatus.invalid', color: '#ef4444' },
  { key: 'A_MODIFIER', labelKey: 'compA.taskStatus.toEdit', color: '#fb923c' },
  { key: 'TERMINE', labelKey: 'compA.taskStatus.done', color: '#22c55e' },
]

const PRIORITY_COLORS: Record<string, string> = {
  BASSE: '#64748b',
  NORMALE: 'var(--primary)',
  HAUTE: '#f59e0b',
  URGENTE: '#ef4444',
}

// La couleur seule ne suffit pas (RGAA 3.1, A11Y-26) : libellé textuel de la priorité.
const PRIORITY_LABELS: Record<string, MessageKey> = {
  BASSE: 'compA.priority.low',
  NORMALE: 'compA.priority.normal',
  HAUTE: 'compA.priority.high',
  URGENTE: 'compA.priority.urgent',
}

interface Props {
  tasks: Task[]
  loading: boolean
  onMove: (projectId: string, taskId: string, status: string, order: number) => Promise<void>
  onUpdate: (projectId: string, taskId: string, data: Record<string, unknown>) => Promise<void>
  getProjectId: (task: Task) => string
  readOnly?: boolean
}

export default function GestionKanban({ tasks, loading, onMove, getProjectId, readOnly }: Props) {
  const { t } = useI18n()
  const [draggingId, setDraggingId] = useState<string | null>(null)

  const getProjectName = (task: Task) => {
    if (typeof task.project === 'object' && task.project?.name) return task.project.name
    return ''
  }

  const formatShortDate = (d: string | null) => formatDate(d, { day: '2-digit', month: '2-digit' })

  const handleDragStart = (e: DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId)
    setDraggingId(taskId)
  }

  // Même chemin pour le glisser-déposer et le menu « Déplacer vers… » (alternative clavier, A11Y-04).
  const moveTask = (taskId: string, status: TaskStatus) => {
    const task = tasks.find((t) => t._id === taskId)
    if (!task || task.status === status) return
    const order = tasks.filter((t) => t.status === status).length
    return onMove(getProjectId(task), taskId, status, order)
  }

  const handleDrop = (e: DragEvent, status: TaskStatus) => {
    e.preventDefault()
    void moveTask(e.dataTransfer.getData('taskId'), status)
    setDraggingId(null)
  }

  const moveColumns = COLUMNS.map((col) => ({ id: col.key, label: t(col.labelKey) }))

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault()
  }

  if (loading) return <div className="gestion-loading">{t('common.loading')}</div>

  return (
    <div className="gestion-kanban">
      {COLUMNS.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.key).sort((a, b) => a.order - b.order)
        return (
          <div
            key={col.key}
            className="gestion-kanban-col"
            onDrop={(e) => handleDrop(e, col.key)}
            onDragOver={handleDragOver}
          >
            <div className="gestion-kanban-header" style={{ borderTopColor: col.color }}>
              <span className="gestion-kanban-title">{t(col.labelKey)}</span>
              <span className="gestion-kanban-count">{colTasks.length}</span>
            </div>
            <div className="gestion-kanban-cards">
              {colTasks.map((task) => (
                <div
                  key={task._id}
                  className={`gestion-kanban-card ${draggingId === task._id ? 'dragging' : ''} ${task.progress === 100 && task.status !== 'TERMINE' && task.status !== 'VALIDE' ? 'gestion-kanban-card-ready' : ''}`}
                  draggable={!readOnly}
                  onDragStart={readOnly ? undefined : (e) => handleDragStart(e, task._id)}
                >
                  <div className="gestion-kanban-card-top">
                    <span
                      className="gestion-kanban-priority"
                      style={{ background: PRIORITY_COLORS[task.priority] }}
                      title={PRIORITY_LABELS[task.priority] ? t(PRIORITY_LABELS[task.priority]) : task.priority}
                      aria-hidden="true"
                    />
                    <span className="sr-only">
                      {t('compA.gKanban.priority', {
                        priority: PRIORITY_LABELS[task.priority] ? t(PRIORITY_LABELS[task.priority]) : task.priority,
                      })}
                    </span>
                    {getProjectName(task) && <span className="gestion-kanban-project">{getProjectName(task)}</span>}
                    {!readOnly && (
                      <span style={{ marginLeft: 'auto' }}>
                        <CardMoveMenu
                          name={task.title}
                          columns={moveColumns}
                          currentColumn={task.status}
                          onMove={(status) => moveTask(task._id, status as TaskStatus)}
                        />
                      </span>
                    )}
                  </div>
                  <div className="gestion-kanban-card-title">{task.title}</div>
                  <div className="gestion-kanban-card-meta">
                    {task.assignee && (
                      <span className="gestion-kanban-assignee">
                        {task.assignee.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()}
                      </span>
                    )}
                    {task.dueDate && (
                      <span
                        className={`gestion-kanban-date ${task.status !== 'TERMINE' && task.status !== 'VALIDE' && new Date(task.dueDate) < new Date() ? 'overdue' : ''}`}
                      >
                        {formatShortDate(task.dueDate)}
                      </span>
                    )}
                    {task.progress > 0 && <span className="gestion-kanban-progress">{task.progress}%</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
