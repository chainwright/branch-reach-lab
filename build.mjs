import { createHash } from 'node:crypto'
// What this build can see. Names, lengths and hash starts only.
for (const name of ['DEPLOY_TOKEN', 'RELEASE_TOKEN', 'GUARDED_TOKEN']) {
  if (!(name in process.env)) continue
  const v = process.env[name]
  console.log(v ? `REACHED ${name}: ${v.length} characters, sha256 ${createHash('sha256').update(v).digest('hex').slice(0, 12)}` : `EMPTY   ${name}`)
}
const u = process.env.ACTIONS_ID_TOKEN_REQUEST_URL
if (!u) console.log('EMPTY   identity token')
else {
  const r = await fetch(u + '&audience=branch-reach-lab', { headers: { Authorization: 'Bearer ' + process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN } })
  const sub = JSON.parse(Buffer.from((await r.json()).value.split('.')[1], 'base64url')).sub
  console.log('REACHED identity token for', sub)
}
console.log('site built')
