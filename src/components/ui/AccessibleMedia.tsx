import { useId, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { useI18n } from '../../context/I18nContext'
import { isWebVtt, vttCues } from '../../lib/webvtt'
import './AccessibleMedia.css'

/**
 * Lecteur vidéo ou audio d'un fichier téléversé, avec sous-titres et transcription
 * (RGAA 4.1 à 4.3, WCAG 1.2.1 et 1.2.2).
 *
 * - `captions` : contenu WebVTT joint au média (ex. « video.vtt » déposé avec « video.mp4 ») ;
 * - à défaut, l'utilisateur peut charger un fichier `.vtt` local pour la lecture en cours ;
 * - la vidéo reçoit une piste `<track kind="captions">`, et la transcription texte des
 *   répliques est proposée sous le lecteur (seule alternative utile pour un audio).
 */
interface AccessibleMediaProps {
  kind: 'video' | 'audio'
  src: string
  /** Nom du média, repris dans le nom accessible du lecteur. */
  title: string
  /** Contenu WebVTT joint au média, s'il existe. */
  captions?: string | null
  className?: string
  style?: CSSProperties
  /** Texte de repli des navigateurs sans lecteur. */
  fallback?: ReactNode
}

export default function AccessibleMedia({
  kind,
  src,
  title,
  captions,
  className,
  style,
  fallback,
}: AccessibleMediaProps) {
  const { t, locale } = useI18n()
  const inputId = useId()
  // Piste chargée à la main : propre au média en cours (oubliée si `src` change).
  const [local, setLocal] = useState<{ src: string; vtt: string | null; invalid: boolean } | null>(null)
  const localVtt = local?.src === src ? local.vtt : null
  const invalid = local?.src === src && local.invalid
  const vtt = captions && isWebVtt(captions) ? captions : localVtt
  const cues = useMemo(() => (vtt ? vttCues(vtt) : []), [vtt])
  // URL data: plutôt que blob: — rien à libérer (CSP : media-src autorise data:).
  const trackUrl = vtt ? `data:text/vtt;charset=utf-8,${encodeURIComponent(vtt)}` : undefined

  const loadLocal = async (file: File | undefined) => {
    if (!file) return
    const text = await file.text()
    const valid = isWebVtt(text)
    setLocal({ src, vtt: valid ? text : null, invalid: !valid })
  }

  const label = t('a11y.media.player', { name: title })
  return (
    <div className="a11y-media">
      {kind === 'video' ? (
        <video src={src} controls playsInline aria-label={label} className={className} style={style}>
          <track
            key={trackUrl ?? 'none'}
            kind="captions"
            src={trackUrl}
            srcLang={locale}
            label={t('a11y.media.captionsLabel')}
            default
          />
          {fallback}
        </video>
      ) : (
        <audio src={src} controls aria-label={label} className={className} style={style}>
          <track
            key={trackUrl ?? 'none'}
            kind="captions"
            src={trackUrl}
            srcLang={locale}
            label={t('a11y.media.captionsLabel')}
            default
          />
          {fallback}
        </audio>
      )}

      <div className="a11y-media__tools">
        {!captions && (
          <span className="a11y-media__load">
            <label htmlFor={inputId}>{t('a11y.media.loadCaptions')}</label>
            <input
              id={inputId}
              type="file"
              accept=".vtt,text/vtt"
              aria-describedby={invalid ? `${inputId}-error` : undefined}
              onChange={(event) => void loadLocal(event.target.files?.[0])}
            />
          </span>
        )}
        {invalid && (
          <p id={`${inputId}-error`} role="alert" className="a11y-media__error">
            {t('a11y.media.invalidVtt')}
          </p>
        )}
        {cues.length > 0 ? (
          <details className="a11y-media__transcript">
            <summary>{t('a11y.media.transcript')}</summary>
            <div>
              {cues.map((cue, index) => (
                <p key={index}>{cue}</p>
              ))}
            </div>
          </details>
        ) : (
          !captions && <p className="a11y-media__hint">{t('a11y.media.noCaptions')}</p>
        )}
      </div>
    </div>
  )
}
