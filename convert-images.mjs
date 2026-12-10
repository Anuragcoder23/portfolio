import sharp from 'sharp'
import { readdirSync, writeFileSync, existsSync } from 'node:fs'
const dir = 'public/projects'
for (const f of readdirSync(dir).filter((n) => n.endsWith('.png'))) {
  const out = `${dir}/${f.replace('.png', '.webp')}`
  await sharp(`${dir}/${f}`).resize(1200).webp({ quality: 80 }).toFile(out)
  console.log('converted', out)
}
if (!existsSync(`${dir}/ruma.webp`)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750"><rect width="1200" height="750" fill="#EAEDEF"/><rect x="40" y="40" width="1120" height="670" rx="24" fill="none" stroke="#9AA6B0" stroke-width="3" stroke-dasharray="14 12"/><text x="600" y="350" text-anchor="middle" font-family="Arial" font-weight="700" font-size="64" fill="#142D45">RUMA Medical</text><text x="600" y="420" text-anchor="middle" font-family="Arial" font-size="30" fill="#4F5B66">Website screenshot to be added</text></svg>`
  await sharp(Buffer.from(svg)).webp({ quality: 85 }).toFile(`${dir}/ruma.webp`)
  console.log('placeholder ruma.webp')
}
