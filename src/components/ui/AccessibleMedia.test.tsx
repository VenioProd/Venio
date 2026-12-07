import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import AccessibleMedia from './AccessibleMedia'
import { findCaptionsSibling, isWebVtt, vttCues } from '../../lib/webvtt'

const VTT = `WEBVTT

NOTE commentaire ignoré

1
00:00:00.000 --> 00:00:02.000
<v Alice>Bonjour à tous.</v>

00:00:02.500 --> 00:00:04.000 align:start
Voici le <b>point</b> &amp; la suite.
`

describe('webvtt', () => {
  it('reconnaît l’en-tête et extrait le texte des répliques', () => {
    expect(isWebVtt(VTT)).toBe(true)
    expect(isWebVtt('1\n00:00:00.000 --> 00:00:01.000\nSRT')).toBe(false)
    expect(vttCues(VTT)).toEqual(['Bonjour à tous.', 'Voici le point & la suite.'])
  })

  it('trouve la piste jointe sous le même nom de base', () => {
    const files = [{ originalName: 'Réunion.MP4' }, { originalName: 'notes.pdf' }, { originalName: 'réunion.vtt' }]
    expect(findCaptionsSibling(files[0], files)).toBe(2)
    expect(findCaptionsSibling(files[1], files)).toBe(-1)
  })
})

describe('AccessibleMedia (sous-titres et transcription, RGAA 4.1 à 4.3)', () => {
  it('pose une piste de sous-titres et propose la transcription des répliques jointes', () => {
    const { container } = render(<AccessibleMedia kind="video" src="blob:video" title="demo.mp4" captions={VTT} />)
    const track = container.querySelector('track')
    expect(track?.getAttribute('kind')).toBe('captions')
    expect(track?.getAttribute('src')).toMatch(/^data:text\/vtt/)
    expect(screen.getByLabelText('Lecteur : demo.mp4')).toBeInTheDocument()
    expect(screen.getByText('Transcription')).toBeInTheDocument()
    expect(screen.getByText('Bonjour à tous.')).toBeInTheDocument()
    expect(screen.queryByLabelText('Charger des sous-titres (.vtt)')).not.toBeInTheDocument()
  })

  it('sans piste jointe, permet de charger un fichier .vtt et refuse un fichier invalide', async () => {
    const { container } = render(<AccessibleMedia kind="audio" src="blob:audio" title="appel.mp3" />)
    expect(screen.getByText(/Aucun sous-titre joint/)).toBeInTheDocument()
    const input = screen.getByLabelText('Charger des sous-titres (.vtt)')

    fireEvent.change(input, { target: { files: [new File(['pas du vtt'], 'x.vtt', { type: 'text/vtt' })] } })
    expect(await screen.findByRole('alert')).toHaveTextContent('WEBVTT')

    fireEvent.change(input, { target: { files: [new File([VTT], 'appel.vtt', { type: 'text/vtt' })] } })
    await waitFor(() => expect(screen.getByText('Voici le point & la suite.')).toBeInTheDocument())
    expect(container.querySelector('track')?.getAttribute('src')).toMatch(/^data:text\/vtt/)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
