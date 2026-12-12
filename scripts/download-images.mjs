// Baixa as fotos das salas do site atual para public/imgs.
// Uso: npm run images  →  depois npm run images:optimize (gera as versões de web em public/imgs/salas)
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const BASE = 'https://meridionalcenter.com.br/imgs'
const files = [
  'Salao turquesa.png',
  'Salao rubi.png',
  'esmeralda1.jpeg',
  'salasafira.jpg',
  'esmeralda2.jpeg',
  'salatopazio.jpg',
  'Salao diamante.png',
  'salabrilhante.jpeg',
  'logo.png',
]

const out = join(process.cwd(), 'public', 'imgs')
await mkdir(out, { recursive: true })

for (const name of files) {
  const res = await fetch(`${BASE}/${encodeURIComponent(name)}`)
  if (!res.ok) {
    console.warn(`✗ ${name} (${res.status})`)
    continue
  }
  await writeFile(join(out, name), Buffer.from(await res.arrayBuffer()))
  console.log(`✓ ${name}`)
}
