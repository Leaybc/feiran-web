<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  Building2,
  ChevronRight,
  Factory,
  Handshake,
  Layers3,
  Mail,
  Menu,
  PackageCheck,
  PenTool,
  Phone,
  Sparkles,
  Truck,
  X,
} from 'lucide-vue-next'

const menuOpen = ref(false)
const activeCase = ref('all')
const activePartner = ref('政企与公共文化客户')
const activeSection = ref('')
const scrollProgress = ref(0)
const scrolled = ref(false)
const showFloating = ref(false)

const navItems = [
  { label: '服务', href: '#services' },
  { label: '流程', href: '#process' },
  { label: '案例', href: '#cases' },
  { label: '优势', href: '#advantages' },
  { label: '联系', href: '#contact' },
]

const stats = [
  { value: 'TOP1', label: '徽商龙头企业合作覆盖率' },
  { value: '100+', label: '服务高校与企业客户' },
  { value: '50+', label: '覆盖产品品类' },
  { value: '24h', label: '工作日服务响应' },
]

const services = [
  {
    icon: Sparkles,
    title: '专项策划',
    kicker: '场景先行',
    text: '围绕毕业季、开学季、樱花季、端午、中秋、校庆、司庆和主题大会，提炼文化主题与产品组合。',
  },
  {
    icon: PenTool,
    title: '多元化设计',
    kicker: '风格成系',
    text: '覆盖线条风格、全景手绘、色块组合与在地文化表达，让视觉能持续延展到真实产品。',
  },
  {
    icon: Factory,
    title: '供应链落地',
    kicker: '自营 + 联营',
    text: '联动本册、礼盒、杯壶、文具、金属工艺、帆布包、箱包、服装等成熟工厂，兼顾成本、工艺与品控。',
  },
  {
    icon: Layers3,
    title: '数字化服务',
    kicker: '项目透明',
    text: '从需求、方案、打样、量产到物流售后建立统一节奏，让企业采购和活动负责人更容易掌握进度。',
  },
]

const process = [
  { icon: BadgeCheck, step: '01', title: '策划', text: '品牌洞察、场景定义、礼赠策略与预算拆解' },
  { icon: PenTool, step: '02', title: '设计', text: '视觉设计、产品设计、包装设计与系列化延展' },
  { icon: Boxes, step: '03', title: '打样', text: '实物打样、工艺确认、材质校准与成本复核' },
  { icon: PackageCheck, step: '04', title: '生产', text: '批量生产、过程抽检、节点汇报与质量管理' },
  { icon: Truck, step: '05', title: '交付', text: '物流配送、分批到货、售后响应与复盘迭代' },
]

const filters = [
  { id: 'all', label: '全部' },
  { id: 'campus', label: '高校文创' },
  { id: 'brand', label: '企业礼品' },
  { id: 'culture', label: '文化空间' },
]

const cases = [
  {
    category: 'campus',
    title: '苏大风物打卡精装小方本',
    desc: '把校园风物转译为日常书写用品，形成可收藏、可传播的校园记忆。',
    image: '/images/suda-kit.png',
  },
  {
    category: 'campus',
    title: '中科大樱花季系列',
    desc: '围绕樱花季节点开发徽章、明信片和场景周边，让限定内容延长传播周期。',
    image: '/images/hero-suda-cherry.png',
  },
  {
    category: 'brand',
    title: '奇瑞股份定制礼盒',
    desc: '将企业品牌资产、商务礼赠场景与实用产品组合成更完整的交付方案。',
    image: '/images/chery-gift.png',
  },
  {
    category: 'brand',
    title: '晶合股份科技礼品',
    desc: '以科技感视觉和办公场景为核心，打造适合会议、拜访与员工关怀的组合。',
    image: '/images/tech-kit.png',
  },
  {
    category: 'culture',
    title: '新华书店文化衍生品',
    desc: '围绕书店空间、阅读活动和城市文化，构建可陈列、可零售的产品系列。',
    image: '/images/bookstore-area.png',
  },
  {
    category: 'culture',
    title: '产品展厅选品体系',
    desc: '通过真实样品墙和组合展示，让客户在沟通初期就能判断材质、工艺和预算。',
    image: '/images/showroom-products.png',
  },
]

const advantages = [
  { title: '专属项目经理', text: '每个项目设置统一沟通窗口，减少多方传递造成的信息损耗。' },
  { title: '周报机制', text: '按周同步进度、风险和下一步计划，让采购和活动节点更可控。' },
  { title: '多轮审核', text: '设计方案、样品、工艺和量产节点逐级确认，确保最终结果一致。' },
  { title: '长期主义运营', text: '围绕节日限定、季节限定和新品迭代，让 IP 与品牌内容保持活力。' },
]

const partnerGroups = [
  {
    icon: Building2,
    name: '政企与公共文化客户',
    desc: '适合城市文化宣传、活动伴手礼、单位礼赠和公共文化空间的文创开发。',
    items: ['安徽交控', '皖新传媒', '合肥市新华书店', '安徽省图书馆'],
  },
  {
    icon: Factory,
    name: '企业品牌客户',
    desc: '适合客户拜访、企业年会、员工福利、展会活动和品牌周边定制。',
    items: ['奇瑞汽车', '江淮汽车', '联宝科技', '晶合集成'],
  },
  {
    icon: Sparkles,
    name: '高校文创客户',
    desc: '适合校庆、毕业季、开学季、校园 IP、院系活动和校友纪念礼品。',
    items: ['中国科学技术大学', '武汉大学', '新疆大学', '中南大学'],
  },
]

const activePartnerGroup = computed(
  () => partnerGroups.find((group) => group.name === activePartner.value) || partnerGroups[0],
)

function isCaseVisible(caseItem) {
  return activeCase.value === 'all' || caseItem.category === activeCase.value
}

function closeMenu() {
  menuOpen.value = false
}

function handleScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = scrollHeight > 0 ? Math.min(100, (scrollTop / scrollHeight) * 100) : 0
  scrolled.value = scrollTop > 12
  showFloating.value = scrollTop > 540

  let current = null
  navItems.forEach((item) => {
    const section = document.querySelector(item.href)
    if (section && section.getBoundingClientRect().top <= 160) {
      current = section
    }
  })

  activeSection.value = current ? `#${current.id}` : ''
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -80px 0px' },
  )

  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header :class="['site-header', { 'is-scrolled': scrolled }]">
    <div class="scroll-progress" :style="{ width: `${scrollProgress}%` }" aria-hidden="true"></div>
    <a class="brand" href="#top" aria-label="返回首页" @click="closeMenu">
      <img src="/images/feiran-logo-cropped.png" alt="合肥飞然信息科技有限公司 Logo" />
      <span>FEIRAN</span>
    </a>

    <nav :class="['nav', { 'is-open': menuOpen }]" aria-label="主导航">
      <a
        v-for="item in navItems"
        :key="item.href"
        :href="item.href"
        :class="{ active: activeSection === item.href }"
        @click="closeMenu"
      >
        {{ item.label }}
      </a>
    </nav>
    <button v-if="menuOpen" class="menu-scrim" type="button" aria-label="关闭菜单" @click="closeMenu"></button>

    <a class="header-action" href="#contact">
      <span>预约咨询</span>
      <ArrowUpRight :size="16" />
    </a>

    <button class="menu-button" type="button" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
      <Menu v-if="!menuOpen" :size="22" />
      <X v-else :size="22" />
    </button>
  </header>

  <main id="top">
    <section class="hero">
      <div class="hero-media">
        <img
          src="/images/hero-suda-cherry.png"
          alt="合肥飞然文创礼品定制 · 苏州大学樱花季校园文创系列"
          fetchpriority="high"
        />
      </div>
      <div class="hero-content" data-reveal>
        <p class="eyebrow">以文造物 · 为域赋新</p>
        <h1>合肥飞然信息科技有限公司</h1>
        <p class="hero-copy">
          安徽首家全链路礼品定制解决方案服务商，为政企礼品、高校文创、企业文化 IP、在地文旅与公益 IP
          提供从策划到交付的一站式文创服务。
        </p>
        <div class="hero-actions">
          <a class="primary-link" href="#services">
            查看服务
            <ChevronRight :size="18" />
          </a>
          <a class="secondary-link" href="#cases">精选案例</a>
        </div>
        <div class="hero-proof" aria-label="服务承诺">
          <span><BadgeCheck :size="16" /> 一站式全案服务</span>
          <span><PackageCheck :size="16" /> 打样量产全程品控</span>
          <span><Handshake :size="16" /> 长期顾问式陪跑</span>
        </div>
      </div>
    </section>

    <section class="stat-strip" aria-label="核心数据">
      <div v-for="item in stats" :key="item.label" class="stat-item">
        <strong>{{ item.value }}</strong>
        <span>{{ item.label }}</span>
      </div>
    </section>

    <section class="section intro-section" data-reveal>
      <div class="section-heading wide">
        <p class="eyebrow">Company</p>
        <h2>不止于定制产品，更是把文化内容做成可交付的品牌资产。</h2>
      </div>
      <div class="intro-grid">
        <p>
          飞然以「专项策划 + 多元创意设计 + 全自控供应链品控 + 全生命周期顾问服务」形成闭环能力，解决行业中设计与落地脱节、创意与品控失衡的问题。
        </p>
        <p>
          服务覆盖安徽交控、皖新传媒、奇瑞汽车、江淮汽车、联宝科技、晶合集成等知名企业，以及中国科学技术大学、武汉大学、新疆大学、中南大学等高校客户。
        </p>
      </div>
    </section>

    <section id="services" class="section services-section">
      <div class="section-heading" data-reveal>
        <p class="eyebrow">Service Matrix</p>
        <h2>四项能力，连接创意、工艺和交付。</h2>
      </div>

      <div class="service-grid">
        <article v-for="item in services" :key="item.title" class="service-card" data-reveal>
          <component :is="item.icon" :size="28" />
          <span>{{ item.kicker }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </section>

    <section class="feature-band">
      <div class="feature-copy" data-reveal>
        <p class="eyebrow">Showroom</p>
        <h2>用真实样品缩短决策距离。</h2>
        <p>
          展厅陈列高校文创、企业商务、IP 衍生品、节日礼盒等品类。客户可以现场判断手感、工艺、包装结构与预算区间，再进入方案深化。
        </p>
      </div>
      <div class="feature-image" data-reveal>
        <img src="/images/display-wall.png" alt="飞然文创产品展示墙" loading="lazy" />
      </div>
    </section>

    <section id="process" class="section process-section">
      <div class="section-heading" data-reveal>
        <p class="eyebrow">Workflow</p>
        <h2>从策划到交付，一个团队全程负责。</h2>
      </div>

      <div class="process-list">
        <article v-for="item in process" :key="item.step" class="process-item" data-reveal>
          <span class="process-step">{{ item.step }}</span>
          <component :is="item.icon" :size="26" />
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </section>

    <section id="cases" class="section cases-section">
      <div class="section-heading" data-reveal>
        <p class="eyebrow">Selected Works</p>
        <h2>让产品成为故事的载体。</h2>
      </div>

      <div class="case-filters" data-reveal>
        <button
          v-for="filter in filters"
          :key="filter.id"
          type="button"
          :class="{ active: activeCase === filter.id }"
          :aria-pressed="activeCase === filter.id"
          @click="activeCase = filter.id"
        >
          {{ filter.label }}
        </button>
      </div>

      <div class="case-grid">
        <article
          v-for="item in cases"
          :key="item.title"
          :class="['case-card', { 'is-hidden': !isCaseVisible(item) }]"
        >
          <img :src="item.image" :alt="item.title" loading="eager" decoding="async" />
          <div>
            <span>{{ filters.find((filter) => filter.id === item.category)?.label }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </div>
        </article>
      </div>
    </section>

    <section id="advantages" class="section advantage-section">
      <div class="section-heading" data-reveal>
        <p class="eyebrow">Delivery Standard</p>
        <h2>交付即品控，每个环节都有标准。</h2>
      </div>

      <div class="advantage-layout">
        <div class="advantage-image" data-reveal>
          <img src="/images/supplier-table.png" alt="文创供应链样品桌" loading="lazy" />
        </div>
        <div class="advantage-list">
          <article v-for="item in advantages" :key="item.title" data-reveal>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="partners-section" aria-label="合作客户">
      <div class="partners-head" data-reveal>
        <p class="eyebrow">Partners</p>
        <h2>这些客户，选择飞然一起做文创礼品。</h2>
        <p>
          我们服务过企业、高校和公共文化机构，经验覆盖节庆礼盒、活动物料、校园文创、品牌周边和文化空间衍生品。
        </p>
      </div>

      <div class="partner-console" data-reveal>
        <div class="partner-tabs" role="tablist" aria-label="合作客户分类">
          <button
            v-for="group in partnerGroups"
            :key="group.name"
            type="button"
            role="tab"
            :aria-selected="activePartner === group.name"
            :class="{ active: activePartner === group.name }"
            @click="activePartner = group.name"
            @mouseenter="activePartner = group.name"
          >
            <component :is="group.icon" :size="20" />
            <span>{{ group.name }}</span>
          </button>
        </div>

        <div class="partner-preview" role="tabpanel">
          <div class="partner-preview-head">
            <div>
              <component :is="activePartnerGroup.icon" :size="22" />
              <span>当前客户类型</span>
            </div>
            <strong>100+</strong>
          </div>
          <h3>{{ activePartnerGroup.name }}</h3>
          <p>{{ activePartnerGroup.desc }}</p>
          <div class="partner-tags">
            <span v-for="partner in activePartnerGroup.items" :key="partner">{{ partner }}</span>
          </div>
          <div class="partner-metrics" aria-label="合作能力指标">
            <span>需求梳理</span>
            <span>创意设计</span>
            <span>打样生产</span>
            <span>交付售后</span>
          </div>
        </div>
      </div>
    </section>

    <section id="contact" class="contact-section">
      <div class="contact-visual" data-reveal>
        <img src="/images/business-gift.png" alt="商务礼品套装" loading="lazy" />
      </div>
      <div class="contact-copy" data-reveal>
        <p class="eyebrow">Start a Project</p>
        <h2>把下一次活动、礼赠或 IP 更新做成可沉淀的内容资产。</h2>
        <p>从初步需求到正式方案，飞然可以先协助梳理预算、场景、人群和交付周期。</p>
        <div class="contact-card">
          <div>
            <Phone :size="18" />
            <span>153 9507 0871（徐健）</span>
          </div>
          <div>
            <Building2 :size="18" />
            <span>合肥市瑶海区和平路与郎溪路交口 互联宝地徽园 B3栋110室</span>
          </div>
          <div>
            <Mail :size="18" />
            <span>企业文创、商务礼品、高校文创、节庆礼盒定制咨询</span>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div>
      <img src="/images/feiran-logo-cropped.png" alt="合肥飞然信息科技有限公司" />
      <p>创意赋能文化，匠心铸就品质。</p>
    </div>
    <div class="footer-links">
      <a href="#services">服务</a>
      <a href="#process">流程</a>
      <a href="#cases">案例</a>
      <a href="#contact">联系</a>
    </div>
    <p class="copyright">© 2026 合肥飞然信息科技有限公司</p>
  </footer>

  <div class="floating-actions" aria-label="快速操作">
    <a href="#contact" aria-label="联系飞然">
      <Phone :size="18" />
    </a>
    <button v-show="showFloating" type="button" aria-label="回到顶部" @click="scrollToTop">
      <ArrowUp :size="18" />
    </button>
  </div>
</template>
