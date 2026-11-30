// Comprueba que los commits se firman con la identidad de GitHub del proyecto.
// Se ejecuta en el hook .githooks/pre-commit y con `npm run check-author`.
import { execFileSync } from 'node:child_process';

const EXPECTED_NAME = 'JLproj3cts';
const EXPECTED_EMAIL = '355422288+JLproj3cts@users.noreply.github.com';

const ident = (v) => execFileSync('git', ['var', v], { encoding: 'utf8' }).trim();
const problems = [];
for (const v of ['GIT_AUTHOR_IDENT', 'GIT_COMMITTER_IDENT']) {
  const m = ident(v).match(/^(.*) <(.*)> \d+ [+-]\d{4}$/);
  if (!m) problems.push(`${v}: no se pudo leer`);
  else if (m[1] !== EXPECTED_NAME || m[2] !== EXPECTED_EMAIL) problems.push(`${v}: «${m[1]} <${m[2]}>»`);
}

if (problems.length) {
  console.error('✖ Identidad de Git incorrecta para este repositorio:');
  for (const p of problems) console.error('  ' + p);
  console.error(`\nDebe ser: ${EXPECTED_NAME} <${EXPECTED_EMAIL}>`);
  console.error(`Corrígelo con:\n  git config user.name "${EXPECTED_NAME}"\n  git config user.email "${EXPECTED_EMAIL}"`);
  process.exit(1);
}
console.log(`✔ Autor de Git: ${EXPECTED_NAME} <${EXPECTED_EMAIL}>`);
