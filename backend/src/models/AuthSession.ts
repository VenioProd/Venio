import crypto from 'crypto'
import mongoose, { type Types } from 'mongoose'

export interface IAuthSession {
  userId: Types.ObjectId
  tokenHash: string
  sessionVersion: number
  expiresAt: Date
  revokedAt: Date | null
  impersonatorId: Types.ObjectId | null
  mfaVerifiedAt: Date | null
  mfaEnrollmentOnly: boolean
  deviceId: Types.ObjectId | null
  userAgent: string
  ip: string
  createdAt: Date
  updatedAt: Date
}

const authSessionSchema = new mongoose.Schema<IAuthSession>(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    // The browser receives only the opaque random value. A database leak cannot
    // be used to replay a session because only its SHA-256 digest is persisted.
    tokenHash: { type: String, required: true, unique: true, index: true },
    // Captured when the opaque browser session is issued. This lets us reject
    // sessions created before a credentials or authorization change even if a
    // bulk revocation was interrupted or raced with session creation.
    sessionVersion: { type: Number, required: true, default: 0 },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
    revokedAt: { type: Date, default: null, index: true },
    impersonatorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    mfaVerifiedAt: { type: Date, default: null },
    // A password-authenticated privileged user whose enrollment grace period
    // expired may only call the MFA enrollment endpoints until verification.
    mfaEnrollmentOnly: { type: Boolean, required: true, default: false },
    // Renseigné pour les access tokens de l'app native : la session suit alors
    // le cycle de vie de l'appareil (MobileDevice) qui l'a obtenue.
    deviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'MobileDevice', default: null, index: true },
    // Navigateur et adresse à l'ouverture de la session, pour que le titulaire
    // reconnaisse ses sessions dans « Sessions et appareils ».
    userAgent: { type: String, default: '', maxlength: 400 },
    ip: { type: String, default: '', maxlength: 64 },
  },
  { timestamps: true },
)

export function hashSessionToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex')
}

export default mongoose.model<IAuthSession>('AuthSession', authSessionSchema)
