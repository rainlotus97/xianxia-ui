import fs from 'node:fs/promises'
import path from 'node:path'

const projectRoot = process.cwd()
const apiKey = process.env.IMAGE_API_KEY ?? process.env.OPENAI_API_KEY
const apiBaseUrl = (process.env.IMAGE_API_BASE_URL ?? 'https://api.openai.com/v1').replace(/\/$/, '')
const model = process.env.IMAGE_MODEL ?? 'gpt-image-2'
const quality = process.env.IMAGE_QUALITY ?? 'high'
const outputDir = path.join(projectRoot, 'public/item-icons/sheets')

const commonPrompt = [
  'Use case: stylized-concept.',
  'Asset type: xianxia game item icon sprite sheet.',
  'Create exactly ten separate item icons arranged in a strict 5 columns by 2 rows grid.',
  'Canvas: 1280x512 pixels. Each cell is exactly 256x256 pixels.',
  'Each cell contains exactly one complete object, centered with generous padding and no overlap across cell boundaries.',
  'Every object must have a unique silhouette, material, color identity, and construction; never reuse one generic icon with a color change.',
  'Style: rendered painted object illustration with tangible materials and restrained depth, matching a calm Chinese xianxia game UI: ivory parchment, mist jade, celadon teal, aged gold, muted cinnabar.',
  'This is object art, not line art: no outline-only drawing, no SVG look, no emoji, no flat glyph, no characters, no hands, no scenery, no UI frame, no labels, no numbers, no watermark.',
  'Background: one perfectly flat solid #00FF00 chroma-key color across the entire canvas, no gradient, no texture, no floor, no cast shadow, no reflection, no lighting variation.',
  'Do not place any #00FF00 pixels inside the objects.'
].join(' ')

const sheets = [
  {
    id: 'item-sheet-01-weapons',
    category: 'weapon',
    items: '奔雷剑; 青锋剑; 清明剑; 赤夜刀; 沧澜枪; 无忧扇; 玄音弓; 白露杖; 墨尘鞭; 天阙锤',
    focus: 'Make the weapon silhouettes unmistakable: sword, sword, sword, saber, spear, folding fan, bow, staff, chain whip, and hammer. Give each item different grip, guard, shaft, head, and elemental material details.'
  },
  {
    id: 'item-sheet-02-armor',
    category: 'armor',
    items: '云水袍; 玄铁战衣; 琉璃甲; 白玉披风; 焰翎衣; 苍山护腿; 玄冰袖; 天目纱; 乌木靴; 金砂冠',
    focus: 'Show standalone wearable objects only, never a body or mannequin. Make robe, lamellar cuirass, scale armor, mantle, feather garment, greaves, bracers, veil, boots, and crown visibly different.'
  },
  {
    id: 'item-sheet-03-accessories',
    category: 'accessory',
    items: '碧落玉佩; 天雷戒; 黄泉铃; 月华簪; 九霄珠; 赤玉镯; 问山符牌; 太虚镜; 龙吟扣; 素月灯',
    focus: 'Make each accessory a distinct isolated object with different scale, metal, jade, cord, stone, mirror, plaque, or lantern construction. Do not repeat one ring or one pendant.'
  },
  {
    id: 'item-sheet-04-pills',
    category: 'pill',
    items: '聚灵丹; 回春丹; 雷元丹; 冰心丹; 渡劫丹; 金身丹; 运气丹; 破境丹; 月华丹; 五行丹',
    focus: 'Every cell must visibly contain one or more round glossy pills as the primary subject. Use distinct pill colors, internal patterns, glaze, and restrained spiritual effects; a small medicine vessel may support the pill but must never replace it. No cauldrons, mirrors, talismans, tablets, moons, large discs, or unrelated artifacts. No two cells may share the same pill form.'
  },
  {
    id: 'item-sheet-05-herbs',
    category: 'herb',
    items: '赤芝; 清心莲; 金阳草; 玄冰花; 鬼藤; 九叶灵芝草; 雷鸣竹; 月露苔; 血参; 云纹果',
    focus: 'Use botanical object rendering with clear roots, leaves, flowers, fruit, moss, mushroom, reed, and vine structures. Avoid generic green leaf icons; every plant must be botanically and visually distinct.'
  },
  {
    id: 'item-sheet-06-materials',
    category: 'material',
    items: '下品灵石; 雷纹矿; 流光玉砂; 妖兽内丹; 云蚕丝; 深渊玄铁; 灵木心; 霜华晶; 赤铜精; 陨星铁',
    focus: 'Use different material categories and surfaces: rough stones, ore, sand, core, silk, ingot, wood cross-section, crystal, copper nugget, and meteorite. Make the material identity readable at 64px display size.'
  }
].map((sheet) => ({
  ...sheet,
  prompt: `${commonPrompt} Category: ${sheet.category}. Slots from left to right, top row then bottom row: ${sheet.items}. ${sheet.focus}`,
  output: path.join(outputDir, `${sheet.id}-matte.png`)
}))

function parseArgs(argv) {
  const onlyIndex = argv.indexOf('--only')
  const only = onlyIndex >= 0 ? argv[onlyIndex + 1] : null
  return { only }
}

async function extractImageBuffer(payload) {
  const entry = payload.data?.[0]
  if (!entry) throw new Error('No image returned by API')
  if (entry.b64_json) return Buffer.from(entry.b64_json, 'base64')
  if (entry.url) {
    const response = await fetch(entry.url)
    if (!response.ok) throw new Error(`Generated image download failed: ${response.status}`)
    return Buffer.from(await response.arrayBuffer())
  }
  throw new Error('Unsupported image response: expected b64_json or url')
}

async function generateSheet(sheet) {
  const response = await fetch(`${apiBaseUrl}/images/generations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model, quality, size: '1280x512', prompt: sheet.prompt })
  })
  if (!response.ok) throw new Error(`${sheet.id}: ${response.status} ${await response.text()}`)
  const buffer = await extractImageBuffer(await response.json())
  await fs.mkdir(outputDir, { recursive: true })
  await fs.writeFile(sheet.output, buffer)
  return sheet.output
}

async function main() {
  if (!apiKey) throw new Error('Missing IMAGE_API_KEY or OPENAI_API_KEY')
  const { only } = parseArgs(process.argv.slice(2))
  const selected = only ? sheets.filter((sheet) => sheet.id === only || sheet.category === only) : sheets
  if (!selected.length) throw new Error(`Unknown sheet: ${only}`)

  console.log(`Generating ${selected.length} item sheet(s) concurrently with ${model}...`)
  const results = await Promise.allSettled(selected.map(generateSheet))
  const failures = results.filter((result) => result.status === 'rejected')
  results.forEach((result) => {
    if (result.status === 'fulfilled') console.log(`Generated: ${result.value}`)
    else console.error(result.reason?.message ?? result.reason)
  })
  if (failures.length) process.exitCode = 1
}

main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
