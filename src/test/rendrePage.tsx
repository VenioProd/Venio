import type { ReactNode } from 'react'
import { render } from '@testing-library/react'
import { HelmetProvider } from 'react-helmet-async'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import { I18nProvider } from '../context/I18nContext'

/** Monte une page publique avec ses fournisseurs. */
export const rendrePage = (page: ReactNode, adresse = '/') =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[adresse]}>
        <AuthProvider>
          <I18nProvider>{page}</I18nProvider>
        </AuthProvider>
      </MemoryRouter>
    </HelmetProvider>,
  )
