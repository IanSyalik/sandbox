<script lang="ts">
  import { preventDefault } from 'svelte/legacy';

  import {onMount, tick} from 'svelte'

  import withLovePhoto from './with love.JPG?url'
  import dressCodeSwatch1 from './colors/IMG_6229.JPG?url'
  import dressCodeSwatch2 from './colors/IMG_6230.JPG?url'
  import dressCodeSwatch3 from './colors/IMG_6231.JPG?url'
  import dressCodeSwatch4 from './colors/IMG_6232.JPG?url'
  import dressCodeSwatch5 from './colors/IMG_6233.JPG?url'
  import dressCodeSwatch6 from './colors/IMG_6234.JPG?url'
  import heroPanelPhoto1 from './1.JPG?url'
  import heroPanelPhoto2 from './2.JPG?url'
  import heroPanelPhoto3 from './3.jpg?url'
  import NotWeddingHeroNamesDate from './NotWeddingHeroNamesDate.svelte'
  import NotWeddingNavLogo from './NotWeddingNavLogo.svelte'
  import NotWeddingLocation from './NotWeddingLocation.svelte'
  import NotWeddingTimeline from './NotWeddingTimeline.svelte'

  type NavItem = {
    href: string,
    label: string,
  }

  type HeroPanelImage = {
    src: string,
    label: string,
  }

  const event = {
    title: 'Jaan & Jana Wedding',
    location: 'Yayaki House, Narva mnt 7, 2 этаж',
    description: 'Свадебный день Jaan & Jana.',
    localStart: '20260808T140000',
    localEnd: '20260808T235900',
    googleStartUtc: '20260808T110000Z'
  }

  function escapeIcs(value: string) {
    return value
      .replace(/\\/g, '\\\\')
      .replace(/\n/g, '\\n')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;')
  }

  function downloadCalendarEvent() {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Sandbox//Wedding Page//EN',
      'BEGIN:VEVENT',
      'UID:jaan-jana-wedding@sandbox',
      `DTSTAMP:${event.googleStartUtc}`,
      `DTSTART:${event.localStart}`,
      `DTEND:${event.localEnd}`,
      `SUMMARY:${escapeIcs(event.title)}`,
      `LOCATION:${escapeIcs(event.location)}`,
      `DESCRIPTION:${escapeIcs(event.description)}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n')

    const blob = new Blob([ics], {type: 'text/calendar;charset=utf-8'})
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'jaan-jana-wedding.ics'
    link.click()

    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const navItems: NavItem[] = [
    {href: '#location', label: 'Локация'},
    {href: '#dress-code', label: 'Дресс-код'},
    {href: '#day', label: 'Свадебный день'},
    {href: '#love', label: 'Пожелания'}
  ]
  const dressCodeSwatches = [
    dressCodeSwatch1,
    dressCodeSwatch2,
    dressCodeSwatch3,
    dressCodeSwatch4,
    dressCodeSwatch5,
    dressCodeSwatch6
  ]
  const heroPanelImages: HeroPanelImage[] = [
    {src: heroPanelPhoto1, label: '08'},
    {src: heroPanelPhoto2, label: '08'},
    {src: heroPanelPhoto3, label: '26'}
  ]

  let isMobileNavOpen = $state(false)
  let isNavButtonVisible = $state(false)
  let dressCodeSectionElement: HTMLElement | null = $state(null)
  let isDressCodeVisible = $state(false)

  function toggleMobileNav() {
    isMobileNavOpen = !isMobileNavOpen
  }

  function closeMobileNav() {
    isMobileNavOpen = false
  }

  async function scrollToSection(sectionId: string) {
    closeMobileNav()

    await tick()
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)))

    const sectionElement = document.getElementById(sectionId)

    if (!sectionElement) {
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const navElement = document.querySelector('.site-nav')
    const navHeight = navElement instanceof HTMLElement ? navElement.getBoundingClientRect().height : 0
    const top = window.scrollY + sectionElement.getBoundingClientRect().top - navHeight - 12

    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })

    window.history.replaceState(window.history.state, '', `#${sectionId}`)
  }

  onMount(() => {
    const targetSection = document.getElementById('location')
    const navElement = document.querySelector('.site-nav')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!targetSection || !navElement) {
      return
    }

    let dressCodeObserver: IntersectionObserver | null = null

    const updateNavButtonVisibility = () => {
      const navHeight = navElement.getBoundingClientRect().height
      isNavButtonVisible = targetSection.getBoundingClientRect().top <= navHeight
    }

    if (dressCodeSectionElement) {
      if (reduceMotion) {
        isDressCodeVisible = true
      } else {
        dressCodeObserver = new IntersectionObserver(
          (entries) => {
            const [entry] = entries

            if (entry?.isIntersecting) {
              isDressCodeVisible = true
              dressCodeObserver?.disconnect()
            }
          },
          {
            threshold: 0.22
          }
        )

        dressCodeObserver.observe(dressCodeSectionElement)
      }
    }

    updateNavButtonVisibility()
    window.addEventListener('scroll', updateNavButtonVisibility, {passive: true})
    window.addEventListener('resize', updateNavButtonVisibility)

    return () => {
      dressCodeObserver?.disconnect()
      window.removeEventListener('scroll', updateNavButtonVisibility)
      window.removeEventListener('resize', updateNavButtonVisibility)
    }
  })
</script>

<svelte:head>
  <title>Jaan & Jana</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
  <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&family=Rouge+Script&display=swap" rel="stylesheet">
</svelte:head>

<main id="main" tabindex="-1" class="page-main">
  <nav class="site-nav">
    <div class="nw-page-inner site-nav-inner">
      <div class="site-nav-start">
        <a
          href="#hero"
          class="site-nav-logo-link"
          aria-label="Jaan and Jana — back to top"
          onclick={preventDefault(() => scrollToSection('hero'))}
        >
          <NotWeddingNavLogo/>
        </a>

        <div class="site-nav-links">
          {#each navItems as item}
            <a
              href={item.href}
              class="nav-link"
              onclick={preventDefault(() => scrollToSection(item.href.slice(1)))}
            >
              {item.label}
            </a>
          {/each}
        </div>
      </div>

      <button
        type="button"
        class="nw-button nw-button-small nw-button-primary site-nav-button"
        class:site-nav-button--visible={isNavButtonVisible}
        onclick={() => {
        closeMobileNav()
        downloadCalendarEvent()
        }}
      >
        Добавить в календарь
      </button>

      <button
        type="button"
        class="site-nav-toggle"
        aria-expanded={isMobileNavOpen}
        aria-controls="mobile-nav-menu"
        aria-label={isMobileNavOpen ? 'Закрыть меню' : 'Открыть меню'}
        onclick={toggleMobileNav}
      >
        <span
          class="site-nav-toggle-line site-nav-toggle-line--top"
          class:site-nav-toggle-line--top-open={isMobileNavOpen}
        ></span>
        <span
          class="site-nav-toggle-line"
          class:site-nav-toggle-line--middle-open={isMobileNavOpen}
        ></span>
        <span
          class="site-nav-toggle-line site-nav-toggle-line--bottom"
          class:site-nav-toggle-line--bottom-open={isMobileNavOpen}
        ></span>
      </button>
    </div>

    {#if isMobileNavOpen}
      <div id="mobile-nav-menu" class="nw-page-inner site-nav-mobile-menu">
        {#each navItems as item}
          <a
            href={item.href}
            class="site-nav-mobile-link"
            onclick={preventDefault(() => scrollToSection(item.href.slice(1)))}
          >
            {item.label}
          </a>
        {/each}
      </div>
    {/if}
  </nav>

  <section id="hero" class="hero-section !pb-8 sm:pb-5">
    <div class="hero-glow"></div>
    <div class="hero-names-shell">
      <NotWeddingHeroNamesDate containerClass="pb-1.5 -mt-6 lg:mt-0"/>
    </div>
    <div class="hero-shell">
      <div class="hero-gallery">
        <h1 class="hero-title">
          <span>Save</span>
          <span>the</span>
          <span>Date</span>
        </h1>
        {#each heroPanelImages as heroPanelImage, index}
          <div class="hero-panel-frame" style={`--hero-panel-delay: ${(1120 + index * 180)}ms;`}>
            <div class="hero-panel-label hero-panel-label--color">{heroPanelImage.label}</div>
            <div
              class="hero-panel relative"
              style={`--hero-panel-image: url(${heroPanelImage.src});`}
            >
              <div class="hero-panel-label hero-panel-label--white">{heroPanelImage.label}</div>
            </div>
          </div>
        {/each}
      </div>
    </div>
    <div class="hero-copy">
      <h3 class="hero-copy-title">Мы будем счастливы разделить с вами
        этот день.</h3>
      <p class="hero-copy-text">
        Дорогие гости, совсем скоро наступит день, который станет началом нашей новой главы — нашей семьи.
        Мы будем счастливы видеть вас рядом, разделить эмоции, смех и любовь этого особенного дня.
      </p>
      <div class="hero-copy-actions">
        <button type="button" class="nw-button nw-button-primary" onclick={downloadCalendarEvent}>Добавить в календарь
        </button>
        <a
          href="#day"
          class="nw-button nw-button-secondary"
          onclick={preventDefault(() => scrollToSection('day'))}
        >
          Программа
        </a>
      </div>
    </div>
  </section>

  <NotWeddingLocation/>

  <section id="dress-code" class="nw-section" bind:this={dressCodeSectionElement}>
    <div class="nw-page-inner dress-code-shell">
      <div class="dress-code-copy">
        <h2 class="nw-section-title">Dress Code</h2>
        <p class="nw-body-text">
          Мы будем рады видеть девушек в нарядах в нежных пастельных оттенках, а мужчин в классике.
        </p>
      </div>

      <div
        class="dress-code-swatches"
        class:dress-code-swatches--visible={isDressCodeVisible}
        aria-label="Палитра дресс-кода"
      >
        {#each dressCodeSwatches as swatch, index}
          <span
            aria-hidden="true"
            class="dress-code-swatch"
            style={`background-image: url(${swatch}); --dress-code-delay: ${index * 140}ms;`}
          ></span>
        {/each}
      </div>
    </div>
  </section>

  <NotWeddingTimeline/>

  <section
    id="love"
    class="nw-section love-section relative overflow-hidden lg:py-20 p-0"
    style={`--love-photo: url(${withLovePhoto});`}
  >
    <div class="nw-page-inner relative flex min-h-[50rem] items-center justify-center">
      <div class="nw-glass-card flex w-full max-w-[36rem] flex-col gap-3 rounded-[1.75rem] text-center">
        <h2 class="nw-section-title mb-0">With Love</h2>
        <p class="text-xl font-['Bodoni_Moda']">Мы очень ценим ваше внимание и заботу.</p>
        <p>
          И будем очень благодарны, если вы обойдетесь без подарков в виде картин и предметов декора.
          Если вы хотите порадовать нас, приятным и удобным вариантом станет конверт.
        </p>
        <p>
          Ваши тёплые слова и поздравления мы с радостью примем, когда соберёмся вместе после ЗАГСа.
        </p>
        <p>
          Если захотите присоединиться к нам в ЗАГСе, пожалуйста, приходите не менее чем за 15 минут до начала
          церемонии.
        </p>
        <p>Самое главное для нас — это ваше присутствие и разделённая с нами радость
          этого дня.</p>
      </div>
    </div>
  </section>

  <footer class="nw-section nw-footer">
    <div class="nw-page-inner">
      <p class="nw-footer-label">Tallinn 2026</p>
    </div>
  </footer>

</main>

<style lang="postcss">
  @reference "./../../global.css";

  :global(:root) {
    --nw-hero-motion-scale: 2.5;
  }

  @media (prefers-reduced-motion: no-preference) {
    :global(html) {
      scroll-behavior: smooth;
    }

    .hero-names-shell {
      opacity: 0;
      transform: translateY(1.5rem);
      animation:
        nw-fade-rise
        calc(420ms * var(--nw-hero-motion-scale))
        ease-out
        calc(120ms * var(--nw-hero-motion-scale))
        forwards;
    }

    .hero-title {
      opacity: 0;
      transform: translateY(1.5rem);
      animation:
        nw-fade-rise
        calc(620ms * var(--nw-hero-motion-scale))
        ease-out
        calc(240ms * var(--nw-hero-motion-scale))
        forwards;
    }

    .hero-panel-frame {
      opacity: 0;
      transform: translateY(1.5rem) scale(0.96);
      animation:
        nw-pill-rise
        calc(520ms * var(--nw-hero-motion-scale))
        ease-out
        var(--hero-panel-delay)
        forwards;
    }

    .hero-copy {
      opacity: 0;
      transform: translateY(1.5rem);
      animation:
        nw-fade-rise
        calc(720ms * var(--nw-hero-motion-scale))
        ease-out
        calc(480ms + (468ms * var(--nw-hero-motion-scale)))
        forwards;
    }
  }

  @keyframes nw-fade-rise {
    0% {
      opacity: 0;
      transform: translateY(1rem);
    }

    20% {
      opacity: 0;
      transform: translateY(1rem);
    }

    70% {
      transform: translateY(0);
    }

    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes nw-pill-rise {
    0% {
      opacity: 0;
      transform: translateY(1.5rem) scale(0.96);
    }

    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .page-main {
    @apply bg-nw-200 text-nw-900 font-['Inter'];
  }

  .site-nav {
    @apply sticky top-0 z-20 backdrop-blur-[14px];
    background: color-mix(in srgb, var(--color-nw-200) 88%, transparent);
  }

  .site-nav-inner {
    @apply flex items-center justify-between gap-4 py-4;
  }

  .site-nav-start {
    @apply flex min-w-0 flex-1 items-center gap-4;
  }

  .site-nav-logo-link {
    @apply shrink-0 no-underline text-nw-900 transition-opacity duration-150;
  }

  .site-nav-logo-link:hover,
  .site-nav-logo-link:focus-visible {
    @apply opacity-85;
  }

  .site-nav-links {
    @apply hidden min-w-0 flex-1 flex-wrap items-center gap-x-5 gap-y-2 lg:flex;
  }

  .site-nav-button {
    @apply shrink-0 opacity-0 transition-opacity duration-300 pointer-events-none;
  }

  .site-nav-button--visible {
    @apply opacity-100 pointer-events-auto;
  }

  .site-nav-toggle {
    @apply relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-nw-700/20 bg-nw-50/70 text-nw-900 backdrop-blur-sm transition-colors duration-200 lg:hidden;
  }

  .site-nav-toggle-line {
    @apply absolute h-px w-5 bg-current transition-all duration-200;
  }

  .site-nav-toggle-line--top {
    transform: translateY(-0.35rem);
  }

  .site-nav-toggle-line--bottom {
    transform: translateY(0.35rem);
  }

  .site-nav-toggle-line--top-open {
    transform: rotate(45deg) !important;
  }

  .site-nav-toggle-line--middle-open {
    opacity: 0;
  }

  .site-nav-toggle-line--bottom-open {
    transform: rotate(-45deg) !important;
  }

  .site-nav-mobile-menu {
    @apply flex flex-col gap-2 pb-4 lg:hidden;
  }

  .site-nav-mobile-link {
    @apply nw-font-nav rounded-[1.1rem] border border-nw-700/12 bg-nw-50/72 px-4 py-3 text-nw-900 backdrop-blur-sm transition-colors duration-150;
  }

  .nav-link {
    @apply nw-font-nav text-nw-800 transition-colors duration-150;
  }

  .nav-link:hover,
  .nav-link:focus-visible {
    @apply text-nw-900;
  }

  .hero-section {
    @apply relative flex min-h-[calc(100svh-4.5rem)] flex-col gap-8 overflow-hidden px-4 py-5 justify-center lg:gap-6 bg-gradient-to-b from-nw-300 to-nw-100;
  }

  .hero-glow {
    @apply pointer-events-none absolute inset-x-0 top-[-18%] mx-auto h-[36rem] w-[min(92vw,68rem)] rounded-full blur-3xl
    bg-radial from-white via-white to-transparent opacity-60;
  }

  .hero-shell {
    @apply relative mx-auto flex w-full max-w-[1200px] flex-col justify-center;
  }

  .hero-gallery {
    @apply grid w-full grid-cols-3 items-stretch gap-2 lg:flex lg:flex-row lg:gap-10;
  }

  .hero-title {
    @apply flex lg:flex-col justify-center lg:justify-start gap-x-3 col-span-3 pb-6 text-center text-transparent lg:pt-5 lg:pb-4 lg:pr-6 lg:text-left;
    background-image: linear-gradient(
      180deg,
      color-mix(in srgb, var(--color-nw-600) 92%, transparent) 0%,
      var(--color-nw-500) 26%,
      var(--color-nw-600) 62%,
      var(--color-nw-700) 100%
    );
    -webkit-background-clip: text;
    background-clip: text;
  }

  h1.hero-title {
    @apply font-['Bodoni_Moda'] text-[2.8rem] leading-[0.92] uppercase whitespace-normal lg:py-2 lg:whitespace-pre-line lg:tracking-[-0.04em] lg:text-[8rem] lg:leading-[1.1];
  }

  .hero-panel-frame {
    @apply relative h-[20rem] min-w-0 flex-none lg:flex lg:h-auto lg:min-h-[29rem] lg:flex-1;
  }

  .hero-panel {
    @apply flex h-full w-full flex-1 overflow-hidden rounded-t-full rounded-b-full bg-cover bg-center bg-no-repeat;
    background-image: linear-gradient(
      180deg,
      color-mix(in srgb, var(--color-nw-50) 8%, transparent) 0%,
      color-mix(in srgb, var(--color-nw-50) 2%, transparent) 40%,
      color-mix(in srgb, var(--color-nw-900) 8%, transparent) 100%
    ),
    var(--hero-panel-image);
  }

  .hero-panel-label {
    @apply nw-font-hero-panel-label absolute bottom-0 right-0 -mb-0.5 -mr-0.5 text-right lg:-mb-1 lg:-mr-1;
  }

  .hero-panel-label--color {
    @apply text-transparent;
    background-image: linear-gradient(
      180deg,
      color-mix(in srgb, var(--color-nw-600) 92%, transparent) 0%,
      var(--color-nw-500) 26%,
      var(--color-nw-600) 62%,
      var(--color-nw-700) 100%
    );
    -webkit-background-clip: text;
    background-clip: text;
  }

  .hero-panel-label--white {
    @apply text-nw-50;
    text-shadow: 0 10px 28px color-mix(in srgb, var(--color-nw-900) 22%, transparent);
  }

  .hero-copy {
    @apply mx-auto flex min-w-0 max-w-[38rem] flex-col items-center justify-center gap-4 text-center lg:max-w-[60rem] lg:gap-3;
  }

  .hero-copy-title {
    @apply nw-font-hero-copy-title text-nw-900;
  }

  .hero-copy-text {
    @apply max-w-[32rem] pb-1 text-center text-nw-800 lg:pb-4;
  }

  .hero-copy-actions {
    @apply flex w-full flex-col items-stretch gap-2 lg:w-auto lg:flex-row lg:items-center lg:gap-4;
  }

  .hero-copy-actions :global(.nw-button) {
    @apply w-full lg:w-auto;
  }

  .dress-code-shell {
    @apply flex flex-col items-center gap-6 text-center lg:gap-8;
  }

  .dress-code-copy {
    @apply w-full max-w-[42rem];
  }

  .dress-code-swatches {
    @apply flex w-full flex-wrap items-center justify-center gap-[0.9rem];
  }

  @media (prefers-reduced-motion: no-preference) {
    .dress-code-swatches--visible .dress-code-swatch {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .dress-code-swatch {
    @apply inline-block h-[5.25rem] w-[5.25rem] rounded-full bg-cover bg-center bg-no-repeat;
    border: 1px solid color-mix(in srgb, var(--color-nw-800) 14%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--color-nw-50) 25%, transparent);
  }

  @media (prefers-reduced-motion: no-preference) {
    .dress-code-swatch {
      opacity: 0;
      transform: translateY(1rem) scale(0.94);
      transition:
        opacity 720ms ease-out var(--dress-code-delay),
        transform 720ms ease-out var(--dress-code-delay);
    }
  }

  .love-section {
    background-image: linear-gradient(
      180deg,
      color-mix(in srgb, var(--color-nw-50) 18%, transparent) 0%,
      color-mix(in srgb, var(--color-nw-50) 10%, transparent) 30%,
      color-mix(in srgb, var(--color-nw-900) 28%, transparent) 100%
    ),
    var(--love-photo);
    background-position: 50% 50%;
    background-size: cover;
  }

  .nw-footer {
    @apply bg-nw-900 py-3 lg:py-4;
  }

  .nw-footer-label {
    @apply m-0 text-center font-['Bodoni_Moda'] text-[0.75rem] uppercase tracking-[0.18em] text-nw-300;
  }

  :global(body) {
    margin: 0;
  }
</style>
