import { defineConfig } from 'vitest/config'
export default defineConfig({
  test: {
    // Force NODE_ENV=test dans les workers, même si l'environnement hôte
    // exporte NODE_ENV=production (CI, shell de déploiement) : sinon les
    // gardes « production » du code applicatif changent le comportement testé.
    env: { NODE_ENV: 'test' },
    globals: true,
    environment: 'node',
    setupFiles: ['./src/__tests__/helpers/listenLoopback.ts'],
    // On sérialise l'exécution des fichiers de tests pour éviter que
    // plusieurs MongoMemoryServer démarrent en parallèle (saturation
    // CPU/mémoire). Plus lent mais déterministe.
    fileParallelism: false,
    hookTimeout: 30_000,
    testTimeout: 15_000,
    exclude: ['**/node_modules/**', '**/dist/**', '**/uploads/**', '**/.git/**'],
    // `npm run test:coverage` (CI) : couverture mesurée sur les modules
    // financiers seulement — facturation, TVA, numérotation légale. Les seuils
    // sont calés juste sous la couverture mesurée : ils ne doivent que monter.
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'text', 'json-summary'],
      reportsDirectory: './coverage',
      reportOnFailure: true,
      include: [
        'src/lib/billing/**/*.ts',
        'src/lib/projectFinance/issueInvoice.ts',
        'src/lib/projectFinance/creditNotes.ts',
        'src/lib/accounting/vatComputation.ts',
        'src/models/Sequence.ts',
      ],
      exclude: ['**/*.test.ts', '**/__tests__/**'],
      // Mesuré le 2026-12-07 sur la suite complète, avec les tests TVA
      // (vat-computation.test.ts) : 91,13 / 82,09 / 96 / 93,62 %
      // (vatComputation.ts seul : 98,8 / 89,5 / 95,2 / 99,3 %).
      thresholds: {
        statements: 91,
        branches: 82,
        functions: 96,
        lines: 93,
      },
    },
  },
})
