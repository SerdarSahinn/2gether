/**
 * Local assertion for AuthContext mapAuthError mapping.
 * Run: node scripts/check-map-auth-error.mjs
 *
 * Mirrors the production mapper rules (code-first; no broad includes('invalid email')).
 */
function mapAuthError(error) {
  const message = error.message ?? '';
  const code = (error.code ?? '').toLowerCase();
  const lower = message.toLowerCase();

  if (
    code === 'email_not_confirmed' ||
    lower === 'email not confirmed' ||
    lower.includes('email not confirmed') ||
    lower.includes('email_not_confirmed') ||
    (lower.includes('not confirmed') && lower.includes('email'))
  ) {
    return 'CONFIRM';
  }

  if (
    code === 'invalid_credentials' ||
    lower.includes('invalid login credentials') ||
    lower.includes('invalid credentials') ||
    lower === 'invalid email or password' ||
    lower.includes('invalid email or password')
  ) {
    return 'CREDS';
  }

  if (
    code === 'email_address_invalid' ||
    code === 'invalid_email' ||
    lower.includes('unable to validate email address') ||
    lower.includes('email address is invalid') ||
    lower === 'invalid email' ||
    lower === 'please enter a valid email'
  ) {
    return 'GECERLI';
  }

  if (
    code === 'validation_failed' &&
    (lower.includes('email address') || lower.includes('valid email')) &&
    !lower.includes('password')
  ) {
    return 'GECERLI';
  }

  return 'RAW';
}

const cases = [
  [{ message: 'Email not confirmed', code: 'email_not_confirmed' }, 'CONFIRM'],
  [{ message: 'Email not confirmed', code: undefined }, 'CONFIRM'],
  [{ message: 'Email not confirmed', code: 'validation_failed' }, 'CONFIRM'],
  [{ message: 'Invalid login credentials', code: 'invalid_credentials' }, 'CREDS'],
  [{ message: 'Invalid email or password', code: undefined }, 'CREDS'],
  [{ message: 'Invalid email or password', code: 'validation_failed' }, 'CREDS'],
  [
    {
      message: 'Unable to validate email address: invalid format',
      code: 'validation_failed',
    },
    'GECERLI',
  ],
  [{ message: 'Email address is invalid', code: 'email_address_invalid' }, 'GECERLI'],
];

let failed = 0;
for (const [input, expected] of cases) {
  const got = mapAuthError(input);
  const ok = got === expected;
  if (!ok) failed += 1;
  console.log(ok ? 'OK' : 'FAIL', JSON.stringify(input), '=>', got, '(expected', expected + ')');
}

if (failed) {
  console.error(`\n${failed} assertion(s) failed`);
  process.exit(1);
}
console.log('\nAll mapAuthError assertions passed');
