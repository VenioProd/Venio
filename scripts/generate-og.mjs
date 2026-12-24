// Génère public/og-image.png (1200×630), le visuel de partage social : la vraie ouverture de l’accueil.
// Lancer le serveur de développement, puis : node scripts/generate-og.mjs http://localhost:5517
import { chromium } from '@playwright/test'
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const sortie = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'og-image.png')
const base = process.argv[2] ?? 'http://localhost:5173'

const navigateur = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const contexte = await navigateur.newContext({ viewport: { width: 1200, height: 630 } })
  await contexte.addInitScript(() => localStorage.setItem('venio_cookie_consent', 'refused'))
  const page = await contexte.newPage()
  await page.goto(base, { waitUntil: 'load' })
  await page.waitForTimeout(2500)
  // L’image de partage n’a besoin ni du menu ni des boutons : le nom, le titre et l’écran suffisent.
  await page.addStyleTag({
    content: '.nav-liens, .nav-outils, .nav-menu, .entete dl { opacity: 0 !important; transition: none !important }',
  })
  const image = await page.screenshot({ type: 'png' })
  await sharp(image).png({ palette: true, quality: 90 }).toFile(sortie)
  console.log('✅ public/og-image.png généré (1200×630)')
} finally {
  await navigateur.close()
}
