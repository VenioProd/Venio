import { runMigrationCli } from '../../src/scripts/migrate.js'

if (process.argv[1]?.includes('017-rename-vigno-project')) {
  runMigrationCli([process.argv.includes('--apply') ? '--apply' : '--dry-run', '017']).catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
}
