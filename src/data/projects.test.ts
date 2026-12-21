import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  computeProjectStats,
  filterAndSortProjects,
  formatAedAmount,
  getProjectYears,
  parseScopeFilterParam,
  parseSortParam,
  parseStatusFilterParam,
  parseYearFilterParam,
} from './projects';

test('computeProjectStats derives exact totals from PROJECTS', () => {
  const stats = computeProjectStats(PROJECTS);
  assert.equal(stats.totalCount, 8);
  assert.equal(stats.completedCount, 5);
  assert.equal(stats.inProgressCount, 3);
  assert.equal(stats.totalValueAed, 14_550_000);
  assert.equal(stats.totalValueMillionsFormatted, 'AED 14.55M');
});

test('filterAndSortProjects filters by status, year, and scope accurately', () => {
  const completed = filterAndSortProjects(PROJECTS, { status: 'completed' });
  assert.equal(completed.length, 5);
  assert.ok(completed.every((p) => p.status === 'completed'));

  const inProgress = filterAndSortProjects(PROJECTS, { status: 'in-progress' });
  assert.equal(inProgress.length, 3);
  assert.ok(inProgress.every((p) => p.status === 'in-progress'));

  const y2024 = filterAndSortProjects(PROJECTS, { year: 2024 });
  assert.equal(y2024.length, 3);
  assert.ok(y2024.every((p) => p.year === 2024));

  assert.deepEqual(getProjectYears(PROJECTS), [2025, 2024, 2023]);

  const majlisOnly = filterAndSortProjects(PROJECTS, { scope: 'majlis' });
  assert.equal(majlisOnly.length, 1);
  assert.equal(majlisOnly[0].id, 'villa-ground-first-majlis-fence');

  const redesignOnly = filterAndSortProjects(PROJECTS, { scope: 'redesign' });
  assert.equal(redesignOnly.length, 1);
  assert.equal(redesignOnly[0].year, 2024);
});

test('filterAndSortProjects supports bilingual keyword search', () => {
  const arMatches = filterAndSortProjects(PROJECTS, { query: 'حارس' });
  assert.equal(arMatches.length, 1);
  assert.equal(arMatches[0].amountAed, 2_300_000);

  const enMatches = filterAndSortProjects(PROJECTS, { query: 'Landscaping' });
  assert.equal(enMatches.length, 1);
  assert.equal(enMatches[0].id, 'redesign-interior-ground-first-annex-landscaping');
});

test('filterAndSortProjects sorts by value and year', () => {
  const byValueDesc = filterAndSortProjects(PROJECTS, { sort: 'value-desc' });
  assert.equal(byValueDesc[0].amountAed, 2_300_000);
  assert.equal(byValueDesc[byValueDesc.length - 1].amountAed, 1_250_000);

  const byValueAsc = filterAndSortProjects(PROJECTS, { sort: 'value-asc' });
  assert.equal(byValueAsc[0].amountAed, 1_250_000);
  assert.equal(byValueAsc[byValueAsc.length - 1].amountAed, 2_300_000);

  const byYearDesc = filterAndSortProjects(PROJECTS, { sort: 'year-desc' });
  assert.equal(byYearDesc[byYearDesc.length - 1].year, 2023);
});

test('formatAedAmount formats numbers with commas cleanly', () => {
  assert.equal(formatAedAmount(2_300_000), '2,300,000');
  assert.equal(formatAedAmount(1_250_000), '1,250,000');
});

test('URL parameter parsers sanitize invalid inputs to safe defaults', () => {
  assert.equal(parseStatusFilterParam('completed'), 'completed');
  assert.equal(parseStatusFilterParam('invalid'), 'all');
  assert.equal(parseYearFilterParam('2024'), 2024);
  assert.equal(parseYearFilterParam('1990'), 'all');
  assert.equal(parseYearFilterParam('abc'), 'all');
  assert.equal(parseScopeFilterParam('guard-room'), 'guard-room');
  assert.equal(parseScopeFilterParam('unknown-scope'), 'all');
  assert.equal(parseSortParam('value-desc'), 'value-desc');
  assert.equal(parseSortParam('bad'), 'featured');
});
