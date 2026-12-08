import { CONFIG } from '../data/content';
import { OSS_REPOS } from '../data/opensource';
import {
  contributionsToWeeks,
  useGitHubContributions,
} from '../hooks/useGitHubContributions';
import { SectionHead } from './SectionHead';

function monthLabels(weeks) {
  const labels = [];
  let last = '';
  weeks.forEach((week) => {
    const raw = week.find((d) => d?.date)?.date;
    if (!raw) {
      labels.push('');
      return;
    }
    const m = new Date(`${raw}T00:00:00`).toLocaleString('en-US', {
      month: 'short',
    });
    if (m !== last) {
      labels.push(m);
      last = m;
    } else {
      labels.push('');
    }
  });
  return labels;
}

function mergedPrCount(org) {
  return org.prs.filter((item) => item.kind !== 'issue').length;
}

function yearLabel(weeks) {
  const first = weeks[0]?.find((d) => d?.date)?.date;
  const lastWeek = weeks[weeks.length - 1] || [];
  const last = [...lastWeek].reverse().find((d) => d?.date)?.date;
  if (!first || !last) return '';
  const a = new Date(`${first}T00:00:00`).getFullYear();
  const b = new Date(`${last}T00:00:00`).getFullYear();
  return a === b ? String(a) : `${String(a).slice(2)}-${String(b).slice(2)}`;
}

export function OpenSourceSection() {
  const username = CONFIG.githubUsername;
  const { data, error } = useGitHubContributions(username);
  const weeks = contributionsToWeeks(data?.contributions);
  const months = monthLabels(weeks);
  const years = yearLabel(weeks);
  const total =
    data?.total?.lastYear ??
    data?.contributions?.reduce((sum, d) => sum + d.count, 0) ??
    0;

  return (
    <section id="opensource" className="sec band" aria-labelledby="h-oss">
      <SectionHead
        id="h-oss"
        title="Open Source"
        to="/opensource"
        label="View contributions"
      />

      <div className="oss-graph rv">
        {error ? (
          <p className="oss-fallback muted">Could not load the graph.</p>
        ) : weeks.length ? (
          <>
            <div
              className="contrib-graph-wrap"
              role="img"
              aria-label={`${total.toLocaleString()} GitHub contributions in the last year for ${username}`}
            >
              <div className="contrib-months" aria-hidden="true">
                {months.map((label, i) => (
                  <span key={`${label}-${i}`}>{label}</span>
                ))}
              </div>
              <div className="contrib-graph">
                {weeks.map((week, weekIndex) => (
                  <div className="contrib-week" key={weekIndex}>
                    {week.map((day) => (
                      <span
                        key={day.date}
                        className={`contrib-day level-${day.level}`}
                        title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="contrib-foot">
              <p className="contrib-total">
                {total.toLocaleString()} contributions in {years || 'the last year'}
              </p>
              <div className="contrib-orgs">
                {OSS_REPOS.map((org) => {
                  const merged = mergedPrCount(org);
                  const owner = org.repo.split('/')[0];
                  return (
                    <a
                      key={org.repo}
                      className="contrib-org"
                      href={org.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${org.name}, @${owner}, ${merged} merged pull request${merged === 1 ? '' : 's'}`}
                    >
                      <img
                        className={org.logoCrop ? 'is-crop' : undefined}
                        src={org.logo}
                        alt=""
                      />
                      <span className="contrib-org-tip">
                        @{owner} · {merged} merged PR
                        {merged === 1 ? '' : 's'}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <p className="oss-fallback muted" aria-busy="true">
            Loading contribution graph…
          </p>
        )}
      </div>
    </section>
  );
}
