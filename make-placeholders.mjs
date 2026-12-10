// Generates tidy stand-in visuals (RUMA site mockup, dashboard mockup, social card). Replace with real screenshots any time.
import sharp from 'sharp'
const F = 'font-family="Inter, Segoe UI, Arial, sans-serif"'

const ruma = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4E9E1"/><stop offset="1" stop-color="#E7C9BA"/></linearGradient>
<linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A58F"/><stop offset="1" stop-color="#B9745B"/></linearGradient></defs>
<rect width="1200" height="750" fill="#FBF6F2"/>
<rect width="1200" height="64" fill="#fff"/><text x="48" y="40" ${F} font-weight="800" font-size="22" fill="#3A2A25" letter-spacing="2">RUMA MEDICAL</text>
<g ${F} font-size="14" fill="#6B5A54"><text x="640" y="38">Treatments</text><text x="740" y="38">Shop</text><text x="800" y="38">About</text><text x="870" y="38">Contact</text></g>
<rect x="1010" y="18" width="142" height="30" rx="15" fill="#3A2A25"/><text x="1081" y="38" text-anchor="middle" ${F} font-size="13" fill="#fff" font-weight="600">Book a consult</text>
<rect x="0" y="64" width="1200" height="430" fill="url(#g)"/>
<text x="72" y="190" ${F} font-size="14" fill="#9A5E48" letter-spacing="3" font-weight="700">MEDICAL AESTHETICS &amp; WELLNESS</text>
<text x="72" y="262" ${F} font-size="60" font-weight="800" fill="#3A2A25">Skin, restored.</text>
<text x="72" y="332" ${F} font-size="60" font-weight="800" fill="#3A2A25">Confidence, renewed.</text>
<text x="72" y="382" ${F} font-size="19" fill="#6B5A54">Physician-led treatments and curated skincare.</text>
<rect x="72" y="412" width="170" height="48" rx="24" fill="#3A2A25"/><text x="157" y="442" text-anchor="middle" ${F} font-size="16" fill="#fff" font-weight="600">Explore treatments</text>
<circle cx="900" cy="300" r="190" fill="#fff" opacity=".45"/><circle cx="900" cy="300" r="130" fill="url(#b)" opacity=".85"/>
<rect x="840" y="210" width="120" height="180" rx="22" fill="#fff" opacity=".9"/><rect x="866" y="190" width="68" height="30" rx="8" fill="#3A2A25"/>
<g>${[0,1,2,3].map(i=>`<rect x="${48+i*280}" y="530" width="256" height="170" rx="16" fill="#fff"/><rect x="${64+i*280}" y="546" width="224" height="88" rx="10" fill="${['#EBD3C7','#E2C0AF','#F0DED4','#D9B5A2'][i]}"/><rect x="${64+i*280}" y="650" width="130" height="12" rx="6" fill="#3A2A25" opacity=".8"/><rect x="${64+i*280}" y="674" width="90" height="10" rx="5" fill="#9A8780"/>`).join('')}</g>
</svg>`

const bars = [60,95,72,120,88,140,110,150]
const dash = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
<rect width="1200" height="750" fill="#F3F5F7"/>
<rect width="220" height="750" fill="#142D45"/><text x="32" y="56" ${F} font-weight="800" font-size="20" fill="#fff">Manager View</text>
${['Overview','Projects','Teams','Reports','Alerts'].map((t,i)=>`<rect x="16" y="${100+i*56}" width="188" height="40" rx="10" fill="${i==0?'#D66A4B':'none'}" opacity="${i==0?1:.9}"/><text x="40" y="${126+i*56}" ${F} font-size="16" fill="#fff" opacity="${i==0?1:.7}">${t}</text>`).join('')}
<text x="260" y="62" ${F} font-weight="800" font-size="28" fill="#142D45">Delivery overview</text>
${['On track','In review','Needs attention','Released'].map((t,i)=>`<rect x="${260+i*232}" y="96" width="212" height="110" rx="16" fill="#fff"/><text x="${280+i*232}" y="132" ${F} font-size="14" fill="#6B7783">${t}</text><rect x="${280+i*232}" y="150" width="${[110,80,60,130][i]}" height="26" rx="8" fill="${['#2E7D6B','#E0A63B','#D66A4B','#142D45'][i]}" opacity=".85"/>`).join('')}
<rect x="260" y="232" width="680" height="300" rx="16" fill="#fff"/><text x="284" y="268" ${F} font-weight="700" font-size="17" fill="#142D45">Weekly workload</text>
${bars.map((h,i)=>`<rect x="${300+i*76}" y="${500-h*1.4}" width="44" height="${h*1.4}" rx="8" fill="${i%2?'#D66A4B':'#1E466E'}" opacity=".9"/>`).join('')}
<rect x="964" y="232" width="236" height="300" rx="16" fill="#fff" transform="translate(-24 0)"/><circle cx="1058" cy="382" r="70" fill="none" stroke="#E5E9EC" stroke-width="26"/><circle cx="1058" cy="382" r="70" fill="none" stroke="#D66A4B" stroke-width="26" stroke-dasharray="290 440" transform="rotate(-90 1058 382)"/>
<rect x="260" y="560" width="916" height="150" rx="16" fill="#fff"/>${[0,1,2].map(i=>`<rect x="284" y="${584+i*40}" width="${[420,340,260][i]}" height="12" rx="6" fill="#DDE3E8"/><rect x="${860}" y="${580+i*40}" width="${[90,70,110][i]}" height="20" rx="10" fill="${['#2E7D6B','#E0A63B','#D66A4B'][i]}" opacity=".8"/>`).join('')}
</svg>`

await sharp(Buffer.from(ruma)).webp({ quality: 88 }).toFile('public/projects/ruma.webp')
await sharp(Buffer.from(dash)).webp({ quality: 88 }).toFile('public/dashboard.webp')

const portrait = await sharp('public/portrait.webp').resize(480, 480, { position: 'top' }).png().toBuffer()
const mask = Buffer.from('<svg width="480" height="480"><rect width="480" height="480" rx="40"/></svg>')
const round = await sharp(portrait).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#142D45"/><circle cx="1000" cy="560" r="320" fill="#D66A4B" opacity=".22"/>
<text x="80" y="200" ${F} font-size="26" fill="#D66A4B" font-weight="700" letter-spacing="4">PORTFOLIO</text>
<text x="80" y="300" ${F} font-size="84" fill="#fff" font-weight="800">Anurag Kumar</text>
<text x="80" y="370" ${F} font-size="34" fill="#fff" opacity=".85">PMO · Technical Project Management</text>
<text x="80" y="420" ${F} font-size="34" fill="#fff" opacity=".85">AI &amp; Automation</text></svg>`
await sharp(Buffer.from(og)).composite([{ input: round, left: 680, top: 75 }]).jpeg({ quality: 88 }).toFile('public/og.jpg')
console.log('done')

// Reporting visual (monthly performance report mockup)
const line = 'M80 520 C170 500 210 430 300 440 S430 340 520 330 S650 250 740 220 S860 150 1000 130'
const rep = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
<rect width="1200" height="900" fill="#EEF1F4"/>
<rect x="40" y="40" width="1120" height="820" rx="28" fill="#fff"/>
<text x="80" y="104" ${F} font-weight="800" font-size="32" fill="#142D45">Monthly performance report</text>
<text x="80" y="140" ${F} font-size="17" fill="#6B7783">Progress, risks and delivery at a glance</text>
<rect x="940" y="72" width="180" height="44" rx="22" fill="#142D45"/><text x="1030" y="100" text-anchor="middle" ${F} font-size="16" font-weight="600" fill="#fff">Export PDF</text>
${['On-time delivery','Open risks','Escalations','Milestones'].map((t,i)=>`<rect x="${80+i*268}" y="176" width="248" height="110" rx="18" fill="#F3F5F7"/><text x="${100+i*268}" y="212" ${F} font-size="15" fill="#6B7783">${t}</text><rect x="${100+i*268}" y="232" width="${[150,90,60,170][i]}" height="22" rx="8" fill="${['#2E7D6B','#E0A63B','#D66A4B','#1E466E'][i]}"/>`).join('')}
<rect x="80" y="320" width="700" height="330" rx="18" fill="#F8F9FA"/>
${[0,1,2,3].map(i=>`<line x1="100" x2="760" y1="${380+i*68}" y2="${380+i*68}" stroke="#E1E6EA"/>`).join('')}
<path d="${line.replace(/(\d+) (\d+)/g,(m,a,b)=>`${Math.round(a*.62+60)} ${Math.round(b*.55+300)}`)}" fill="none" stroke="#D66A4B" stroke-width="5" stroke-linecap="round"/>
${[0,1,2,3,4,5,6].map(i=>`<rect x="${110+i*92}" y="${610-[60,95,80,130,110,160,140][i]}" width="46" height="${[60,95,80,130,110,160,140][i]}" rx="8" fill="#1E466E" opacity=".25"/>`).join('')}
<rect x="810" y="320" width="310" height="330" rx="18" fill="#F8F9FA"/><circle cx="965" cy="470" r="78" fill="none" stroke="#E1E6EA" stroke-width="28"/><circle cx="965" cy="470" r="78" fill="none" stroke="#2E7D6B" stroke-width="28" stroke-dasharray="330 490" transform="rotate(-90 965 470)"/>
<rect x="860" y="580" width="210" height="12" rx="6" fill="#DDE3E8"/><rect x="890" y="606" width="150" height="10" rx="5" fill="#E8ECEF"/>
${[0,1,2].map(i=>`<rect x="80" y="${684+i*50}" width="1040" height="38" rx="10" fill="${i%2?'#fff':'#F3F5F7'}"/><rect x="100" y="${698+i*50}" width="${[260,200,300][i]}" height="10" rx="5" fill="#C9D0D5"/><rect x="980" y="${694+i*50}" width="110" height="18" rx="9" fill="${['#2E7D6B','#E0A63B','#D66A4B'][i]}" opacity=".85"/>`).join('')}
</svg>`
await sharp(Buffer.from(rep)).webp({ quality: 88 }).toFile('public/reporting.webp')
