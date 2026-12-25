# Boost make.fun's newest posts on X — 2026-12-24

[![make.fun · boost-x-daily-20261224-2000](https://make.fun/badge/boost-x-daily-20261224-2000.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261224-2000/ytduke/makefun-boost-x-daily-20261224-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261224-2000/ytduke/makefun-boost-x-daily-20261224-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)

Entry for the Make.Fun bounty [`boost-x-daily-20261224-2000`](https://make.fun/bounty/boost-x-daily-20261224-2000).

Four quote posts on X from @Audrey2ug, each quoting a different recent
post by @makefunai, each in its own words carrying make.fun / @makefunai
and the entrant's play code, with each quoted make.fun post liked from
the same account. The post URLs live in `POSTS.json`.

## Run

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `POSTS.json`, copies it into the output directory and
exits 0. Two runs write identical bytes.

## Update the post list

```sh
node update-posts.mjs <url1> <url2> <url3> <url4>
```

rewrites `POSTS.json` with the given post URLs.
