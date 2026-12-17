// ORVEXIA Business NFC: one-time activation codes.
// The code is random, shown to the owner once, and only its SHA-256 hash is stored.
const crypto = require('crypto');

const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789'; // no 0/o, 1/l/i to avoid mix-ups

function randomCode(n = 20, alphabet = ALPHABET) {
  const bytes = crypto.randomBytes(n);
  return Array.from(bytes, b => alphabet[b % alphabet.length]).join('');
}

const sha256 = s => crypto.createHash('sha256').update(s).digest('hex');

function issue() {
  const code = randomCode();
  return { code, record: { hash: sha256(code), used: false } };
}

function redeem(record, attempt) {
  if (record.used) return 'Code already used';
  const ok = crypto.timingSafeEqual(Buffer.from(sha256(attempt)), Buffer.from(record.hash));
  if (!ok) return 'Wrong code';
  record.used = true;
  return 'Activated';
}

module.exports = { randomCode, issue, redeem };

if (require.main === module) {
  const { code, record } = issue();
  console.log('Show once to the owner:', code);
  console.log('Stored:', record);
  console.log(redeem(record, 'wrong-code-123456789'));
  console.log(redeem(record, code));
  console.log(redeem(record, code));
}
