import { Link, useLocation } from 'react-router-dom'
import SEO from '../components/SEO'
import StructuredData from '../components/StructuredData'
import QualificationForm from '../components/qualification/QualificationForm'
import { useI18n } from '../context/I18nContext'
import { useStylesDePage } from '../site/moteur/useStylesDePage'
import '../styles/assemblage/contact.css'

const Contact = () => {
  useStylesDePage('contact')
  const location = useLocation()
  const { t } = useI18n()
  return (
    <div className="bloc contact">
      <SEO
        title={t('pubForms.contact.seoTitle')}
        description={t('pubForms.contact.seoDescription')}
        keywords={t('pubForms.contact.seoKeywords')}
      />
      <StructuredData type="contact" />
      <div className="contact-tete">
        <h1>{t('pubForms.contact.titleLead')}</h1>
        <p className="chapo">{t('pubForms.contact.lede')}</p>
      </div>
      {/* La clé relance le formulaire quand un lien /contact?besoin=… est suivi depuis la page elle-même. */}
      <QualificationForm key={location.search} />
      <p className="contact-direct">
        {t('pubForms.contact.directLead')} <a href="mailto:contact@venio.paris">contact@venio.paris</a>
        <br />
        {t('pubForms.contact.directData')} <Link to="/confidentialite">{t('pubForms.contact.privacyLink')}</Link>.
      </p>
    </div>
  )
}

export default Contact
