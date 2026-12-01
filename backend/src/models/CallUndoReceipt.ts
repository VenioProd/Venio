import mongoose, { type Types } from 'mongoose'

export interface ICallUndoReceipt {
  author: Types.ObjectId
  clientRequestId: string
  createdAt: Date
}

/**
 * Reçu d'un résultat d'appel annulé. L'annulation supprime l'interaction, qui était le seul reçu d'idempotence :
 * sans celui-ci, un renvoi tardif de la même saisie (même `clientRequestId`) serait traité comme neuf et
 * referait le résultat. Conservé 24 h, comme les autres clés d'idempotence.
 */
const callUndoReceiptSchema = new mongoose.Schema<ICallUndoReceipt>(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    clientRequestId: { type: String, required: true, maxlength: 64 },
    createdAt: { type: Date, default: Date.now, expires: 86400 },
  },
  { timestamps: false },
)

callUndoReceiptSchema.index({ author: 1, clientRequestId: 1 }, { unique: true })

export default mongoose.model<ICallUndoReceipt>('CallUndoReceipt', callUndoReceiptSchema)
