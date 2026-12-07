// Fichiers soumis aux règles jsx-a11y en erreur (voir eslint.config.js).
// Chaque fichier corrigé lors du chantier accessibilité y est ajouté : une régression
// (clic sur div sans clavier, champ sans libellé, bouton-icône sans nom…) casse le lint.
export const A11Y_STRICT_FILES = [
  // Primitives
  'src/components/ui/**/*.tsx',
  'src/components/FormField.tsx',
  // Shells et pages publiques
  'src/components/AdminShell.tsx',
  'src/components/ClientShell.tsx',
  'src/components/Footer.tsx',
  'src/pages/Accessibilite.tsx',
  'src/pages/commercial/CommercialSpace.tsx',
]
