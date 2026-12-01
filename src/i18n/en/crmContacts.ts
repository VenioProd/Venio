import type fr from '../fr/crmContacts'

// Lead contacts, "wrong person", last call outcome and the CRM's active project.
const en: Record<keyof typeof fr, string> = {
  'crmContacts.title': 'Contacts',
  'crmContacts.primary': 'Main contact',
  'crmContacts.others': 'Other contacts',
  'crmContacts.empty': 'No other contact.',
  'crmContacts.add': 'Add a contact',
  'crmContacts.remove': 'Remove',
  'crmContacts.makePrimary': 'Make main contact',
  'crmContacts.save': 'Save contacts',
  'crmContacts.saved': 'Contacts saved.',
  'crmContacts.field.name': 'Name',
  'crmContacts.field.role': 'Role',
  'crmContacts.field.phone': 'Phone',
  'crmContacts.field.email': 'Email',
  'crmContacts.redirect.title': 'Right person to reach',
  'crmContacts.redirect.help':
    'They become the main contact and the lead goes back to the queue. Without a direct number, call the switchboard again and ask for them.',
  'crmContacts.lastCall': 'Last call: {outcome}, {when}',
  'crmContacts.project.label': 'Project',
  'crmContacts.project.all': 'All projects',
}

export default en
