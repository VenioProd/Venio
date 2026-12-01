import { runMigrationCli } from '../../src/scripts/migrate.js'

if (process.argv[1]?.includes('018-purge-anonymized-lead-audits')) {
  runMigrationCli([process.argv.includes('--apply') ? '--apply' : '--dry-run', '018']).catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
}
