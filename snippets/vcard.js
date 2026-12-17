// ORVEXIA Business NFC: build a vCard 3.0 for the "Save contact" button.
const normPhone = p => String(p || '').replace(/[^\d+]/g, '').slice(0, 16);

function vcard(e, org) {
  const parts = e.name.trim().split(/\s+/);
  return [
    'BEGIN:VCARD', 'VERSION:3.0',
    `FN:${e.name}`,
    `N:${parts.slice(1).join(' ')};${parts[0]};;;`,
    org ? `ORG:${org}` : '',
    e.role ? `TITLE:${e.role}` : '',
    e.phone ? `TEL;TYPE=CELL:${normPhone(e.phone)}` : '',
    e.email ? `EMAIL:${e.email}` : '',
    e.website ? `URL:${e.website}` : '',
    'END:VCARD',
  ].filter(Boolean).join('\r\n');
}

module.exports = { vcard };

if (require.main === module) {
  // Fictional demo contact
  console.log(vcard({ name: 'Alex Rivera', role: 'Sales', phone: '(555) 010-2030', email: 'alex@example.com', website: 'https://example.com' }, 'Example Co.'));
}
