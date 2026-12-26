/* Finds the pictures in /images and serves small WebP copies of them. */
type Files = Record<string, string>
const big = import.meta.glob<string>('/images/**/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}', { eager: true, import: 'default', query: '?w=1800&format=webp&quality=78' }) as Files
const small = import.meta.glob<string>('/images/**/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}', { eager: true, import: 'default', query: '?w=800&format=webp&quality=76' }) as Files
const drawn = import.meta.glob<string>('/images/**/*.{svg,SVG}', { eager: true, import: 'default', query: '?url' }) as Files

export interface Picture { src: string; small: string }
const name = (path: string) => path.replace('/images/', '').replace(/\.\w+$/, '').toLowerCase()
const pictures = new Map<string, Picture>([
  ...Object.entries(big).map(([p, src]) => [name(p), { src, small: small[p] ?? src }] as const),
  ...Object.entries(drawn).map(([p, src]) => [name(p), { src, small: src }] as const),
])

/** picture('gallery/img1') finds images/gallery/img1.jpg, .png, .webp or .svg */
export const picture = (path: string) => pictures.get(path.toLowerCase())

/** Everything in images/gallery, apart from logo files. */
export const gallery = [...pictures]
  .filter(([n]) => n.startsWith('gallery/') && !n.includes('logo'))
  .map(([n, p]) => ({ ...p, id: n.replace('gallery/', '') }))
  .sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }))
