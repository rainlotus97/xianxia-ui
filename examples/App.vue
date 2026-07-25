<template>
  <div class="showcase">
    <header class="showcase-header">
      <div class="brand-lockup">
        <span class="brand-mark"><XIcon icon="cultivation" size="1.45rem" /></span>
        <div>
          <span class="eyebrow">Woyu Xiuxian UI</span>
          <h1>云岫组件库</h1>
        </div>
      </div>

      <div class="header-meta">
        <span class="version-chip">DEFAULT / v1.1</span>
        <button class="header-command" type="button" @click="dialogOpen = true">
          <XIcon icon="spark" size="0.95rem" />
          预览弹窗
        </button>
      </div>
    </header>

    <main class="showcase-main">
      <XAnnouncement
        v-if="announcementVisible"
        eyebrow="组件状态"
        title="透明子图与 9-slice 管线已就绪"
        message="按钮、卡片、面板和语义图标现在可以共用同一套主题 token。"
        tone="gold"
        icon="spark"
        dismissible
        @close="announcementVisible = false"
      >
        <template #action>
          <button class="inline-action" type="button" @click="dialogOpen = true">查看规范</button>
        </template>
      </XAnnouncement>

      <section class="intro-band">
        <div>
          <span class="eyebrow">COMPONENT WORKBENCH</span>
          <h2>让修仙界面先有秩序，再有气韵。</h2>
          <p>内容负责表达，素材负责气质，尺寸和版心由 token 控制。</p>
        </div>
        <div class="intro-stamp">
          <XIcon icon="jade" size="2.2rem" />
          <span>可缩放<br />可组合</span>
        </div>
      </section>

      <section class="showcase-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">ACTION SURFACE</span>
            <h2>按钮与动作</h2>
          </div>
          <span class="section-note">四种语气 · 三种长度 · 可插入图标</span>
        </div>

        <div class="action-grid">
          <div class="action-column">
            <span class="sample-label">primary</span>
            <div class="button-row">
              <XButton token="button.primary" size="12rem" @click="setNotice('开始修炼')">
                <template #icon><XIcon icon="cultivation" size="1.1rem" /></template>
                开始修炼
              </XButton>
              <XButton token="button.primary" size="16rem" @click="setNotice('进入洞府')">
                <template #icon><XIcon icon="sect" size="1.1rem" /></template>
                进入洞府
              </XButton>
            </div>
          </div>

          <div class="action-column">
            <span class="sample-label">semantic tone</span>
            <div class="button-stack">
              <button class="tone-button tone-button--jade" type="button" @click="setNotice('玉青动作')">
                <XIcon icon="jade" size="1rem" />玉青动作
              </button>
              <button class="tone-button tone-button--gold" type="button" @click="setNotice('金色确认')">
                <XIcon icon="spark" size="1rem" />金色确认
              </button>
              <button class="tone-button tone-button--rose" type="button" disabled>
                <XIcon icon="close" size="1rem" />不可用
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="showcase-section mobile-components-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">MOBILE GAME FLOW</span>
            <h2>活动、任务与头像</h2>
          </div>
          <span class="section-note">390px 宽度优先 · 线条容器可独立使用</span>
        </div>

        <div class="mobile-components-grid">
          <XActivityPanel
            title="问鼎九霄"
            description="踏入云海秘境，争夺本月登仙榜首。"
            time-left="余 6日12时"
            reward="首通：灵石 x 300"
            icon="crown"
            tone="gold"
            @click="setNotice('问鼎九霄')"
          />

          <div class="task-stack">
            <XTaskEntry
              title="宗门悬赏"
              description="完成一次灵脉巡查"
              tag="日常"
              reward="+120"
              :progress="2"
              :progress-max="3"
              icon="mission"
              @click="setNotice('宗门悬赏')"
            />
            <XTaskEntry
              title="领取修炼回馈"
              description="闭关所得已可收取"
              tag="可领"
              reward="+800 修为"
              icon="gift"
              tone="gold"
              state="ready"
              @click="setNotice('领取修炼回馈')"
            />
          </div>

          <div class="avatar-samples">
            <XAvatarFrame size="4.5rem" level="42" tone="jade"><span class="avatar-placeholder">云</span></XAvatarFrame>
            <XAvatarFrame size="4.5rem" level="68" status="同道" tone="gold" shape="round"><span class="avatar-placeholder">凌</span></XAvatarFrame>
            <XAvatarFrame size="4.5rem" level="?" tone="stone"><XIcon icon="lock" size="1.3rem" /></XAvatarFrame>
          </div>
        </div>
      </section>

      <section class="showcase-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">PLAYER HUD</span>
            <h2>修炼状态</h2>
          </div>
          <span class="section-note">资源、境界和进度</span>
        </div>

        <div class="hud-grid">
          <XPlayerHud player-name="云岫" realm="炼气后期" level="42" :items="playerResources">
            <template #avatar><XAvatarFrame size="2.8rem" level="42" tone="jade"><span class="avatar-placeholder avatar-placeholder--sm">云</span></XAvatarFrame></template>
          </XPlayerHud>
          <div class="hud-progress">
          <XProgressBar label="炼气境 · 突破进度" :value="52" :max="100" tone="jade" />
          <XProgressBar label="灵力" :value="78" :max="100" tone="gold" />
          </div>
        </div>
      </section>

      <section class="showcase-section cultivation-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">CULTIVATION CORE</span>
            <h2>修炼面板</h2>
          </div>
          <span class="section-note">270° 进度环 · 增益与渡劫信息</span>
        </div>

        <XCultivationPanel
          title="修炼"
          realm="炼气后期"
          current="1230"
          max="2345"
          :progress="52"
          progress-label="练气六层"
          timer="00:12:34"
          efficiency="36/5秒"
          next-breakthrough="筑基期"
          :metrics="cultivationMetrics"
          @action="setNotice('进入修炼')"
        >
          <template #figure>
            <img class="cultivation-figure-art" src="/line-assets/cultivation-figure-line-crop.png" alt="" aria-hidden="true" />
          </template>
        </XCultivationPanel>
      </section>

      <section class="showcase-section navigation-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">BOTTOM NAVIGATION</span>
            <h2>移动端入口</h2>
          </div>
          <span class="section-note">图标、焦点与禁用状态</span>
        </div>

        <div class="navigation-demo">
          <XTabBar v-model="activeTab" :items="tabItems" @select="handleTabSelect" />
          <span class="navigation-demo__state">当前入口：{{ tabItems.find((item) => item.value === activeTab)?.label }}</span>
        </div>
      </section>

      <section class="showcase-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">ITEM LANGUAGE</span>
            <h2>修仙语义图标</h2>
          </div>
          <span class="section-note">生成 atlas 后可由同名 token 覆盖</span>
        </div>

        <div class="icon-grid">
          <div v-for="item in iconItems" :key="item.icon" class="icon-tile">
            <span class="icon-tile__frame"><XIcon :icon="item.icon" size="1.8rem" /></span>
            <span>{{ item.label }}</span>
            <small>{{ item.icon }}</small>
          </div>
        </div>
      </section>

      <section class="showcase-section item-system-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">ITEM SYSTEM / v0</span>
            <h2>背包、穿戴与炼器</h2>
          </div>
          <span class="section-note">60 件独立物品资产位 · 6 张 5×2 sprite sheet</span>
        </div>

        <div class="item-system-grid">
          <XInventoryPanel :items="previewInventory" :max-slots="72" @equip="handleItemEquip" @use="handleItemUse" />
          <div class="item-system-stack">
            <XEquipmentPanel
              :slots="equipmentSlots"
              :stats="characterStats"
              :character="{ name: '云岫', realm: '炼气六层', level: 42, placeholderGlyph: '云' }"
              @equip="handleEquip"
              @unequip="handleUnequip"
            />
            <XUpgradePanel :item="previewInventory[0]" :materials="upgradeMaterials" @upgrade="handleUpgrade" />
          </div>
        </div>
      </section>

      <section class="showcase-section shell-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">CONTENT SHELL</span>
            <h2>卡片与面板</h2>
          </div>
          <span class="section-note">动态内容安全区由 theme token 提供</span>
        </div>

        <div class="shell-grid">
          <XCard token="card.feature" size="25rem">
            <template #title><XIcon icon="map" size="1.2rem" /> 秘境探索</template>
            <template #content>
              <span>雾隐山脉今日开放，适合寻找灵草与旧洞府。</span>
              <XProgressBar label="探索完成度" :value="68" :max="100" :show-value="false" tone="jade" />
            </template>
          </XCard>

          <XPanel token="panel.square" size="19rem">
            <div class="panel-stat">
              <XIcon icon="cultivation" size="2.4rem" />
              <strong>52%</strong>
              <span>当前修炼进度</span>
            </div>
          </XPanel>

          <XPanel token="panel.announcement" size="28rem">
            <div class="panel-announcement-copy">
              <strong>问鼎仙途</strong>
              <span>活动剩余：6天12时</span>
              <XButton token="button.primary" size="10rem" @click="dialogOpen = true">查看详情</XButton>
            </div>
          </XPanel>
        </div>
      </section>

      <section class="showcase-section notice-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">FEEDBACK</span>
            <h2>公告与反馈</h2>
          </div>
          <span class="section-note">奖励、剧情、警告共用结构</span>
        </div>
        <div class="notice-grid">
          <XAnnouncement title="获得回春丹 × 3" message="丹香温润，当前生命值已恢复。" icon="pill" tone="jade" />
          <XAnnouncement title="秘境风险上升" message="前方出现未知灵压，建议先补充灵力。" icon="map" tone="rose" />
        </div>
      </section>
    </main>

    <footer class="showcase-footer">
      <span>Atlas sprite · semantic glyph · content-safe layout</span>
      <span>{{ notice }}</span>
    </footer>

    <XDialog
      v-model="dialogOpen"
      eyebrow="组件规范"
      title="开始一段新的修行"
      subtitle="弹窗内容区可以承载动态任务、奖励和选择。"
      size="sm"
      tone="gold"
    >
      <div class="dialog-copy">
        <div class="dialog-icon"><XIcon icon="pill" size="2.2rem" /></div>
        <strong>今日灵气充盈</strong>
        <p>消耗 20 点灵力开始闭关，预计获得 1200 点修为。</p>
        <XProgressBar label="闭关收益" :value="72" :max="100" tone="gold" />
      </div>
      <template #footer>
        <button class="dialog-button dialog-button--quiet" type="button" @click="dialogOpen = false">暂不闭关</button>
        <button class="dialog-button dialog-button--primary" type="button" @click="confirmCultivation">确认闭关</button>
      </template>
    </XDialog>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  XAnnouncement,
  XActivityPanel,
  XAvatarFrame,
  XButton,
  XCard,
  XCultivationPanel,
  XDialog,
  XEquipmentPanel,
  XIcon,
  XInventoryPanel,
  XPanel,
  XPlayerHud,
  XProgressBar,
  XTaskEntry,
  XTabBar,
  XUpgradePanel,
  useTheme
} from '../src'
import type { XCultivationMetric, XCharacterStat, XEquipmentSlotState, XIconName, XItem, XTabItem, XUpgradeMaterial } from '../src/types'
import type { XResourceItem } from '../src/types'
import { storyItemCatalog } from '../src/assets/items/item-catalog'

const { loadTheme } = useTheme()
const dialogOpen = ref(false)
const announcementVisible = ref(true)
const notice = ref('点击组件查看状态')
const activeTab = ref('cultivation')

const playerResources: XResourceItem[] = [
  { label: '修为', value: '12.35万', suffix: '+', icon: 'cultivation', tone: 'jade' },
  { label: '灵石', value: '2568', suffix: '枚', icon: 'spirit-stone', tone: 'gold' },
  { label: '丹药', value: '18', suffix: '种', icon: 'pill', tone: 'rose' }
]

const tabItems: XTabItem[] = [
  { value: 'map', label: '云游', icon: 'map' },
  { value: 'cultivation', label: '修炼', icon: 'cultivation' },
  { value: 'sect', label: '宗门', icon: 'sect' },
  { value: 'backpack', label: '背包', icon: 'backpack' },
  { value: 'settings', label: '设置', icon: 'settings' }
]

const cultivationMetrics: XCultivationMetric[] = [
  { label: '修炼增益', value: '+18%', icon: 'spark', tone: 'jade' },
  { label: '渡劫概率', value: '72%', icon: 'crown', tone: 'gold' },
  { label: '服药', value: '回春丹', icon: 'pill', tone: 'rose' },
  { label: '武器法宝', value: '青锋剑', icon: 'sword', tone: 'stone' }
]

const previewInventory: XItem[] = storyItemCatalog
const itemById = (id: string) => previewInventory.find(item => item.id === id)!
const equipmentSlots = ref<XEquipmentSlotState[]>([
  { slot: 'weapon', label: '武器', item: itemById('benlei-sword'), candidates: [itemById('qingfeng-sword'), itemById('chiye-saber')] },
  { slot: 'armor', label: '防具', item: itemById('yunshui-robe'), candidates: [itemById('xuantie-battlecoat'), itemById('liuli-armor')] },
  { slot: 'accessory1', label: '饰品一', item: itemById('biluoyu-pendant'), candidates: [itemById('tianlei-ring'), itemById('yuehua-hairpin')] },
  { slot: 'accessory2', label: '饰品二', candidates: [itemById('huangquan-bell'), itemById('suyue-lantern')] }
])
const characterStats: XCharacterStat[] = [
  { key: 'hp', label: '气血', value: '1,230', bonus: '90', tone: 'jade' },
  { key: 'mp', label: '灵力', value: '680', bonus: '42', tone: 'stone' },
  { key: 'atk', label: '攻击', value: '186', bonus: '54', tone: 'gold' },
  { key: 'def', label: '防御', value: '129', bonus: '38', tone: 'jade' }
]
const upgradeMaterials: XUpgradeMaterial[] = [
  { ...itemById('thunder-ore'), id: 'thunder-ore', label: itemById('thunder-ore').name, owned: 6, required: 3, tone: 'stone' },
  { ...itemById('spirit-stone'), id: 'spirit-stone', label: itemById('spirit-stone').name, owned: 860, required: 240, tone: 'gold' },
  { ...itemById('cloud-silk'), id: 'cloud-silk', label: itemById('cloud-silk').name, owned: 1, required: 2, tone: 'jade' }
]

const iconItems: Array<{ icon: XIconName; label: string }> = [
  { icon: 'cultivation', label: '修炼' },
  { icon: 'pill', label: '丹药' },
  { icon: 'sword', label: '装备' },
  { icon: 'armor', label: '防具' },
  { icon: 'jade', label: '玉佩' },
  { icon: 'scroll', label: '功法' },
  { icon: 'spirit-stone', label: '灵石' },
  { icon: 'herb', label: '材料' },
  { icon: 'alchemy', label: '炼丹' },
  { icon: 'forge', label: '炼器' },
  { icon: 'sect', label: '宗门' },
  { icon: 'map', label: '地图' }
]

function setNotice(value: string) {
  notice.value = `${value} · 已触发`
}

function handleTabSelect(item: XTabItem) {
  setNotice(`切换至${item.label}`)
}

function handleItemEquip(item: XItem) { setNotice(`选择装备 ${item.name}`) }
function handleItemUse(item: XItem) { setNotice(`使用 ${item.name}`) }
function handleEquip(payload: { item: XItem; slot: XEquipmentSlotState['slot'] }) {
  const target = equipmentSlots.value.find(slot => slot.slot === payload.slot)
  if (!target) return
  const old = target.item
  target.item = payload.item
  target.candidates = target.candidates?.filter(item => item.id !== payload.item.id) || []
  if (old && !target.candidates.some(item => item.id === old.id)) target.candidates.unshift(old)
  setNotice(`已装备 ${payload.item.name}`)
}
function handleUnequip(slot: XEquipmentSlotState['slot']) {
  const target = equipmentSlots.value.find(item => item.slot === slot)
  if (!target?.item) return
  target.candidates = [...(target.candidates || []), target.item]
  target.item = undefined
  setNotice(`已卸下${target.label}`)
}
function handleUpgrade(item: XItem) { setNotice(`炼器升级 ${item.name}`) }

function confirmCultivation() {
  dialogOpen.value = false
  setNotice('闭关修炼')
}

onMounted(async () => {
  await loadTheme('default')
})
</script>

<style scoped>
.showcase {
  min-height: 100vh;
  color: #355957;
  background:
    radial-gradient(circle at 8% 0%, rgba(255, 224, 157, 0.22), transparent 26%),
    radial-gradient(circle at 92% 5%, rgba(126, 193, 174, 0.18), transparent 30%),
    linear-gradient(180deg, #f8fff8 0%, #edf8f2 52%, #e5f0eb 100%);
}

.showcase-header,
.showcase-main,
.showcase-footer {
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
}

.showcase-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.4rem 0 1.1rem;
}

.brand-lockup,
.header-meta,
.brand-lockup,
.section-heading,
.button-row,
.header-command,
.tone-button,
.inline-action,
.showcase-footer {
  display: flex;
  align-items: center;
}

.brand-lockup { gap: 0.72rem; }
.brand-mark {
  display: grid;
  place-items: center;
  width: 2.65rem;
  height: 2.65rem;
  border: 1px solid rgba(184, 143, 63, 0.32);
  border-radius: 0.85rem;
  background: rgba(255, 252, 237, 0.72);
  color: #ae7c2c;
  box-shadow: 0 0.4rem 1rem rgba(90, 131, 119, 0.12);
}

.eyebrow,
.sample-label {
  color: rgba(66, 102, 96, 0.62);
  font-size: 0.66rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

h1,
h2,
p { margin: 0; }
h1 { color: #345d5a; font-size: 1.2rem; line-height: 1.1; }
h2 { color: #345c59; font-size: 1.22rem; line-height: 1.2; }

.header-meta { gap: 0.55rem; }
.version-chip {
  padding: 0.38rem 0.6rem;
  border: 1px solid rgba(110, 155, 144, 0.18);
  border-radius: 999px;
  color: rgba(66, 102, 96, 0.7);
  font-size: 0.63rem;
  letter-spacing: 0.08em;
}

.header-command,
.inline-action,
.dialog-button {
  gap: 0.35rem;
  border: 1px solid rgba(145, 110, 45, 0.25);
  border-radius: 999px;
  background: rgba(255, 252, 238, 0.76);
  color: #8d6427;
  cursor: pointer;
}

.header-command { padding: 0.52rem 0.78rem; font-size: 0.72rem; }
.showcase-main { display: grid; gap: 1.55rem; padding-bottom: 2rem; }

.intro-band {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.35rem 0 0.2rem;
}

.intro-band h2 { max-width: 32rem; margin-top: 0.42rem; font-size: clamp(1.45rem, 3vw, 2.1rem); }
.intro-band p { margin-top: 0.5rem; color: rgba(56, 91, 87, 0.68); font-size: 0.82rem; }
.intro-stamp { display: grid; grid-template-columns: auto auto; align-items: center; gap: 0.45rem; color: #8c672d; font-size: 0.68rem; line-height: 1.25; text-align: center; }

.showcase-section { display: grid; gap: 0.85rem; }
.section-heading { justify-content: space-between; gap: 1rem; }
.section-heading > div { display: grid; gap: 0.24rem; }
.section-note { color: rgba(67, 101, 96, 0.56); font-size: 0.68rem; }

.action-grid,
.hud-grid,
.shell-grid,
.notice-grid { display: grid; gap: 0.85rem; }
.action-grid { grid-template-columns: minmax(0, 1.5fr) minmax(15rem, 1fr); }
.action-column { display: grid; gap: 0.55rem; min-width: 0; }
.button-row { flex-wrap: wrap; gap: 0.72rem; align-items: flex-start; }
.button-row :deep(.x-button) { flex: 1 1 12rem; }
.button-stack { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.55rem; }
.tone-button { justify-content: center; gap: 0.35rem; min-height: 3rem; padding: 0.5rem 0.7rem; border: 1px solid; border-radius: 0.8rem; font-size: 0.72rem; cursor: pointer; }
.tone-button--jade { border-color: rgba(108, 169, 149, 0.34); background: rgba(232, 248, 240, 0.84); color: #4d8a7b; }
.tone-button--gold { border-color: rgba(197, 153, 66, 0.34); background: rgba(255, 248, 223, 0.88); color: #a27225; }
.tone-button--rose { border-color: rgba(185, 107, 121, 0.28); background: rgba(252, 237, 239, 0.8); color: #9c6070; }
.tone-button:disabled { opacity: 0.5; cursor: not-allowed; }

.hud-grid { grid-template-columns: 1fr; align-items: center; }
.hud-progress { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .85rem; }
.navigation-demo { display: grid; gap: .52rem; width: min(100%, 34rem); margin-inline: auto; }
.navigation-demo__state { color: rgba(67, 101, 96, .58); font-size: .66rem; text-align: center; }

.mobile-components-grid { display: grid; grid-template-columns: minmax(16rem, .9fr) minmax(18rem, 1.2fr) auto; align-items: center; gap: .85rem; }
.task-stack { display: grid; gap: .55rem; min-width: 0; }
.item-system-grid { display: grid; grid-template-columns: minmax(28rem, 1.1fr) minmax(24rem, .9fr); gap: .85rem; align-items: start; }
.item-system-stack { display: grid; gap: .85rem; min-width: 0; }
.avatar-samples { display: flex; gap: .55rem; align-items: center; }
.avatar-placeholder { display: grid; place-items: center; width: 100%; height: 100%; color: currentColor; font-family: var(--font-game, serif); font-size: 1.35rem; }

.icon-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 0.6rem; }
.icon-tile { display: grid; justify-items: center; gap: 0.28rem; padding: 0.72rem 0.3rem 0.6rem; border: 1px solid rgba(114, 157, 146, 0.16); border-radius: 0.86rem; background: rgba(255, 255, 250, 0.5); color: #456d68; font-size: 0.7rem; }
.icon-tile small { color: rgba(67, 102, 96, 0.46); font-size: 0.56rem; }
.icon-tile__frame { display: grid; place-items: center; width: 2.9rem; height: 2.9rem; border: 1px solid rgba(190, 148, 63, 0.3); border-radius: 50%; background: linear-gradient(145deg, rgba(251, 252, 237, 0.96), rgba(214, 237, 224, 0.72)); color: #629b89; }

.shell-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
.shell-grid :deep(.x-card), .shell-grid :deep(.x-panel) { max-width: 100%; }
.shell-grid :deep(.x-card__title) { display: flex; align-items: center; gap: 0.45rem; }
.shell-grid :deep(.x-card__body) { display: grid; gap: 0.9rem; font-size: 0.82rem; line-height: 1.55; }
.panel-stat { display: grid; justify-items: center; gap: 0.45rem; color: #5c9a89; }
.panel-stat strong { color: #365d5a; font-size: 2.7rem; line-height: 0.95; }
.panel-stat span { color: rgba(63, 96, 92, 0.68); font-size: 0.75rem; }
.panel-announcement-copy { display: grid; justify-items: center; gap: 0.48rem; color: #365d5a; text-align: center; }
.panel-announcement-copy strong { color: #8c6327; font-size: 1.25rem; }
.panel-announcement-copy span { color: rgba(62, 96, 91, 0.72); font-size: 0.78rem; }
.panel-announcement-copy :deep(.x-button) { margin-top: 0.3rem; }
.shell-grid :deep(.x-panel:last-child) { grid-column: 1 / -1; justify-self: center; }

.notice-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.inline-action { padding: 0.42rem 0.65rem; font-size: 0.68rem; }

.showcase-footer { justify-content: space-between; gap: 1rem; padding: 0.85rem 0 1.3rem; border-top: 1px solid rgba(107, 148, 139, 0.14); color: rgba(66, 101, 96, 0.54); font-size: 0.66rem; }

.dialog-copy { display: grid; justify-items: center; gap: 0.65rem; text-align: center; }
.dialog-icon { display: grid; place-items: center; width: 4rem; height: 4rem; border: 1px solid rgba(190, 148, 63, 0.3); border-radius: 50%; background: rgba(255, 248, 220, 0.75); color: #ac7a29; }
.dialog-copy strong { color: #8d6427; font-size: 1.05rem; }
.dialog-copy p { color: rgba(54, 87, 83, 0.72); font-size: 0.78rem; line-height: 1.55; }
.dialog-copy :deep(.x-progress) { margin-top: 0.3rem; text-align: left; }
.dialog-button { padding: 0.58rem 0.82rem; font-size: 0.72rem; }
.dialog-button--quiet { border-color: rgba(109, 150, 143, 0.2); background: rgba(240, 248, 244, 0.76); color: #557873; }
.dialog-button--primary { border-color: rgba(185, 140, 54, 0.34); background: linear-gradient(180deg, #fff7dd, #f5e5ba); color: #8d6427; }

@media (max-width: 760px) {
  .showcase-header, .showcase-main, .showcase-footer { width: min(100% - 1.1rem, 44rem); }
  .showcase-header { align-items: flex-start; }
  .header-meta { flex-direction: column; align-items: flex-end; }
  .version-chip { display: none; }
  .intro-band { align-items: flex-start; }
  .intro-stamp { display: none; }
  .action-grid, .notice-grid, .mobile-components-grid, .item-system-grid { grid-template-columns: 1fr; }
  .avatar-samples { justify-content: center; }
  .hud-progress { grid-template-columns: 1fr; }
  .icon-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .shell-grid { grid-template-columns: 1fr; }
  .shell-grid :deep(.x-panel:last-child) { grid-column: auto; }
  .button-stack { grid-template-columns: 1fr; }
  .button-row { display: grid; grid-template-columns: 1fr; width: 100%; }
  .button-row :deep(.x-button) { width: 100% !important; min-width: 0; }
  .section-note { display: none; }
}
</style>
