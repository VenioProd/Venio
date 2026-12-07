import Modal, { type ModalProps } from './Modal'

/**
 * Tiroir latéral accessible (A11Y-03, A11Y-11, A11Y-12) : même contrat que `Modal`
 * — `role="dialog"`, `aria-modal`, titre relié, Échap (tiroir du dessus seulement),
 * piège du focus, arrière-plan inerte, restitution du focus au déclencheur.
 *
 * Le panneau s'ancre à droite ; `size` règle sa largeur. `titleHidden` garde le titre
 * pour les lecteurs d'écran quand le tiroir dessine son propre en-tête visuel.
 */
export type DrawerProps = Omit<ModalProps, 'variant' | 'tone' | 'role'>

export default function Drawer(props: DrawerProps) {
  return <Modal {...props} variant="drawer" />
}
