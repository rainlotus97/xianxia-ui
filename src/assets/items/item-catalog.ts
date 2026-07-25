import type { XItem, XItemQuality } from '../../types'

type ItemSeed = Omit<XItem, 'assetKey' | 'assetPath'> & { visual: string }

function defineItem(seed: ItemSeed): XItem {
  return {
    ...seed,
    assetKey: seed.id,
    assetPath: `/item-icons/${seed.id}.png`,
    artPrompt: `Use case: stylized-concept. Asset type: square xianxia game item icon. Subject: ${seed.name}. Visual direction: ${seed.visual}. Rendered painted object illustration, tangible materials, controlled silhouette, restrained jade-white and antique-gold UI palette, soft studio light, centered single object, no text, no characters, no weapon category reuse, no line art, no outline-only drawing, no flat emoji, no watermark. Background: perfectly flat solid #00ff00 chroma-key, no shadow, no reflection, generous padding.`
  }
}

const weapon = (id: string, name: string, quality: XItemQuality, glyph: string, visual: string, stats: Record<string, string | number>) => defineItem({ id, name, category: 'weapon', quality, placeholderGlyph: glyph, description: `与${name}相伴的器灵铭文尚待补全。`, stats, visual })
const armor = (id: string, name: string, quality: XItemQuality, glyph: string, visual: string, stats: Record<string, string | number>) => defineItem({ id, name, category: 'armor', quality, placeholderGlyph: glyph, description: `以灵材织炼而成的${name}。`, stats, visual })
const accessory = (id: string, name: string, quality: XItemQuality, glyph: string, visual: string, stats: Record<string, string | number>) => defineItem({ id, name, category: 'accessory', quality, placeholderGlyph: glyph, description: `${name}内封一缕旧日灵光。`, stats, visual })
const pill = (id: string, name: string, quality: XItemQuality, glyph: string, visual: string, description: string) => defineItem({ id, name, category: 'pill', quality, placeholderGlyph: glyph, quantity: 3, description, visual })
const herb = (id: string, name: string, quality: XItemQuality, glyph: string, visual: string, description: string) => defineItem({ id, name, category: 'herb', quality, quantity: 6, placeholderGlyph: glyph, description, visual })
const material = (id: string, name: string, quality: XItemQuality, glyph: string, visual: string, description: string) => defineItem({ id, name, category: 'material', quality, quantity: 12, placeholderGlyph: glyph, description, visual })

const rawStoryItemCatalog: XItem[] = [
  weapon('benlei-sword', '奔雷剑', 'rare', '雷', 'narrow silver blade wrapped in three branching violet lightning arcs, dark carved grip, sharp forward tilt', { 攻击: 42, 雷伤: '+8%' }),
  weapon('qingfeng-sword', '青锋剑', 'fine', '锋', 'slender jade-green sword with translucent edge, pale silk tassel, calm upright pose', { 攻击: 31, 身法: '+4' }),
  weapon('qingming-sword', '清明剑', 'rare', '明', 'white moonlit blade with a small circular guard and a cool blue crystal in the pommel', { 攻击: 38, 会心: '+5%' }),
  weapon('chiye-saber', '赤夜刀', 'epic', '赤', 'broad black saber with a glowing ember-red fuller and wrapped crimson handle, heavy diagonal silhouette', { 攻击: 58, 火伤: '+12%' }),
  weapon('canglan-spear', '沧澜枪', 'rare', '澜', 'long sea-blue spear with a shell-like metal head and flowing water ribbon coiled around the shaft', { 攻击: 46, 灵力: '+8' }),
  weapon('wuyou-fan', '无忧扇', 'fine', '扇', 'ivory folding fan painted with a tiny mountain and one jade clasp, elegant open three-quarter view', { 灵力: 34, 破甲: '+3%' }),
  weapon('xuanyin-bow', '玄音弓', 'epic', '音', 'dark teal recurve bow with golden tuning rings and a taut luminous string, no arrow', { 攻击: 52, 会心: '+8%' }),
  weapon('bailu-staff', '白露杖', 'rare', '露', 'pale driftwood staff crowned with a round dew pearl and two fresh leaves', { 灵力: 48, 治疗: '+6%' }),
  weapon('mochen-whip', '墨尘鞭', 'rare', '尘', 'segmented black jade chain whip with bronze end weight and subtle dust motes', { 攻击: 40, 身法: '+7' }),
  weapon('tianque-hammer', '天阙锤', 'legendary', '阙', 'compact mountain-forged hammer with a square golden head, cloud fissures, and a deep blue haft', { 攻击: 76, 防御: '+14' }),

  armor('yunshui-robe', '云水袍', 'fine', '袍', 'layered pale blue robe with wet-silk folds, jade belt clasp, cloud embroidery rendered as fabric texture', { 防御: 24, 灵力: '+12' }),
  armor('xuantie-battlecoat', '玄铁战衣', 'rare', '铁', 'black iron lamellar cuirass with individually visible plates, muted bronze rivets, broad shoulders', { 防御: 42, 气血: '+90' }),
  armor('liuli-armor', '琉璃甲', 'epic', '璃', 'translucent turquoise scale armor with warm gold edges and a small central core, jewel-like but wearable', { 防御: 56, 护盾: '+10%' }),
  armor('baiyu-mantle', '白玉披风', 'rare', '玉', 'short warm-white mantle fastened by a carved round jade clasp, soft layered textile and fur edge', { 防御: 29, 身法: '+6' }),
  armor('yanling-cloak', '焰翎衣', 'epic', '翎', 'deep vermilion feather mantle with a dark leather underlayer and ember tips, compact shoulder silhouette', { 防御: 48, 火抗: '+15%' }),
  armor('cangshan-greaves', '苍山护腿', 'fine', '山', 'blue-gray mountain leather greaves with stone-textured knee guards and woven straps', { 防御: 22, 身法: '+5' }),
  armor('xuanbing-sleeves', '玄冰袖', 'rare', '冰', 'pair of cool white bracers with faceted ice plates and pale cyan inner glow', { 防御: 27, 冰抗: '+12%' }),
  armor('tianmu-veil', '天目纱', 'legendary', '目', 'floating dark indigo veil with a tiny gold eye-shaped clasp and layered sheer silk, no face or person', { 防御: 38, 感知: '+18%' }),
  armor('wumu-boots', '乌木靴', 'fine', '木', 'dark carved wood boots with soft moss-green laces and a low travel profile', { 防御: 18, 身法: '+9' }),
  armor('jinsha-crown', '金砂冠', 'rare', '冠', 'small antique-gold crown built from rough sand crystals and a single teal stone, object only', { 防御: 25, 会心: '+4%' }),

  accessory('biluoyu-pendant', '碧落玉佩', 'rare', '佩', 'teardrop sea-green jade pendant inside a thin antique-gold cage, short red cord, gentle inner bloom', { 灵力: '+18', 防御: '+6' }),
  accessory('tianlei-ring', '天雷戒', 'epic', '戒', 'thick dark silver ring with a violet lightning shard embedded in the top, high contrast metal highlights', { 雷伤: '+14%', 会心: '+6%' }),
  accessory('huangquan-bell', '黄泉铃', 'rare', '铃', 'small smoky bronze bell with black-red cord and a faint cold blue glow inside', { 魂力: '+12', 中毒: '+5%' }),
  accessory('yuehua-hairpin', '月华簪', 'fine', '簪', 'slender silver hairpin with a crescent moon and one pearl, isolated on its own', { 灵力: '+10', 感知: '+5%' }),
  accessory('jiuxiao-bead', '九霄珠', 'legendary', '珠', 'floating faceted azure orb in a simple gold setting, tiny cloud wisps captured inside', { 灵力: '+32', 气血: '+120' }),
  accessory('chiyu-bracelet', '赤玉镯', 'rare', '镯', 'warm crimson jade bracelet with subtle internal marbling, broad rounded profile', { 气血: '+80', 火抗: '+8%' }),
  accessory('wenshan-charm', '问山符牌', 'fine', '符', 'small weathered wooden talisman plaque with a painted mountain seal and red silk knot', { 防御: '+9', 破境: '+3%' }),
  accessory('taixu-mirror', '太虚镜', 'epic', '镜', 'small oval bronze mirror with a turquoise rim and a deep starfield surface, no reflection', { 感知: '+16', 反伤: '+4%' }),
  accessory('longyin-buckle', '龙吟扣', 'rare', '龙', 'round blue-gray belt buckle with a coiled abstract dragon relief, hammered metal texture', { 攻击: '+12', 雷抗: '+7%' }),
  accessory('suyue-lantern', '素月灯', 'fine', '灯', 'miniature jade lantern with warm candlelight, tassel and translucent paper shade', { 魂力: '+9', 治疗: '+4%' }),

  pill('juling-pill', '聚灵丹', 'fine', '聚', 'three pale jade pills in a tiny celadon medicine vial, one pill outside with a luminous swirl', '服下后短时提升修为吸收效率。'),
  pill('huichun-pill', '回春丹', 'common', '春', 'deep green pill with a glossy red seed core and a small porcelain dish', '恢复气血，并带来短暂的生机。'),
  pill('leiyuan-pill', '雷元丹', 'rare', '雷', 'dark violet pill cracked with contained silver sparks, black ceramic vial', '激发雷属性灵力，提升雷法伤害。'),
  pill('bingxin-pill', '冰心丹', 'rare', '冰', 'cool translucent blue pill with a crystalline center and frost on a jade saucer', '抵御心魔与灼热，短时提高冰抗。'),
  pill('dujie-pill', '渡劫丹', 'epic', '劫', 'golden amber pill encircled by a restrained dark cloud ring inside a lacquer box', '突破大境界时使用，可稳定心神。'),
  pill('jinshen-pill', '金身丹', 'epic', '身', 'matte gold pill with a tiny embossed guardian silhouette, deep red pill case', '强化肉身，短时提升防御与气血。'),
  pill('yunqi-pill', '运气丹', 'fine', '运', 'soft amber pill with a floating four-leaf pattern in its core, cream porcelain bowl', '提升奇遇触发与掉落品质。'),
  pill('pojing-pill', '破境丹', 'legendary', '破', 'rare white-gold pill suspended over a cracked stone tablet, concentric aura rings', '突破瓶颈时使用，极其珍贵。'),
  pill('yuehua-pill', '月华丹', 'rare', '月', 'pearl-white pill with a blue moon crescent inside a silver medicine box', '夜间服用可获得额外灵力。'),
  pill('wuxing-pill', '五行丹', 'fine', '行', 'five-colored pill with five distinct mineral facets, dark jade tray, no text', '短时调和五行灵力。'),

  herb('lingzhi-herb', '赤芝', 'fine', '芝', 'single red lingzhi mushroom with layered lacquer-like cap and a pale root, botanical product render', '温养气血的灵药，可作为炼丹主材。'),
  herb('qingxin-lotus', '清心莲', 'rare', '莲', 'blue-white lotus flower with a visible dark pond root and dew beads, isolated botanical render', '清除燥火，常用于清心类丹方。'),
  herb('jinyang-grass', '金阳草', 'common', '阳', 'three blades of golden grass with sunlit tips and a small earthen clump', '吸收日精而生的常见药草。'),
  herb('xuanbing-flower', '玄冰花', 'rare', '花', 'pale cyan six-petal flower growing from a translucent ice shard, crisp frozen texture', '生于寒潭深处，药性清冽。'),
  herb('ghostvine', '鬼藤', 'fine', '藤', 'dark purple twisting vine with a single pale eye-shaped blossom, organic texture', '阴属性药材，需以玉匣封存。'),
  herb('nineleaf-clover', '九叶灵芝草', 'epic', '九', 'lush herb cluster with nine different jade-green leaves around a silver bud', '极少见的补益药草，可提升丹药成色。'),
  herb('thunder-reed', '雷鸣竹', 'rare', '竹', 'short section of blue-black bamboo with golden lightning cracks and one green leaf', '雷雨后方可采集的导雷灵材。'),
  herb('moondew-moss', '月露苔', 'fine', '露', 'soft silver-green moss pad with tiny glowing dew pearls at night', '炼制静心与夜行丹药的辅材。'),
  herb('bloodginseng', '血参', 'rare', '参', 'dark red ginseng root with branching tendrils and a small leaf crown, natural soil flecks', '补益气血，药力霸烈。'),
  herb('cloudberry', '云纹果', 'common', '果', 'pale blue berry cluster with cloud-like white marbling and a short leaf stem', '清甜的灵果，也可入药。'),

  material('spirit-stone', '下品灵石', 'common', '石', 'three rough pale jade stones with cloudy inclusions on a small dark cloth', '修仙界流通最广的基础灵材。'),
  material('thunder-ore', '雷纹矿', 'rare', '矿', 'chunk of charcoal ore with sharp violet conductive veins and metallic glints', '锻造雷属性法器的矿石。'),
  material('jade-sand', '流光玉砂', 'fine', '砂', 'small pile of translucent jade sand in a shallow bronze dish, varied grains', '炼制玉器与护符的细料。'),
  material('beast-core', '妖兽内丹', 'rare', '丹', 'faceted teal beast core with a contained smoky spiral, no creature or skull', '妖兽灵力凝结之物，可用于炼器。'),
  material('cloud-silk', '云蚕丝', 'fine', '丝', 'coiled pearlescent white silk bundle with a jade spindle and loose silky strand', '轻柔坚韧，适合织炼法衣。'),
  material('abyss-iron', '深渊玄铁', 'epic', '玄', 'heavy black iron ingot with a thin teal edge glow and chiseled mining marks', '来自剑魂深渊的重炼材料。'),
  material('spirit-wood', '灵木心', 'common', '木', 'small cross-section of warm brown spiritual wood with concentric jade-green rings', '炼制木属性法器与药匣的材料。'),
  material('frost-crystal', '霜华晶', 'rare', '霜', 'clear hexagonal frost crystal with a tiny snowflake inclusion, cool blue light', '寒属性法器的核心材料。'),
  material('red-copper', '赤铜精', 'fine', '铜', 'rough red copper nugget with orange metallic reflections and one molten seam', '锻造火属性法器的金属精。'),
  material('star-iron', '陨星铁', 'legendary', '星', 'small dark meteorite fragment with scattered gold star-specks and a heavy silhouette', '打造神品法器的稀有天外材料。')
]

export const storyItemSpriteSheets = [
  { id: 'item-sheet-01-weapons', path: '/item-icons/sheets/item-sheet-01-weapons.png', category: 'weapon', itemIds: rawStoryItemCatalog.slice(0, 10).map(item => item.id) },
  { id: 'item-sheet-02-armor', path: '/item-icons/sheets/item-sheet-02-armor.png', category: 'armor', itemIds: rawStoryItemCatalog.slice(10, 20).map(item => item.id) },
  { id: 'item-sheet-03-accessories', path: '/item-icons/sheets/item-sheet-03-accessories.png', category: 'accessory', itemIds: rawStoryItemCatalog.slice(20, 30).map(item => item.id) },
  { id: 'item-sheet-04-pills', path: '/item-icons/sheets/item-sheet-04-pills.png', category: 'pill', itemIds: rawStoryItemCatalog.slice(30, 40).map(item => item.id) },
  { id: 'item-sheet-05-herbs', path: '/item-icons/sheets/item-sheet-05-herbs.png', category: 'herb', itemIds: rawStoryItemCatalog.slice(40, 50).map(item => item.id) },
  { id: 'item-sheet-06-materials', path: '/item-icons/sheets/item-sheet-06-materials.png', category: 'material', itemIds: rawStoryItemCatalog.slice(50, 60).map(item => item.id) }
] as const

const SPRITE_CELL = 256
const SHEET_WIDTH = 1280
const SHEET_HEIGHT = 512
const spriteById = new Map(storyItemSpriteSheets.flatMap(sheet => sheet.itemIds.map((itemId, index) => [itemId, {
  iconSheet: sheet.path,
  iconFrame: {
    x: (index % 5) * SPRITE_CELL,
    y: Math.floor(index / 5) * SPRITE_CELL,
    width: SPRITE_CELL,
    height: SPRITE_CELL,
    sheetWidth: SHEET_WIDTH,
    sheetHeight: SHEET_HEIGHT
  }
}] as const)))

export const storyItemCatalog: XItem[] = rawStoryItemCatalog.map(item => ({ ...item, ...spriteById.get(item.id) }))

export const storyItemAssetManifest = storyItemCatalog.map(({ id, name, category, assetKey, assetPath, iconSheet, iconFrame, artPrompt }) => ({ id, name, category, assetKey, assetPath, iconSheet, iconFrame, artPrompt }))
