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
      // Mesuré le 2026-12-07 sur la suite complète : 53,09 / 44,51 / 59,57 / 54,96 %.
      // vatComputation.ts (déclarations de TVA) n'est couvert par aucun test (< 1 %) :
      // c'est lui qui tire la moyenne vers le bas ; facturation et numérotation
      // sont entre 70 et 100 %. Relever ces seuils quand des tests TVA arrivent.
      thresholds: {
        statements: 53,
        branches: 44,
        functions: 59,
        lines: 54,
      },
    },
  },
})
