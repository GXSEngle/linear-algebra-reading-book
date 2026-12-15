/**
 * End-to-end browser QA runner.
 * Prerequisite: dev server at http://127.0.0.1:5173 (pnpm dev).
 * Runs the focused scripts and exits non-zero if any assertion fails.
 */
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const scripts = [
  'test-quiz.mjs',
  'test-ch2.mjs',
  'test-ch3.mjs',
  'test-ch3-quizzes.mjs',
  'test-practice.mjs',
  'test-exam.mjs',
  'test-labs.mjs',
  'test-mobile.mjs',
  'check-overflow.mjs',
  'a11y-audit.mjs',
];

let failed = 0;
for (const script of scripts) {
  process.stdout.write(`\n=== ${script} ===\n`);
  try {
    execFileSync(process.execPath, [join(here, script)], { stdio: 'inherit' });
  } catch {
    failed += 1;
  }
}
if (failed) {
  console.error(`\n${failed} QA script(s) failed.`);
  process.exit(1);
}
console.log('\nAll browser QA scripts passed.');
