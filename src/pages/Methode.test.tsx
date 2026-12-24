import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { rendrePage } from '../test/rendrePage'
import Methode from './Methode'

describe('Methode', () => {
  it('publie les étapes, les livrables et la cadence de travail', () => {
    rendrePage(<Methode />)

    expect(screen.getByRole('heading', { name: 'Cadrer' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Transmettre' })).toBeInTheDocument()
    expect(screen.getAllByText('Livrables')).toHaveLength(5)
    expect(screen.getByText(/Point d’avancement hebdomadaire/)).toBeInTheDocument()
  })
})
