import GradientMeshBackground from '../components/GradientMeshBackground'
import NeonDivider from '../components/NeonDivider'
import SEO from '../components/SEO'
import './Legal.css'

/**
 * Déclaration d'accessibilité volontaire (A11Y-19) — RGAA 4.1, état « partiellement conforme ».
 * Rédigée en français comme les autres pages légales : `lang="fr"` reste juste quand l'interface
 * est passée en anglais (A11Y-18).
 */
const Accessibilite = () => {
  return (
    <>
      <SEO
        title="Déclaration d'accessibilité"
        description="Déclaration d'accessibilité de Venio : état de conformité au RGAA 4.1, non-conformités connues et contact."
      />
      <GradientMeshBackground />
      <div className="legal-page" lang="fr">
        <section className="legal-hero">
          <h1>DÉCLARATION D’ACCESSIBILITÉ</h1>
        </section>

        <NeonDivider />

        <section className="legal-content">
          <div className="legal-section">
            <p>
              Venio s’engage à rendre son site internet, son espace client et ses outils accessibles, conformément au
              référentiel général d’amélioration de l’accessibilité (RGAA) version 4.1, qui reprend les critères de
              niveau AA des règles WCAG 2.1, complétés par ceux des WCAG 2.2.
            </p>
            <p>
              Cette déclaration est publiée volontairement. Elle s’applique au site <strong>venio.paris</strong>, à
              l’espace client (<strong>venio.paris/espace-client</strong>) et aux liens de paiement et de test envoyés
              par Venio.
            </p>
          </div>

          <div className="legal-section">
            <h2>État de conformité</h2>
            <p>
              Le site venio.paris est <strong>partiellement conforme</strong> au RGAA 4.1, en raison des non-conformités
              énumérées ci-dessous.
            </p>
            <p>
              Ce statut repose sur un audit interne du code source réalisé le 7 décembre 2026, suivi d’une série de
              correctifs. Il ne s’agit pas d’un audit RGAA complet sur échantillon de pages : aucun taux de conformité
              chiffré n’est donc publié à ce stade. Un audit externe est prévu avant toute déclaration de conformité
              totale.
            </p>
          </div>

          <div className="legal-section">
            <h2>Ce qui a été mis en place</h2>
            <ul>
              <li>
                Langue de la page déclarée et synchronisée avec la langue choisie ; zoom du navigateur non bloqué.
              </li>
              <li>
                Zone de contenu principale (<em>main</em>) et lien d’évitement « Aller au contenu » sur toutes les pages
                ; titre de page propre à chaque écran.
              </li>
              <li>
                Après chaque changement de page, le focus clavier est placé sur le titre principal de la nouvelle page.
              </li>
              <li>
                Fenêtres modales et panneaux latéraux : rôle de dialogue, titre annoncé, fermeture par la touche Échap,
                focus maintenu dans la fenêtre puis rendu à l’élément d’origine.
              </li>
              <li>
                Champs de connexion, d’inscription et de profil étiquetés ; messages d’erreur reliés aux champs et
                annoncés ; remplissage automatique des champs d’identité.
              </li>
              <li>
                Tableaux de suivi (kanbans) : chaque carte propose un menu « Déplacer vers… » utilisable au clavier, en
                complément du glisser-déposer. Planning (diagramme de Gantt) : chaque tâche propose un menu « Ajuster
                les dates » (décaler d’un jour, allonger, raccourcir) qui remplace le glissement des barres, et annonce
                les nouvelles dates.
              </li>
              <li>
                Champs de l’outil de gestion interne, filtres de la comptabilité compris : chaque champ porte une
                étiquette reliée ou un nom accessible.
              </li>
              <li>
                Tableaux de données de l’outil de gestion : titre (légende) et en-têtes de colonnes explicitement
                associés.
              </li>
              <li>
                Liens qui s’ouvrent dans un nouvel onglet signalés aux lecteurs d’écran ; icônes décoratives masquées
                aux technologies d’assistance.
              </li>
              <li>
                Vidéos et audios téléversés (messagerie interne, décisions, documents) : une piste de sous-titres WebVTT
                déposée avec le média sous le même nom (« video.vtt » à côté de « video.mp4 ») est affichée comme
                sous-titres, et sa transcription est proposée sous le lecteur ; à défaut, un fichier .vtt peut être
                chargé pour la lecture en cours. Les enregistrements d’appels sont accompagnés de leur transcription.
              </li>
              <li>Contrastes des textes secondaires, des liens, des bordures de champ et de l’indicateur de focus.</li>
              <li>Animations réduites lorsque le système demande de limiter les mouvements.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>Contenus non accessibles</h2>
            <h3>Non-conformités connues</h3>
            <ul>
              <li>
                Les tableaux de données de l’espace client et de l’espace commercial n’ont pas tous de titre ni
                d’en-têtes explicitement associés (RGAA 5.4 à 5.7).
              </li>
              <li>
                Une partie des icônes décoratives en SVG hors de l’outil de gestion n’est pas masquée aux technologies
                d’assistance (RGAA 1.2).
              </li>
              <li>
                Sous-titres des médias téléversés (RGAA 4.1 à 4.3) : ils ne sont présents que si la personne qui dépose
                la vidéo joint aussi sa piste .vtt ; aucun sous-titrage ni transcription n’est généré automatiquement,
                aucune audiodescription n’est proposée, et une piste chargée à la main n’est pas conservée. Le
                téléversement n’impose pas encore la piste pour une vidéo.
              </li>
              <li>
                Certains textes de très petite taille et quelques couleurs de statut sur fond clair restent sous le
                seuil de contraste de 4,5:1 (RGAA 3.2).
              </li>
              <li>Les messages de notification ne sont pas tous conservés dans un historique consultable.</li>
            </ul>
            <h3>Points non vérifiés</h3>
            <p>
              L’affichage avec un zoom de 200 %, l’adaptation à une largeur de 320 pixels, la restitution par les
              lecteurs d’écran et les alternatives aux graphiques n’ont pas encore été testés en conditions réelles.
            </p>
            <h3>Dérogations</h3>
            <p>Aucune dérogation pour charge disproportionnée n’est invoquée.</p>
            <h3>Contenus non soumis à l’obligation</h3>
            <p>
              Les documents bureautiques téléversés par les utilisateurs et les contenus de services tiers (paiement en
              ligne, visioconférence) ne sont pas couverts par cette déclaration.
            </p>
          </div>

          <div className="legal-section">
            <h2>Établissement de cette déclaration</h2>
            <p>
              Cette déclaration a été établie le 7 décembre 2026.
              <br />
              Technologies utilisées : HTML5, CSS, JavaScript (React).
              <br />
              Outils de vérification : revue manuelle du code, tests automatisés axe-core, règles de qualité
              eslint-plugin-jsx-a11y, calcul des contrastes à partir des couleurs du thème.
            </p>
          </div>

          <div className="legal-section">
            <h2>Retour d’information et contact</h2>
            <p>
              Si vous n’arrivez pas à accéder à un contenu ou à un service, contactez-nous pour être orienté vers une
              alternative accessible ou obtenir le contenu sous une autre forme :
            </p>
            <ul>
              <li>
                par courriel : <a href="mailto:contact@venio.paris?subject=Accessibilit%C3%A9">contact@venio.paris</a>{' '}
                (objet « Accessibilité ») ;
              </li>
              <li>par courrier : Venio, 60 rue François 1er, 75008 Paris.</li>
            </ul>
            <p>Nous nous engageons à répondre dans un délai de deux semaines.</p>
          </div>

          <div className="legal-section">
            <h2>Voies de recours</h2>
            <p>
              Si vous constatez un défaut d’accessibilité qui vous empêche d’accéder à un contenu ou à une
              fonctionnalité, que vous nous l’avez signalé et que vous n’avez pas obtenu de réponse satisfaisante, vous
              pouvez :
            </p>
            <ul>
              <li>
                écrire un message au{' '}
                <a href="https://formulaire.defenseurdesdroits.fr/" rel="noopener noreferrer">
                  Défenseur des droits
                </a>{' '}
                ;
              </li>
              <li>
                contacter le délégué du Défenseur des droits dans votre région (
                <a href="https://www.defenseurdesdroits.fr/saisir/delegues" rel="noopener noreferrer">
                  liste des délégués
                </a>
                ) ;
              </li>
              <li>
                envoyer un courrier, gratuitement, à : Défenseur des droits, Libre réponse 71120, 75342 Paris CEDEX 07.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </>
  )
}

export default Accessibilite
