import express, { type Request, type Response } from 'express'
import rateLimit from 'express-rate-limit'
import Prospect from '../../models/Prospect.js'
import ProspectMockup from '../../models/ProspectMockup.js'
import { escapeHtml } from '../../lib/email/transport.js'
import logger from '../../lib/logger.js'

/**
 * Maquettes de site montrées aux prospects, par lien secret.
 *
 * La page est écrite par un agent à partir de données du web : elle est servie sans aucun script, dans une
 * origine opaque (`sandbox`), pour ne rien pouvoir lire de venio.paris. Un bandeau dit qu'il s'agit d'une
 * proposition de Venio et non du site officiel de l'entreprise.
 */
const router = express.Router()

const CSP = [
  "default-src 'none'",
  'img-src https: data:',
  "style-src 'unsafe-inline' https://fonts.googleapis.com",
  'font-src https://fonts.gstatic.com data:',
  "form-action 'none'",
  "base-uri 'none'",
  "frame-ancestors 'self'",
  'sandbox allow-popups allow-popups-to-escape-sandbox',
].join('; ')

const banner = (company: string) =>
  `<div style="all:initial;display:block;box-sizing:border-box;width:100%;padding:10px 16px;background:#0f172a;color:#fff;font:14px/1.4 system-ui,sans-serif;text-align:center">Maquette proposée par Venio à ${escapeHtml(company)}. Ce n’est pas le site officiel de l’entreprise.</div>`

router.get(
  '/:token',
  rateLimit({ windowMs: 60_000, max: 60, standardHeaders: true, legacyHeaders: false }),
  async (req: Request, res: Response) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow')
    res.setHeader('Referrer-Policy', 'no-referrer')
    res.setHeader('Cache-Control', 'private, no-store')
    try {
      const token = String(req.params.token)
      const prospect = /^[\w-]{32}$/.test(token)
        ? await Prospect.findOne({ mockupToken: token, doNotContact: false }).select('company').lean()
        : null
      const mockup = prospect && (await ProspectMockup.findOne({ prospect: prospect._id }).select('html').lean())
      if (!prospect || !mockup) return void res.status(404).type('text').send('Cette maquette n’est plus disponible.')
      // `apercu=1` : ouverture depuis l'admin, qui ne compte pas comme une visite du prospect.
      if (req.query.apercu !== '1')
        await Prospect.updateOne(
          { _id: prospect._id },
          { $inc: { mockupViews: 1 }, $set: { mockupLastViewAt: new Date() } },
          { timestamps: false },
        )
      res.setHeader('Content-Security-Policy', CSP)
      const html = /<body[^>]*>/i.test(mockup.html)
        ? mockup.html.replace(/<body[^>]*>/i, (tag) => tag + banner(prospect.company))
        : banner(prospect.company) + mockup.html
      res.type('html').send(html)
    } catch (err) {
      logger.error({ err }, '[prospection] maquette')
      res.status(503).type('text').send('Service indisponible. Réessayez dans quelques minutes.')
    }
  },
)

export default router
