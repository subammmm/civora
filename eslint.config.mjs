import nextVitals from 'eslint-config-next/core-web-vitals';

const config = [
  ...nextVitals,
  { rules: { 'react/no-unescaped-entities': 'off' } },
  // Static legacy assets, scripts and tests are not linted.
  { ignores: ['public/**', 'scripts/**', 'tests/**'] },
];

export default config;
