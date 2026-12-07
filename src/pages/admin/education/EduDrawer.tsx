import Drawer, { type DrawerProps } from '../../../components/ui/Drawer'

/**
 * Tiroir latéral du module Formation (A11Y-03, A11Y-11) : `Drawer` partagé (rôle dialog,
 * titre relié, Échap, piège et restitution du focus) habillé des classes `edu-drawer*`
 * pour garder la largeur, le fond et les marges des anciens tiroirs artisanaux.
 */
export function EduDrawer({ className, bodyClassName, ...props }: DrawerProps) {
  return (
    <Drawer
      {...props}
      className={`edu-drawer${className ? ` ${className}` : ''}`}
      bodyClassName={`edu-drawer-body${bodyClassName ? ` ${bodyClassName}` : ''}`}
    />
  )
}
