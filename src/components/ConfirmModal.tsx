import React from 'react'
import ConfirmDialog from './ui/ConfirmDialog'

export interface ConfirmModalProps {
  isOpen: boolean
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => void
  onCancel: () => void
  variant?: 'danger' | 'warning' | 'info'
  busy?: boolean
}

/**
 * Ancienne API conservée pour ses consommateurs : délègue à `ConfirmDialog`
 * (Modal unique : rôle, Échap, piège et restitution du focus).
 */
const ConfirmModal: React.FC<ConfirmModalProps> = ({ isOpen, ...props }) => <ConfirmDialog open={isOpen} {...props} />

export default ConfirmModal
