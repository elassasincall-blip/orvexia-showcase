// ORVEXIA Business NFC: basic anti-phishing check for the links on an NFC card.
// Returns '' when the link is acceptable, or a short reason when it is not.
const SHORTENERS = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd', 'buff.ly', 'rebrand.ly', 'cutt.ly', 'shorturl.at'];

function checkUrl(u) {
  let x;
  try { x = new URL(u); } catch (e) { return 'Invalid URL'; }
  if (x.protocol !== 'https:') return 'Only https:// links are accepted';
  if (x.username || x.password) return 'Links cannot contain a user name or password';
  const h = x.hostname.toLowerCase();
  if (/^\d+\.\d+\.\d+\.\d+$/.test(h) || h.includes('[')) return 'IP addresses are not accepted; use a domain';
  if (h.startsWith('xn--') || h.includes('.xn--')) return 'Domain with special characters (possible spoofing): check it';
  if (SHORTENERS.includes(h)) return 'Link shorteners are not accepted: use the final link';
  return '';
}

module.exports = { checkUrl };

if (require.main === module) {
  for (const u of ['https://orvexiatech.com', 'http://example.com', 'https://bit.ly/abc', 'https://user:pass@site.com', 'https://192.168.0.1', 'https://xn--pple-43d.com']) {
    console.log(u.padEnd(30), checkUrl(u) || 'OK');
  }
}
