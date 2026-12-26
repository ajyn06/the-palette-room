import { motion } from 'motion/react'
import type { Look } from '../shop'

export const bare: Look = { brow: 0, shadow: '', lip: '', blush: '', liner: false, glow: false }
export const skins = [
  { name: 'Porcelain', face: '#f8dcc4', shade: '#e3b99a', lip: '#d99a8c' }, { name: 'Sand', face: '#f1bd90', shade: '#d99b74', lip: '#cf8370' },
  { name: 'Honey', face: '#d79a66', shade: '#b97a4a', lip: '#b26a58' }, { name: 'Chestnut', face: '#a4683f', shade: '#85502d', lip: '#8a4a40' }, { name: 'Espresso', face: '#6b4029', shade: '#52301e', lip: '#6d3a35' },
]
const t = { duration: .45 }
const lids = ['M70 114Q86 88 104 114Q87 122 70 114Z', 'M116 114Q134 88 150 114Q133 122 116 114Z']
const lashes = ['M73 113Q87 122 103 113', 'M117 113Q133 122 147 113']
const wings = ['M103 113Q86 123 73 113L64 104', 'M117 113Q134 123 147 113L156 104']
const brows = ['M73 91Q84 81 103 88', 'M147 91Q136 81 117 88']
const lips = 'M94 156Q102 149 110 153Q118 149 126 156Q110 171 94 156Z'

/** The drawn face on the face chart. */
export function Face({ look, skin = 1 }: { look: Look; skin?: number }) {
  const s = skins[skin] ?? skins[1]
  const tint = (color: string, full: number) => ({ initial: false as const, animate: { opacity: color ? full : 0, ...(color && { fill: color }) }, transition: t })
  return <svg viewBox="0 0 220 240" className="block h-full w-full" role="img" aria-label="Drawn face wearing the makeup you choose">
    <path d="M110 12C50 12 34 62 37 118C39 172 30 200 18 240H202C190 200 181 172 183 118C186 62 170 12 110 12Z" fill="#3b0f25" />
    <path d="M34 240Q42 208 90 202Q110 216 130 202Q178 208 186 240Z" fill="#631d3f" />
    <path d="M90 164H130V203Q110 222 90 203Z" fill={s.shade} />
    <path d="M110 40C74 40 62 74 63 108C64 148 88 182 110 182C132 182 156 148 157 108C158 74 146 40 110 40Z" fill={s.face} />
    <motion.g {...tint(look.blush, .55)}><ellipse cx="78" cy="139" rx="13" ry="8" transform="rotate(-20 78 139)" /><ellipse cx="142" cy="139" rx="13" ry="8" transform="rotate(20 142 139)" /></motion.g>
    <motion.g initial={false} animate={{ opacity: look.glow ? .75 : 0 }} transition={t} fill="#fffdf3">
      <ellipse cx="76" cy="128" rx="8" ry="3.5" transform="rotate(-26 76 128)" /><ellipse cx="144" cy="128" rx="8" ry="3.5" transform="rotate(26 144 128)" />
      <path d="M109 102Q107.500 122 109 130H111Q112.500 122 111 102Z" /><ellipse cx="110" cy="174.500" rx="7" ry="2.500" />
    </motion.g>
    {lids.map(d => <motion.path key={d} d={d} {...tint(look.shadow, .92)} />)}
    {lashes.map(d => <path key={d} d={d} fill="none" stroke="#23070f" strokeWidth="2.5" strokeLinecap="round" />)}
    {wings.map(d => <motion.path key={d} d={d} fill="none" stroke="#23070f" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: look.liner ? 1 : 0, opacity: look.liner ? 1 : 0 }} transition={t} />)}
    {brows.map(d => <motion.path key={d} d={d} fill="none" stroke="#3b0f25" strokeLinecap="round" initial={false} animate={{ opacity: .45 + look.brow * .5, strokeWidth: 2 + look.brow * 4 }} transition={t} />)}
    <path d="M104 137Q110 142 116 137" fill="none" stroke={s.shade} strokeWidth="2.5" strokeLinecap="round" />
    <path d={lips} fill={s.lip} />
    <motion.path d={lips} {...tint(look.lip, .95)} />
    <path d="M96 156Q110 160 124 156" fill="none" stroke="#23070f" strokeOpacity=".45" strokeWidth="1.5" />
    <path d="M110 32C152 32 164 70 160 106C150 88 140 68 104 57C92 74 74 84 60 106C56 66 70 32 110 32Z" fill="#521733" />
  </svg>
}
