import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'

const apiFetch = vi.fn()

vi.mock('../lib/api', () => ({ apiFetch: (...args: unknown[]) => apiFetch(...args) }))
vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({ user: { _id: 'viewer-id', name: 'Lecteur' } }),
}))

import ClientProjectChat from '../components/ClientProjectChat'

beforeEach(() => {
  apiFetch.mockReset()
  apiFetch.mockResolvedValue({ messages: [], hasMore: false })
})

describe('ClientProjectChat collaboration permissions', () => {
  it('renders a non-mutating read-only composer for viewers', async () => {
    render(<ClientProjectChat projectId="project-1" canComment={false} />)

    await waitFor(() => expect(apiFetch).toHaveBeenCalledWith('/api/projects/project-1/messages'))
    expect(screen.getByPlaceholderText('Lecture seule')).toBeDisabled()
    expect(screen.getByRole('button')).toBeDisabled()
    expect(screen.getByText('Vous avez un accès en lecture seule.')).toBeInTheDocument()
  })
})

const endpoint = '/api/projects/project-1/messages'

function message(number: number, content = `Message ${number}`) {
  return {
    _id: String(number),
    content,
    sender: { _id: 'viewer-id', name: 'Lecteur', role: 'CLIENT' },
    createdAt: new Date(Date.UTC(2025, 0, 1) + number * 1000).toISOString(),
  }
}

it('ajoute les anciens messages et préserve la position de lecture pendant le rafraîchissement', async () => {
  const recent = Array.from({ length: 50 }, (_, index) => message(index + 3))
  apiFetch
    .mockResolvedValueOnce({ messages: recent, hasMore: true })
    .mockResolvedValueOnce({ messages: [message(1), message(2)], hasMore: false })
    .mockResolvedValueOnce({ messages: Array.from({ length: 50 }, (_, index) => message(index + 54)), hasMore: true })
    .mockResolvedValueOnce({ messages: [...recent.slice(1), message(53)], hasMore: true })

  const { container } = render(<ClientProjectChat projectId="project-1" />)
  const firstRecent = (await screen.findByText('Message 3')).closest('.project-chat-message')!
  const scroller = container.querySelector<HTMLDivElement>('.project-chat-messages')!
  Object.defineProperties(scroller, {
    scrollHeight: { value: 4000 },
    clientHeight: { value: 300 },
  })
  scroller.scrollTop = 70
  vi.spyOn(firstRecent, 'getBoundingClientRect')
    .mockReturnValueOnce(new DOMRect(0, 15))
    .mockReturnValueOnce(new DOMRect(0, 115))
  fireEvent.click(screen.getByRole('button', { name: /messages précédents/i }))

  await screen.findByText('Message 1')
  expect(apiFetch).toHaveBeenLastCalledWith(
    `${endpoint}?${new URLSearchParams({ before: message(3).createdAt, beforeId: '3' })}`,
  )
  expect(scroller.scrollTop).toBe(170)

  const hidden = vi.spyOn(document, 'hidden', 'get')
  try {
    await act(async () => {
      hidden.mockReturnValue(true)
      document.dispatchEvent(new Event('visibilitychange'))
      hidden.mockReturnValue(false)
      document.dispatchEvent(new Event('visibilitychange'))
    })
  } finally {
    hidden.mockRestore()
  }

  expect(screen.getAllByText(/^Message \d+$/).map((element) => element.textContent)).toEqual(
    Array.from({ length: 103 }, (_, index) => `Message ${index + 1}`),
  )
  expect(scroller.scrollTop).toBe(170)
  expect(screen.queryByRole('button', { name: /messages précédents/i })).toBeNull()
})

it('signale un envoi échoué, conserve le texte et affiche le message renvoyé après réessai', async () => {
  const sent = message(1, 'Bonjour au projet')
  apiFetch
    .mockResolvedValueOnce({ messages: [], hasMore: false })
    .mockRejectedValueOnce(new Error('Échec réseau'))
    .mockResolvedValueOnce({ message: sent })
  render(<ClientProjectChat projectId="project-1" />)

  const composer = await screen.findByRole('textbox')
  fireEvent.change(composer, { target: { value: sent.content } })
  const send = screen.getByRole('button')
  fireEvent.click(send)
  expect(send).toBeDisabled()

  await screen.findByRole('alert')
  expect(composer).toHaveValue(sent.content)
  expect(screen.queryByText(sent.content, { selector: '.project-chat-content' })).toBeNull()

  fireEvent.click(screen.getByRole('button', { name: /réessayer/i }))
  expect(await screen.findByText(sent.content, { selector: '.project-chat-content' })).toBeInTheDocument()
  expect(composer).toHaveValue('')
  expect(screen.queryByRole('alert')).toBeNull()
  const post = { method: 'POST', body: JSON.stringify({ content: sent.content }) }
  expect(apiFetch.mock.calls).toEqual([[endpoint], [endpoint, post], [endpoint, post]])
})
