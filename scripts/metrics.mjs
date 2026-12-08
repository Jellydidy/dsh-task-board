import { execFileSync } from 'node:child_process';

const PKG = '@jellywong/dsh-task-board';
const REPO = 'Jellydidy/dsh-task-board';

async function fetchJson(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) return { error: `HTTP ${res.status}` };
    return await res.json();
  } catch (err) {
    return { error: err.message };
  }
}

function ghJson(args) {
  try {
    const out = execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return JSON.parse(out);
  } catch (err) {
    return { error: (err.stderr || err.message || '').trim() };
  }
}

const [npmWeek, npmDay] = await Promise.all([
  fetchJson(`https://api.npmjs.org/downloads/point/last-week/${encodeURIComponent(PKG)}`),
  fetchJson(`https://api.npmjs.org/downloads/point/last-day/${encodeURIComponent(PKG)}`),
]);

const repoInfo = ghJson(['api', `repos/${REPO}`]);
const views = ghJson(['api', `repos/${REPO}/traffic/views`]);
const clones = ghJson(['api', `repos/${REPO}/traffic/clones`]);
const issues = ghJson(['issue', 'list', '--repo', REPO, '--state', 'open', '--json', 'number,title,createdAt,url']);
const dshDisc = ghJson([
  'api', 'graphql', '-f',
  'query={ repository(owner: "deepseek-ai", name: "deepseek-harness") { discussion(number: 15149) { upvoteCount comments { totalCount } } } }',
]);
const awesomePrs = ghJson([
  'pr', 'list', '--repo', 'awesome-dsh-plugin/awesome-dsh-plugin',
  '--head', 'Jellydidy:add-dsh-task-board', '--state', 'all', '--json', 'number,state,url,title',
]);

const report = {
  checkedAt: new Date().toISOString(),
  npm: {
    package: PKG,
    lastWeekDownloads: npmWeek.downloads ?? npmWeek.error,
    lastDayDownloads: npmDay.downloads ?? npmDay.error,
  },
  github: {
    stars: repoInfo.stargazers_count ?? repoInfo.error,
    forks: repoInfo.forks_count ?? repoInfo.error,
    views14d: views.count ?? views.error,
    uniqueVisitors14d: views.uniques ?? views.error,
    clones14d: clones.count ?? clones.error,
    uniqueCloners14d: clones.uniques ?? clones.error,
    openIssues: Array.isArray(issues) ? issues : issues.error,
  },
  community: {
    dshDiscussion15149: dshDisc.data?.repository?.discussion ?? dshDisc.error,
    awesomeDshPluginPRs: Array.isArray(awesomePrs) ? awesomePrs : awesomePrs.error,
  },
};

console.log(JSON.stringify(report, null, 2));
