/**
 * Lecture minimale d'un fichier WebVTT (sous-titres) : sert à afficher la transcription
 * texte d'une vidéo ou d'un audio téléversé (RGAA 4.1 à 4.3, WCAG 1.2.1 et 1.2.2).
 */

/** Vrai si le texte commence par l'en-tête obligatoire `WEBVTT`. */
export function isWebVtt(text: string): boolean {
  return /^\uFEFF?WEBVTT(?:[ \t].*)?(?:\r?\n|$)/.test(text)
}

/** Texte des répliques, dans l'ordre, sans horodatage, identifiants, notes ni balises. */
export function vttCues(text: string): string[] {
  if (!isWebVtt(text)) return []
  const blocks = text
    .replace(/^\uFEFF/, '')
    .replace(/\r\n?/g, '\n')
    .split(/\n{2,}/)
  const cues: string[] = []
  for (const block of blocks) {
    const lines = block.split('\n')
    const timing = lines.findIndex((line) => line.includes('-->'))
    if (timing < 0) continue // en-tête, NOTE, STYLE, REGION
    const body = lines
      .slice(timing + 1)
      .map((line) =>
        line
          .replace(/<[^>]*>/g, '')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&nbsp;/g, ' ')
          .replace(/&amp;/g, '&')
          .trim(),
      )
      .filter(Boolean)
      .join(' ')
    if (body) cues.push(body)
  }
  return cues
}

/** Index de la piste de sous-titres jointe au média (même nom de base, extension `.vtt`), ou -1. */
export function findCaptionsSibling<T extends { originalName: string }>(media: T, files: T[]): number {
  const base = media.originalName.replace(/\.[^.]+$/, '').toLowerCase()
  return files.findIndex((file) => file !== media && file.originalName.toLowerCase() === `${base}.vtt`)
}
