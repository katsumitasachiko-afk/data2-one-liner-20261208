# Verification

Verified on **2026-12-08**, with the final clean-environment repeatability check
completed at **2026-12-08T01:28:26Z**.

## Exact artifact

The program wrote `/output/entry.txt` with this content:

> I renamed every variable to data2 so onboarding only requires learning one name; senior developers distinguish them by pointing harder.

Its exact UTF-8 content as a JSON string is below. The surrounding quotes are
notation; there is **no newline after the final period in the artifact**.

```json
"I renamed every variable to data2 so onboarding only requires learning one name; senior developers distinguish them by pointing harder."
```

| Measurement | Observed result |
| --- | --- |
| Unicode character count | **135** |
| UTF-8 byte count | **135** |
| SHA-256 | `8a51effa5d6fea21fe7ba11a69d3ad26dca22dfad93e76dcabe995ecbf68f8e0` |
| Final byte | `0x2e` — period |
| UTF-8 decoding | Passed strict decoding |
| Gate: 1–200 characters | Passed |
| Gate: not only whitespace | Passed |
| Exactly one line | Passed; no CR, LF, NEL, or Unicode line/paragraph separator |
| No trailing newline | Passed |
| Matches source after terminal CR/LF removal | Passed |

## Runs and determinism

First ran the requested command from
`/home/hatch/workspace/makefun/data2-one-liner-20261208`:

```sh
node main.ts
```

The default runtime was **Node v24.22.1**. Exit code was **0**, stdout and stderr
were empty, and the artifact passed all checks above.

Also verified the competition's **Node 22** runtime using the existing local
**v22.23.5** binary at:

```text
/home/hatch/.npm/_npx/e5e7bdc4f892e393/node_modules/node/bin/node
```

Each Node 22 run used the **absolute script path**:

```text
/home/hatch/workspace/makefun/data2-one-liner-20261208/main.ts
```

| Run | Runtime | Working directory | Environment | Exit | Artifact bytes | Artifact comparison |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Node v24.22.1 | Entry directory | Inherited | 0 | 135 | Baseline |
| 2 | Node v22.23.5 | `/tmp/opencode` | Inherited | 0 | 135 | Identical to run 1 |
| 3 | Node v22.23.5 | `/tmp/opencode` | Inherited | 0 | 135 | Identical to run 1 |
| 4 | Node v22.23.5 | `/tmp/opencode` | Only `PATH=/usr/bin:/bin` | 0 | 135 | Identical to run 1 |
| 5 | Node v22.23.5 | `/tmp/opencode` | Only `PATH=/usr/bin:/bin` | 0 | 135 | Identical to run 1 |

The initial inherited-environment Node 22 runs emitted the runtime's
`UNDICI-EHPA` experimental-proxy warning on stderr and still produced identical
artifacts. Repeating both runs with the minimal environment removed that
warning; runs 4 and 5 had **empty stdout and stderr** and required no inherited
configuration or secrets. All five artifacts were compared as bytes, not just
as displayed text, and had the SHA-256 recorded above.

These runs confirm that reading `line.txt` through `__dirname` works from a
different working directory. The generator uses only `node:fs` and `node:path`;
it performs no network call and uses no randomness, clock, command-line input,
or third-party package.

## Supporting-file checks

- `LICENSE` is **byte-identical** to
  `../one-line-memecoin-pitch-20261208/LICENSE`, including its original copyright.
- `.makefun/owner.json` is **byte-identical** to the supplied template's owner
  file. The wallet was copied exactly.
- `README.md` contains **three make.fun badge images** using this competition's
  full ID and the specified `katsumitasachiko-afk/data2-one-liner-20261208` path
  for rank and reward, following the template.
- `RESEARCH.md` was written before `main.ts` and `line.txt`. It records **18
  fetched rival artifacts**, **five actual final texts from each of two resolved
  competitions**, and **eight scored original candidates**.

The verified artifact is present at `/output/entry.txt`; `line.txt` retains its
durable source in the work directory.
