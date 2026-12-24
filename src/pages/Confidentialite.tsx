import React from 'react'
import SEO from '../components/SEO'
import PageLegale from '../site/legal/PageLegale'
import NewTabHint from '../components/ui/NewTabHint'

const Confidentialite = () => {
  return (
    <>
      <SEO
        title="Politique de Confidentialité"
        description="Politique de confidentialité de Venio. Traitement des données personnelles conforme au RGPD."
        noindex={true}
      />
      <PageLegale titre="Politique de confidentialité">
        <div className="legal-section">
          <h2>Responsable du traitement</h2>
          <p>
            <strong>Venio</strong>
            <br />
            Représentant légal : Raphaël BENTVELZEN
            <br />
            Siège social : 60 Rue François 1er, 75008 Paris, France
            <br />
            Email : contact@venio.paris
            <br />
            SIREN : 939549473
          </p>
        </div>

        <div className="legal-section">
          <h2>Données collectées</h2>
          <h3>1. Données collectées via le formulaire de contact</h3>
          <p>
            Lorsque vous utilisez le formulaire de contact du site venio.paris, nous collectons les informations
            suivantes :
          </p>
          <ul>
            <li>Prénom et nom</li>
            <li>Adresse email</li>
            <li>Numéro de téléphone (facultatif)</li>
            <li>Nom de l'entreprise (facultatif)</li>
            <li>Sujet et contenu du message</li>
          </ul>
          <p>
            <strong>Finalité :</strong> répondre à votre demande de contact ou de devis.
            <br />
            <strong>Base légale :</strong> intérêt légitime (article 6.1.f du RGPD).
            <br />
            <strong>Durée de conservation :</strong> 3 ans à compter du dernier contact.
          </p>

          <h3>2. Données collectées via l'espace client</h3>
          <p>
            Si vous êtes client de Venio, un espace client sécurisé vous est attribué. Les données suivantes sont
            traitées :
          </p>
          <ul>
            <li>Nom, prénom, email professionnel</li>
            <li>Nom de l'entreprise, téléphone, adresse</li>
            <li>Données liées aux projets (messages, fichiers, factures)</li>
          </ul>
          <p>
            <strong>Finalité :</strong> exécution du contrat de prestation de services.
            <br />
            <strong>Base légale :</strong> exécution contractuelle (article 6.1.b du RGPD).
            <br />
            <strong>Durée de conservation :</strong> durée de la relation commerciale + 5 ans (obligations légales).
          </p>
        </div>

        <div className="legal-section">
          <h2>Cookies</h2>
          <p>
            Le site venio.paris utilise uniquement des <strong>cookies techniques strictement nécessaires</strong> au
            fonctionnement du site :
          </p>
          <ul>
            <li>Token d'authentification pour l'espace client et l'espace administrateur</li>
            <li>Préférence de thème (clair/sombre), conservée dans le stockage local du navigateur</li>
            <li>Consentement cookies</li>
          </ul>
          <p>
            <strong>Aucun cookie de tracking, d'analyse ou de publicité n'est utilisé.</strong> Aucune donnée n'est
            transmise à des tiers à des fins publicitaires.
          </p>
        </div>

        <div className="legal-section">
          <h2>Partage des données</h2>
          <p>
            Vos données personnelles ne sont jamais vendues ni cédées à des tiers. Elles peuvent être communiquées
            uniquement :
          </p>
          <ul>
            <li>À l'hébergeur du site (OVH / Ionos) pour l'hébergement technique</li>
            <li>Au service d'envoi d'emails (serveur SMTP Ionos) pour l'envoi des messages et des notifications</li>
            <li>
              Aux prestataires techniques qui traitent les données pour le compte de Venio, dans la limite de leur
              mission (paiement en ligne, téléphonie, suivi des erreurs) ; leur liste est communiquée sur demande
            </li>
            <li>Aux autorités compétentes en cas d'obligation légale</li>
          </ul>
        </div>

        <div className="legal-section">
          <h2>Sécurité des données</h2>
          <p>
            Venio met en œuvre les mesures techniques et organisationnelles appropriées pour protéger vos données
            personnelles contre tout accès non autorisé, modification, divulgation ou destruction. Les mots de passe
            sont stockés sous forme hashée (bcrypt) et les communications sont chiffrées via HTTPS.
          </p>
        </div>

        <div className="legal-section">
          <h2>Vos droits</h2>
          <p>
            Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés,
            vous disposez des droits suivants :
          </p>
          <ul>
            <li>
              <strong>Droit d'accès :</strong> obtenir la confirmation que vos données sont traitées et en recevoir une
              copie
            </li>
            <li>
              <strong>Droit de rectification :</strong> faire corriger vos données inexactes ou incomplètes
            </li>
            <li>
              <strong>Droit à l'effacement :</strong> demander la suppression de vos données
            </li>
            <li>
              <strong>Droit à la limitation :</strong> demander la limitation du traitement de vos données
            </li>
            <li>
              <strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré et lisible
            </li>
            <li>
              <strong>Droit d'opposition :</strong> vous opposer au traitement de vos données
            </li>
          </ul>
          <p>
            Pour exercer vos droits, contactez-nous à : <strong>contact@venio.paris</strong>
          </p>
          <p>
            Vous pouvez également introduire une réclamation auprès de la <strong>CNIL</strong> (Commission Nationale de
            l'Informatique et des Libertés) :{' '}
            <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
              www.cnil.fr
              <NewTabHint />
            </a>
          </p>
        </div>

        <div className="legal-section">
          <h2>Modification de cette politique</h2>
          <p>
            Venio se réserve le droit de modifier la présente politique de confidentialité à tout moment. La version en
            vigueur est celle accessible sur le site venio.paris. Dernière mise à jour : décembre 2026.
          </p>
        </div>
      </PageLegale>
    </>
  )
}

export default Confidentialite
