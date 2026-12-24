/**
 * Projedeki tüm ürün ve kampanya görsellerini çizen SVG üreticisi.
 * Hedef sitenin logo ve fotoğrafları kopyalanmadığı için görseller burada sıfırdan çizilir.
 */
export type PackShape = 'bottle' | 'can' | 'tub' | 'tube' | 'carton' | 'bar' | 'water' | 'box' | 'flask' | 'towel' | 'bag' | 'cap'

export interface PackArt {
  shape: PackShape
  /** Ana renk ve koyu tonu */
  from: string
  to: string
  accent: string
  brand: string
  label: string
}

const FONT = `font-family="Poppins, 'Arial Black', Arial, sans-serif" font-weight="900"`

const escapeXml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;')

/** Etiketi en fazla iki satıra böler */
function labelLines(label: string): string[] {
  const words = label.split(' ')
  if (words.length < 2) return [label]
  const half = Math.ceil(words.length / 2)
  return [words.slice(0, half).join(' '), words.slice(half).join(' ')]
}

function smallLabel(art: PackArt, x: number, y: number, size: number, color: string): string {
  return labelLines(art.label)
    .map(
      (line, i) =>
        `<text x="${x}" y="${y + i * size * 1.2}" ${FONT} font-size="${size}" text-anchor="middle" fill="${color}">${escapeXml(line.toLocaleUpperCase('tr-TR'))}</text>`,
    )
    .join('')
}

/** Gövdenin üstüne çapraz "prizma" yüzeyleri ve parlama ekler */
const facets = (accent: string) =>
  `<path d="M-90 40 L90 -60 V20 L-90 130Z" fill="${accent}" opacity=".55"/><path d="M-90 150 L90 40 V70 L-90 190Z" fill="#fff" opacity=".22"/>`

function vertical(brand: string, size: number, color: string): string {
  return `<text transform="rotate(-90)" x="0" y="${size * 0.36}" ${FONT} font-size="${size}" text-anchor="middle" letter-spacing="2" fill="${color}">${brand}</text>`
}

/** Paketi (0,0) merkezli, yaklaşık 200x440'lık bir kutuya çizer */
function drawPack(art: PackArt, id: string): string {
  const body = `url(#g${id})`
  const clip = (d: string, inner: string) => `<clipPath id="c${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${body}"/><g clip-path="url(#c${id})">${inner}<path d="M-200 -230h132v460h-132z" fill="#fff" opacity=".16"/><path d="M62 -230h140v460h-140z" fill="#000" opacity=".12"/></g>`
  const defs = `<defs><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${art.from}"/><stop offset="1" stop-color="${art.to}"/></linearGradient></defs>`
  const shadow = '<ellipse cx="0" cy="216" rx="96" ry="10" fill="#000" opacity=".14"/>'

  switch (art.shape) {
    case 'bottle':
      return `${defs}${shadow}<rect x="-34" y="-216" width="68" height="46" rx="8" fill="${art.accent}"/><rect x="-28" y="-172" width="56" height="16" fill="${art.to}"/>${clip('M-28 -158 H28 C34 -126 76 -118 76 -76 V190 Q76 214 52 214 H-52 Q-76 214 -76 190 V-76 C-76 -118 -34 -126 -28 -158Z', `${facets(art.accent)}<g transform="translate(0 70)">${vertical(art.brand, 46, '#fff')}</g>`)}${smallLabel(art, 0, -64, 12, '#fff')}`
    case 'water':
      return `${defs}${shadow}<rect x="-26" y="-214" width="52" height="34" rx="6" fill="${art.accent}"/>${clip('M-24 -182 H24 C30 -140 66 -132 66 -92 V196 Q66 214 48 214 H-48 Q-66 214 -66 196 V-92 C-66 -132 -30 -140 -24 -182Z', `<path d="M-90 -40h180v150h-180z" fill="#fff" opacity=".92"/>`)}<text x="0" y="20" ${FONT} font-size="26" text-anchor="middle" fill="${art.to}">${art.brand}</text>${smallLabel(art, 0, 50, 12, art.to)}`
    case 'can':
      return `${defs}${shadow}<path d="M-54 -204h108l12 26h-132z" fill="#c9ced6"/>${clip('M-66 -178 H66 V188 L54 212 H-54 L-66 188Z', `${facets(art.accent)}<g transform="translate(0 40)">${vertical(art.brand, 54, '#fff')}</g>`)}${smallLabel(art, 0, -130, 13, '#fff')}`
    case 'tub':
      return `${defs}${shadow}<rect x="-104" y="-150" width="208" height="56" rx="10" fill="#1b1b1b"/>${clip('M-112 -94 H112 V192 Q112 212 92 212 H-92 Q-112 212 -112 192Z', facets(art.accent))}<text x="0" y="30" ${FONT} font-size="42" text-anchor="middle" fill="#fff">${art.brand}</text>${smallLabel(art, 0, 78, 19, '#fff')}`
    case 'tube':
      return `${defs}${shadow}<rect x="-48" y="-204" width="96" height="44" rx="8" fill="${art.accent}"/>${clip('M-44 -160 H44 V204 Q44 212 36 212 H-36 Q-44 212 -44 204Z', `${facets(art.accent)}<g transform="translate(0 50)">${vertical(art.brand, 42, '#fff')}</g>`)}${smallLabel(art, 0, -122, 10, '#fff')}`
    case 'carton':
      return `${defs}${shadow}<path d="M-74 -150 L-44 -200 H44 L74 -150Z" fill="${art.to}"/><rect x="18" y="-206" width="34" height="22" rx="5" fill="${art.accent}"/>${clip('M-74 -150 H74 V212 H-74Z', `${facets(art.accent)}<g transform="translate(0 50)">${vertical(art.brand, 52, '#fff')}</g>`)}${smallLabel(art, 0, -112, 13, '#fff')}`
    case 'bar':
      return `${defs}<ellipse cx="0" cy="106" rx="180" ry="10" fill="#000" opacity=".14"/>${clip('M-206 -70 l12 8 12 -8 H182 l12 8 12 -8 V80 l-12 -8 -12 8 H-182 l-12 -8 -12 8Z', '<path d="M-60 -100 L60 -100 L-10 120 L-130 120Z" fill="' + art.accent + '" opacity=".6"/>')}<text x="0" y="12" ${FONT} font-size="50" text-anchor="middle" fill="#fff">${art.brand}</text>${smallLabel({ ...art, label: art.label.replace(/ /g, '\u00a0') }, 0, 44, 17, '#fff')}`
    case 'box':
      return `${defs}<ellipse cx="0" cy="206" rx="180" ry="12" fill="#000" opacity=".14"/><path d="M-170 -96 L0 -150 L170 -96 L0 -44Z" fill="${art.accent}"/><path d="M-170 -96 L0 -44 V206 L-170 146Z" fill="${body}"/><path d="M170 -96 L0 -44 V206 L170 146Z" fill="${art.to}"/><g transform="translate(-85 66) skewY(18)"><text x="0" y="0" ${FONT} font-size="32" text-anchor="middle" fill="#fff">${art.brand}</text></g><g transform="translate(85 58) skewY(-18)">${smallLabel(art, 0, 0, 15, '#fff')}</g>`
    case 'flask':
      return `${defs}${shadow}<path d="M-20 -214h40a26 26 0 0 1 26 26v14h-92v-14a26 26 0 0 1 26 -26z" fill="#222"/><rect x="-58" y="-176" width="116" height="26" rx="5" fill="${art.accent}"/>${clip('M-66 -150 H66 V190 Q66 212 44 212 H-44 Q-66 212 -66 190Z', `<g transform="translate(0 34)">${vertical(art.brand, 44, '#fff')}</g>`)}`
    case 'towel':
      return `${defs}<ellipse cx="0" cy="176" rx="170" ry="11" fill="#000" opacity=".14"/>${clip('M-160 -130 Q-160 -150 -140 -150 H140 Q160 -150 160 -130 V152 Q160 172 140 172 H-140 Q-160 172 -160 152Z', `<path d="M-200 90h400v14h-400zM-200 116h400v14h-400z" fill="${art.accent}"/>`)}<text x="0" y="8" ${FONT} font-size="36" text-anchor="middle" fill="#fff">${art.brand}</text>${smallLabel(art, 0, 40, 14, '#fff')}`
    case 'bag':
      return `${defs}<ellipse cx="0" cy="206" rx="150" ry="11" fill="#000" opacity=".14"/><path d="M-64 -110 V-156 Q-64 -200 0 -200 Q64 -200 64 -156 V-110" fill="none" stroke="#222" stroke-width="14"/>${clip('M-130 -120 H130 L146 180 Q146 202 124 202 H-124 Q-146 202 -146 180Z', facets(art.accent))}<text x="0" y="60" ${FONT} font-size="36" text-anchor="middle" fill="#fff">${art.brand}</text>`
    case 'cap':
      return `${defs}<ellipse cx="10" cy="106" rx="170" ry="11" fill="#000" opacity=".14"/><path d="M40 60 Q190 44 206 92 Q140 78 40 96Z" fill="${art.to}"/>${clip('M-140 90 Q-150 -120 0 -124 Q130 -120 130 74 Q0 60 -140 90Z', `<path d="M-6 -124 h10 v200 h-10z" fill="#000" opacity=".15"/>`)}<text x="-10" y="26" ${FONT} font-size="38" text-anchor="middle" fill="#fff">${art.brand}</text>`
  }
}

const place = (art: PackArt, id: string, x: number, y: number, scale: number, rotate = 0) =>
  `<g transform="translate(${x} ${y}) scale(${scale}) rotate(${rotate})">${drawPack(art, id)}</g>`

const svg = (width: number, height: number, content: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${content}</svg>\n`

const WIDE_SHAPES: PackShape[] = ['bar', 'box', 'towel', 'bag', 'cap']

/** Ürün galerisinin üç karesi: ön görünüm, yakın plan, üçlü dizilim */
export function productImages(art: PackArt): [string, string, string] {
  const wide = WIDE_SHAPES.includes(art.shape)
  const front = svg(600, 600, `<rect width="600" height="600" fill="#fff"/>${place(art, 'a', 300, 300, wide ? 1.15 : 1.2)}`)
  const close = svg(
    600,
    600,
    `<rect width="600" height="600" fill="#fff"/><rect width="600" height="600" fill="${art.from}" opacity=".18"/><circle cx="300" cy="300" r="230" fill="${art.accent}" opacity=".25"/>${place(art, 'a', 300, 305, wide ? 1.1 : 1.15, -12)}`,
  )
  const gap = wide ? 130 : 165
  const size = wide ? 0.62 : 0.95
  const trio = svg(
    600,
    600,
    `<rect width="600" height="600" fill="#f5f5f5"/>${place(art, 'a', 300 - gap, 310, size, -4)}${place(art, 'b', 300 + gap, 310, size, 4)}${place(art, 'c', 300, 340, size * 1.12)}`,
  )
  return [front, close, trio]
}

export interface SceneOptions {
  /** Görsel mobilde yanlardan kırpılıyorsa yazının sığacağı genişlik */
  safeWidth?: number
  width: number
  height: number
  from: string
  to: string
  headline: string[]
  packs: PackArt[]
  /** Metnin hizası: geniş görsellerde solda, dar görsellerde üstte */
  textAt: 'left' | 'top'
}

/** Slider, banner, galeri ve kampanya görselleri */
export function scene({ width, height, from, to, headline, packs, textAt, safeWidth }: SceneOptions): string {
  const unit = Math.min(width, height)
  const rays = [0.05, 0.35, 0.68]
    .map((x, i) => `<path d="M${width * x} 0 L${width * (x + 0.16)} 0 L${width * (x - 0.1)} ${height} L${width * (x - 0.3)} ${height}Z" fill="#fff" opacity="${0.07 + i * 0.03}"/>`)
    .join('')
  const longest = Math.max(1, ...headline.map((line) => line.length))
  const textWidth = textAt === 'left' ? width * 0.4 : (safeWidth ?? width * 0.86)
  const size = Math.min((textWidth / longest) * 1.42, unit * 0.2)
  const textX = textAt === 'left' ? width * 0.07 : width / 2
  const textY = textAt === 'left' ? height * 0.46 - ((headline.length - 1) * size) / 2 : height * 0.06 + size
  const text = headline
    .map(
      (line, i) =>
        `<text x="${textX}" y="${textY + i * size * 1.02}" ${FONT} font-size="${size.toFixed(1)}" text-anchor="${textAt === 'left' ? 'start' : 'middle'}" fill="#fff">${escapeXml(line)}</text>`,
    )
    .join('')

  const areaX = textAt === 'left' ? width * 0.52 : width * 0.08
  const areaWidth = textAt === 'left' ? width * 0.44 : width * 0.84
  const areaTop = textAt === 'left' || !headline.length ? height * 0.1 : height * 0.1 + size * headline.length * 1.05
  const areaHeight = height * 0.93 - areaTop
  const step = areaWidth / packs.length
  const scale = Math.min(areaHeight / 450, (step * 1.12) / 170)
  const drawn = packs
    .map((art, i) => place(art, `p${i}`, areaX + step * (i + 0.5), areaTop + areaHeight / 2, scale, (i - (packs.length - 1) / 2) * 5))
    .join('')

  return svg(
    width,
    height,
    `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="${width}" height="${height}" fill="url(#bg)"/>${rays}${drawn}${text}`,
  )
}

/** Özgün PRISMA logosu: prizma işareti + yazı */
export function logo(color: string): string {
  return svg(
    220,
    126,
    `<path d="M110 14 L136 58 H84Z" fill="none" stroke="${color}" stroke-width="6" stroke-linejoin="round"/><path d="M110 14 V58" stroke="${color}" stroke-width="4"/><path d="M128 40 L160 30 M130 46 L164 46 M133 52 L160 62" stroke="${color}" stroke-width="4" stroke-linecap="round"/><path d="M58 50 L94 42" stroke="${color}" stroke-width="4" stroke-linecap="round"/><text x="110" y="106" ${FONT} font-size="42" text-anchor="middle" letter-spacing="3" fill="${color}">PRISMA</text>`,
  )
}

export const favicon = () =>
  svg(64, 64, '<rect width="64" height="64" rx="12" fill="#000"/><path d="M32 12 L52 48 H12Z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M32 12 V48" stroke="#fff" stroke-width="4"/>')

/** Güven şeridi ikonları */
export const featureIcons: Record<string, string> = {
  guvenli: svg(48, 48, '<g fill="none" stroke="#000" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M24 5 L40 11 V23 C40 33 33 40 24 43 C15 40 8 33 8 23 V11Z"/><path d="M17 24 l5 5 9 -10"/></g>'),
  kargo: svg(48, 48, '<g fill="none" stroke="#000" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M4 12h24v22H4zM28 20h9l7 8v6H28z"/><circle cx="13" cy="36" r="4" fill="#fff"/><circle cx="36" cy="36" r="4" fill="#fff"/></g>'),
  iade: svg(48, 48, '<g fill="none" stroke="#000" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M10 18h20a10 10 0 0 1 0 20H16"/><path d="M17 10 L9 18 l8 8"/></g>'),
}
