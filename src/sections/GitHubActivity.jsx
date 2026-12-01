import { useEffect, useState } from 'react'
import { ExternalLink, FolderGit2, Github, GitFork, Star } from 'lucide-react'
import Section, { Reveal } from '../components/Section'
import TechIcon from '../components/TechIcon'
import { featuredRepos, profile } from '../data/profile'

export default function GitHubActivity() {
  const u = profile.githubUser
  const [liveMap, setLiveMap] = useState({})
  const [totalRepos, setTotalRepos] = useState(null)

  useEffect(() => {
    if (!u) return
    fetch(`https://api.github.com/users/${u}/repos?per_page=100`)
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(list => {
        if (!Array.isArray(list)) return
        setTotalRepos(list.length)
        const map = {}
        for (const r of list) {
          map[r.name.toLowerCase()] = r
        }
        setLiveMap(map)
      })
      .catch(() => {})
  }, [u])

  return (
    <Section id="github" eyebrow="07 — Activity" title="Developer activity.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featuredRepos.map((item, i) => {
          const live = liveMap[item.repo.toLowerCase()]
          const desc = live?.description || item.desc
          const lang = live?.language || item.language
          const stars = live?.stargazers_count
          const forks = live?.forks_count

          return (
            <Reveal key={item.repo} delay={i * 0.05}>
              <a
                href={live?.html_url || item.url}
                target="_blank"
                rel="noreferrer"
                className="card group flex h-full flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-brand/25 bg-brand/10 text-brand">
                        <FolderGit2 size={16} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold transition group-hover:text-brand">
                          {item.title}
                        </p>
                        <p className="truncate font-mono text-[11px] text-mut">{item.repo}</p>
                      </div>
                    </div>
                    <ExternalLink
                      size={15}
                      className="mt-1 shrink-0 text-mut transition group-hover:text-brand"
                    />
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-mut">{desc}</p>
                </div>

                <div className="mt-4 flex items-center justify-between pt-2 font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-fg/5 px-2.5 py-1 text-mut">
                    <TechIcon name={lang} size={13} />
                    {lang}
                  </span>
                  {(stars > 0 || forks > 0) && (
                    <span className="flex items-center gap-3 text-mut">
                      {stars > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star size={12} /> {stars}
                        </span>
                      )}
                      {forks > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <GitFork size={12} /> {forks}
                        </span>
                      )}
                    </span>
                  )}
                </div>
              </a>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={0.1}>
        <div className="card mt-6 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-fg/15 bg-fg/5">
              <Github size={20} className="text-brand" />
            </div>
            <div>
              <p className="font-display font-bold">@{u}</p>
              <p className="text-sm text-mut">
                {totalRepos !== null
                  ? `${totalRepos} public repositories on GitHub · ${featuredRepos.length} highlighted above`
                  : `${featuredRepos.length} featured repositories · ML, Forecasting & Full-Stack Web`}
              </p>
            </div>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="btn border border-fg/20 hover:border-brand/50 hover:bg-fg/5"
          >
            <Github size={16} /> View GitHub Profile
          </a>
        </div>
      </Reveal>
    </Section>
  )
}
