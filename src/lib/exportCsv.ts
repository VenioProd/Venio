/**
 * Escapes a CSV field value by handling special characters.
 * Fields containing commas, double quotes, or newlines are wrapped in double quotes.
 * Any existing double quotes within the field are escaped by doubling them.
 */
function escapeField(raw: string): string {
  // Un tableur exécute une cellule qui commence par = + - @ : préfixe neutre, comme l'export serveur.
  const value = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw
  if (value.includes('"') || value.includes(',') || value.includes('\n') || value.includes('\r')) {
    return `"${value.replace(/"/g, '""')}"`
  }
  return value
}

/**
 * Generates a CSV file and triggers a browser download.
 *
 * @param filename - The name of the downloaded file (should end with .csv)
 * @param headers - Array of column header strings
 * @param rows - 2D array of string values, one sub-array per row
 */
export function exportToCsv(filename: string, headers: string[], rows: string[][]): void {
  downloadCsv(filename, [csvLines([headers, ...rows])])
}

export function csvLines(rows: string[][]): string {
  return rows.map((row) => row.map(escapeField).join(',')).join('\r\n')
}

export function downloadCsv(filename: string, parts: BlobPart[]): void {
  const blob = new Blob(['\uFEFF', ...parts], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)

  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.style.display = 'none'
  document.body.appendChild(anchor)
  anchor.click()

  document.body.removeChild(anchor)
  URL.revokeObjectURL(url)
}
