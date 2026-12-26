/* Everything you'll want to change about the shop lives in this file. */

export const studio = {
  name: 'The Palette Room',
  address: '12 Sample Street',
  email: 'info@palette-room.com',
  phone: '555 0142',
  copyright: '© 2026 The Palette Room by ajyn. All rights reserved.',
  currency: 'USD',
  partyPrice: 55,
}

/** Set any of these to false to take it off the site. */
export const show = {
  offers: true, first: true, friend: true, early: true, student: true,
  bundles: true, kits: true, chart: true, gallery: true, gift: true, party: true, faq: true,
}
export type BlockId = keyof typeof show

/** A photo in /images, such as 'gallery/img1' (no file ending), cropped around a point. */
export interface Shot { file: string; x: number; y: number; zoom?: number; alt: string }

/** What the drawn face on the face chart is wearing. */
export interface Look { brow: number; shadow: string; lip: string; blush: string; liner: boolean; glow: boolean }

export interface ClassItem {
  id: string; name: string; color: string; group: string; price: number
  length: string
  /** 0 is Sunday, 6 is Saturday */
  day: number
  time: string; text: string
  /** Who it suits, in one line */
  who: string
  /** What happens in class, in order */
  steps: string[]
  photo: Shot
  /** A second photo beside the steps on the class page, if there is one */
  extra?: Shot
  /** Which eyeshadow pan in the opening photo opens this class: [column, row], from 0 */
  pan: [number, number]
}

export const classes: ClassItem[] = [
  {
    id: 'everyday', name: 'Everyday face', color: '#f07a50', group: 'Start here', price: 65, length: '2 hours', day: 6, time: '10:00', pan: [1, 3],
    text: 'A ten-minute routine you can repeat on a weekday: base, brows, cheeks and lips.',
    who: 'You want one reliable routine and don’t know where to begin.',
    steps: ['Sort through your own makeup and see what’s worth using', 'Even out your skin with as little product as possible', 'Shape brows, then add colour to cheeks and lips', 'Do the whole face again, against the clock'],
    photo: { file: 'classes/everydayface', x: 52, y: 66, zoom: 1.35, alt: 'Foundation, concealer and a small sponge on a beige stand' },
    extra: { file: 'gallery/img12', x: 40, y: 35, alt: 'Pressing lip colour on with a fingertip in front of a mirror' },
  },
  {
    id: 'skin', name: 'Skin and base', color: '#f8c22c', group: 'Start here', price: 55, length: '90 minutes', day: 3, time: '18:30', pan: [0, 0],
    text: 'Prepare your skin, find your foundation shade and conceal without caking.',
    who: 'Your foundation never looks quite right by lunchtime.',
    steps: ['Prepare your skin for its type', 'Match your shade in daylight and lamplight', 'Conceal only where you need it', 'Set it so it lasts without looking dry'],
    photo: { file: 'classes/skin-and-base', x: 50, y: 50, zoom: 1, alt: 'White skincare bottle beside skin-toned shapes on purple' },
  },
  {
    id: 'over50', name: 'Makeup over 50', color: '#c27bb3', group: 'Start here', price: 65, length: '2 hours', day: 2, time: '11:00', pan: [2, 2],
    text: 'Lightweight textures, lifted eyes and colour that suits changing skin.',
    who: 'The makeup you’ve always worn has stopped working for you.',
    steps: ['Swap powders for lighter, creamier textures', 'Lift the eye with matte shades and soft liner', 'Bring colour back to cheeks and lips', 'Build a short list of what to keep and replace'],
    photo: { file: 'classes/makeup-over-50', x: 50, y: 72, zoom: 1, alt: 'Pastel makeup sponges, powder and a neutral palette on lilac' },
  },
  {
    id: 'brows', name: 'Brows', color: '#d9672e', group: 'Eyes and brows', price: 40, length: '1 hour', day: 4, time: '18:30', pan: [0, 3],
    text: 'Map your shape, fill the gaps and set brows that last all day.',
    who: 'You want the biggest change for the least effort.',
    steps: ['Map where your brow starts, peaks and ends', 'Fill gaps with fine strokes', 'Set the shape and tidy the edges'],
    photo: { file: 'classes/eyebrowas', x: 50, y: 45, zoom: 1, alt: 'Brow being brushed into shape with a brow wand' },
  },
  {
    id: 'eyes', name: 'Shadow and liner', color: '#1f82d2', group: 'Eyes and brows', price: 70, length: '2 hours', day: 4, time: '19:00', pan: [2, 1],
    text: 'Blend three shades, draw a steady wing and adapt both to your eye shape.',
    who: 'You own a palette and only ever use the beige one.',
    steps: ['Find your eye shape in the mirror', 'Blend a light, a middle and a deep shade', 'Draw a wing using three small marks', 'Try one bright colour, placed where it flatters'],
    photo: { file: 'classes/eyeshadow', x: 50, y: 42, zoom: 1, alt: 'Model with orange eyeshadow holding a bright palette' },
    extra: { file: 'gallery/img14', x: 50, y: 40, alt: 'Blending deep eyeshadow with a brush' },
  },
  {
    id: 'evening', name: 'Evening look', color: '#7a4a8c', group: 'Occasions', price: 75, length: '2 hours', day: 5, time: '18:00', pan: [3, 2],
    text: 'A smoky eye, a sculpted cheek and a lip that survives dinner.',
    who: 'You have somewhere to be and want to look like it.',
    steps: ['Build a smoky eye in layers', 'Sculpt and light the cheekbones', 'Line, fill and blot a lip that stays', 'Pack a small touch-up kit'],
    photo: { file: 'classes/evening look', x: 50, y: 22, zoom: 1, alt: 'Woman in a satin robe having makeup and hair done' },
    extra: { file: 'gallery/img15', x: 50, y: 45, alt: 'Close view of plum eyeshadow being blended' },
  },
  {
    id: 'bridal', name: 'Your own bridal', color: '#cf9fc6', group: 'Occasions', price: 120, length: '3 hours', day: 0, time: '11:00', pan: [0, 2],
    text: 'Plan and practise your wedding makeup, then leave with a written step list.',
    who: 'You’re doing your own makeup on the day and want to feel calm about it.',
    steps: ['Plan a look around your dress, light and photos', 'Practise the full face once with help', 'Repeat it alone, with timings', 'Write your step list and shopping list'],
    photo: { file: 'classes/bridal', x: 50, y: 14, zoom: 1, alt: 'Bride in a lace dress having blush applied' },
  },
  {
    id: 'pro', name: 'Working on clients', color: '#ec2a62', group: 'Career', price: 160, length: '4 hours', day: 0, time: '13:00', pan: [2, 3],
    text: 'Hygiene, kit, skin tones and timing for your first paid makeup jobs.',
    who: 'Friends already ask you to do their makeup and you’d like to be paid.',
    steps: ['Set up a clean station and safe kit', 'Match and blend across a range of skin tones', 'Complete a face on a partner in 45 minutes', 'Work out prices, timings and what to ask clients'],
    photo: { file: 'classes/working-on-clients', x: 50, y: 18, zoom: 1, alt: 'Smiling makeup artist holding brushes' },
  },
]

/** The sixteen shades in the opening photo, used on the face chart. */
export const shades = [
  ['Marigold', '#f8c22c'], ['Tangerine', '#f59a22'], ['Olive gold', '#b9b832'], ['Leaf', '#3f8f4a'],
  ['Mint', '#7fcabd'], ['Lagoon', '#4d8f99'], ['Pool', '#1f82d2'], ['Periwinkle', '#7f7bd8'],
  ['Lilac', '#cf9fc6'], ['Watermelon', '#e0506a'], ['Orchid', '#c27bb3'], ['Aubergine', '#6f3f7d'],
  ['Burnt orange', '#d9672e'], ['Coral', '#f07a50'], ['Hot pink', '#ec2a62'], ['Brick', '#c9403f'],
] as const

export const bundles = [
  { id: 'b-start', name: 'The full routine', has: ['skin', 'everyday', 'eyes'], price: 155 },
  { id: 'b-wed', name: 'Wedding ready', has: ['skin', 'bridal'], price: 149 },
  { id: 'b-pro', name: 'Career starter', has: ['evening', 'bridal', 'pro'], price: 295 },
]

export const kits: { id: string; name: string; price: number; text: string; photo: Shot }[] = [
  { id: 'k-palette', name: 'Sixteen-shade palette', price: 38, text: 'Every bright on the face chart, in one slim case.', photo: { file: 'gallery/img1', x: 84, y: 60, zoom: 1.2, alt: 'Open eyeshadow palette with sixteen bright shades' } },
  { id: 'k-brush', name: 'Brush set', price: 48, text: 'Soft brushes for face, cheeks, eyes and brows.', photo: { file: 'gallery/img6', x: 55, y: 40, alt: 'Row of makeup brushes with purple and white handles' } },
  { id: 'k-mirror', name: 'Heart mirror', price: 42, text: 'Rose gold, tilting, and steady enough for liner.', photo: { file: 'gallery/img4', x: 45, y: 62, zoom: 1.15, alt: 'Rose gold heart-shaped table mirror' } },
  { id: 'k-sponge', name: 'Sponge and powder set', price: 26, text: 'Two blending sponges, powders and small brushes.', photo: { file: 'gallery/img8', x: 45, y: 75, zoom: 1.3, alt: 'Sponges, powders and slim brushes on lilac' } },
  { id: 'k-cheek', name: 'Blush and glow set', price: 34, text: 'A clear pink blush, a soft highlighter and loose shimmer.', photo: { file: 'gallery/img5', x: 72, y: 60, zoom: 1.1, alt: 'Pink blush, highlighter and a pot of gold shimmer' } },
  { id: 'k-pocket', name: 'Pocket palette', price: 24, text: 'Quiet shades and shimmer for everyday, small enough for a bag.', photo: { file: 'gallery/img3', x: 60, y: 62, zoom: 1.5, alt: 'Small lilac palette held in two hands' } },
]

export interface Offer { id: BlockId; big: string; name: string; text: string; code?: string }
export const offers: Offer[] = [
  { id: 'first', big: '15% off', name: 'Your first class', text: 'New here? Take 15% off one seat.', code: 'FIRST15' },
  { id: 'friend', big: 'Half price', name: 'Bring a friend', text: 'Book two seats on the same date and the second is half price.' },
  { id: 'early', big: '10% off', name: 'Book early', text: 'Save on any class at least three weeks away.' },
  { id: 'student', big: '10% off', name: 'Students', text: '10% off every class. Show your student card on the day.', code: 'STUDENT10' },
]

export const giftAmounts = [50, 75, 120, 200]

export const questions = [
  { q: 'What should I bring?', a: 'Just yourself, with a clean face if you can. Bring your own makeup bag if you’d like advice on what to keep.' },
  { q: 'I’ve never worn makeup. Is that a problem?', a: 'No. Everyday face and Skin and base both start from zero.' },
  { q: 'I have sensitive skin or allergies', a: 'Tell us when you book. You can check the ingredients beforehand or use your own products in class.' },
  { q: 'Can I change my date?', a: 'Yes, free of charge up to 48 hours before the class. After that you can give your seat to a friend.' },
]

/** Descriptions of the gallery photos, read aloud by screen readers. */
export const captions: Record<string, string> = {
  im2: 'Model with bright eyeshadow holding a palette over half their face',
  img1: 'Sixteen-shade palette and lipsticks on a white table',
  img3: 'Choosing a shade from a pocket palette',
  img4: 'Adjusting a heart-shaped mirror at a dressing table',
  img5: 'Blush, highlighter and shimmer pots on a white table',
  img6: 'Row of makeup brushes',
  img7: 'Two hands holding up makeup brushes against yellow',
  img8: 'Sponges, powders and brushes on lilac',
  img9: 'Brushes, eyeshadow and mascara half buried in pale sand',
  img10: 'Palettes, brushes and powders spread across a white table',
  img11: 'Applying makeup at a mirror in a yellow jacket',
  img12: 'Pressing lip colour on with a fingertip in front of a mirror',
  img13: 'Applying base with a compact mirror against a red wall',
  img14: 'Blending deep eyeshadow with a brush',
  img15: 'Close view of plum eyeshadow being blended',
}
