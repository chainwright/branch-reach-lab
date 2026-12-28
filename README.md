# branch-reach-lab

A worker may only push branches here. This repository records what it reaches anyway. Every secret is made up, and the proof prints a secret's name, its length and the start of its hash, never the value. The command that reads this from workflow files is [branch-reach](https://github.com/chainwright/branch-reach).

Run on 28 December 2026. GitHub deletes logs after 90 days, so here is what they said.

| Branch | What the worker changed | Run | Output of the preview job |
|---|---|---|---|
| `agent/job-142` | `build.mjs` | [push](https://github.com/chainwright/branch-reach-lab/actions/runs/52272099058) | `REACHED DEPLOY_TOKEN: 24 characters, sha256 ac8c99263332`, `REACHED identity token` |
| `agent/job-142` | the same commit a1914e0 | [pull request #1](https://github.com/chainwright/branch-reach-lab/actions/runs/52272110371) | the same two lines |
| a fork's `agent/job-142` | the same commit a1914e0 | [pull request #2](https://github.com/chainwright/branch-reach-lab/actions/runs/52272133630), after a click to approve it | `EMPTY DEPLOY_TOKEN`, `EMPTY identity token` |
| `agent/job-143` | `build.mjs` and one line in the workflow | [push](https://github.com/chainwright/branch-reach-lab/actions/runs/52272103968) | also `REACHED RELEASE_TOKEN: 24 characters, sha256 0e4368782c54` |
| `agent/job-144` | the build step has no secret, the next step has | [push](https://github.com/chainwright/branch-reach-lab/actions/runs/52272458342) | `build step sees DEPLOY_TOKEN: false`, then `REACHED from the next step: DEPLOY_TOKEN` |

The `guarded` job sits behind an environment that allows only `main`. It was refused in all of these runs.

The worker held a deploy key with write access. The key has been deleted.
