import type { Types } from 'mongoose'
import BetaTestAccount from '../../models/BetaTestAccount.js'
import { decrypt, encrypt } from '../crypto.js'

export function accountFields(body: Record<string, unknown> | undefined) {
  const { profile, url, login, password } = body ?? {}
  if (
    typeof profile !== 'string' ||
    !profile.trim() ||
    profile.length > 120 ||
    typeof login !== 'string' ||
    !login.trim() ||
    login.length > 320 ||
    typeof password !== 'string' ||
    !password.trim() ||
    password.length > 1024 ||
    typeof url !== 'string' ||
    !URL.canParse(url) ||
    url.length > 500
  )
    return null
  const site = new URL(url)
  const host = site.hostname.replace(/\.$/, '')
  if (
    site.protocol !== 'https:' ||
    site.username ||
    site.password ||
    !host.includes('.') ||
    /(?:^|\.)(localhost|local|internal|test|invalid|lan|\d+)$/i.test(host) ||
    site.href.length > 500
  )
    return null
  return { profile: profile.trim(), login: login.trim(), url: site.href, sealedPassword: encrypt(password) }
}

export async function listTestAccounts(campaign: Types.ObjectId) {
  const rows = await BetaTestAccount.find({ campaign }).select('+sealedPassword').sort({ profile: 1, _id: 1 }).lean()
  return rows.map(({ _id, profile, url, login, sealedPassword }) => ({
    _id,
    profile,
    url,
    login,
    password: decrypt(sealedPassword),
  }))
}
