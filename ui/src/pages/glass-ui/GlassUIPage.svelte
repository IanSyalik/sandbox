<script lang="ts">
  // Glass UI — a playground for liquid glass in Svelte. Self-contained: everything it uses lives
  // in this folder (the engine in ./lib is Liquid Glass UI's, MIT).
  import GlassButton from './GlassButton.svelte'
  import GlassCard from './GlassCard.svelte'
  import GlassCheckbox from './GlassCheckbox.svelte'
  import GlassSlider from './GlassSlider.svelte'
  import GlassSwitch from './GlassSwitch.svelte'
  import GlassTabs from './GlassTabs.svelte'
  import {setGlassTempo, type GlassTempo} from './lib/engine'

  const home = import.meta.env.BASE_URL

  let deployed = $state(false)
  async function deploy() {
    deployed = false
    await new Promise(resolve => setTimeout(resolve, 1500))
    deployed = true
  }

  let liked = $state(false)

  type Range = 'day' | 'week' | 'month' | 'year'
  let range = $state<Range>('week')
  const ranges = [
    {value: 'day', label: 'День'},
    {value: 'week', label: 'Неделя'},
    {value: 'month', label: 'Месяц'},
    {value: 'year', label: 'Год'}
  ] as const
  const steps: Record<Range, {total: string, bars: number[]}> = {
    day: {total: '8 412', bars: [2, 1, 4, 6, 3, 8, 5]},
    week: {total: '52 340', bars: [6, 8, 5, 9, 7, 4, 8]},
    month: {total: '231 905', bars: [7, 6, 8, 8, 5, 9, 7]},
    year: {total: '2 804 117', bars: [5, 6, 7, 9, 8, 7, 6]}
  }

  let view = $state<'list' | 'grid'>('grid')

  // One set of settings, shown on a light panel and a dark one.
  const settings = $state({notify: true, airplane: false, remember: true, agree: false, volume: 60, brightness: 35})

  // The page's tempo: every label that changes comes in at it (a button's own `tempo` would win).
  let tempo = $state<GlassTempo>('default')
  function toggleTempo() {
    tempo = tempo === 'quick' ? 'default' : 'quick'
    setGlassTempo(tempo)
  }
  $effect(() => () => setGlassTempo('default'))
</script>

<svelte:head>
  <title>Glass UI</title>
</svelte:head>

{#snippet arrow()}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>
{/snippet}

{#snippet heart()}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10Z"/>
  </svg>
{/snippet}

{#snippet heartFilled()}
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10Z"/>
  </svg>
{/snippet}

{#snippet list()}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
    <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>
  </svg>
{/snippet}

{#snippet grid()}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/>
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>
  </svg>
{/snippet}

{#snippet volumeLow()}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
    <path d="M11 5 6 9H2.5v6H6l5 4V5Z"/>
  </svg>
{/snippet}

{#snippet volumeHigh()}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M11 5 6 9H2.5v6H6l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>
  </svg>
{/snippet}

{#snippet panel(theme: 'light' | 'dark')}
  <div class="panel panel-{theme}" data-theme={theme}>
    <p class="panel-title">{theme === 'light' ? 'Светлая тема' : 'Тёмная тема'}</p>
    <GlassSwitch label="Уведомления" description="Звук и баннеры" bind:checked={settings.notify}/>
    <GlassSwitch label="Авиарежим" color="#ff9f0a" bind:checked={settings.airplane}/>
    <GlassCheckbox label="Запомнить устройство" bind:checked={settings.remember}/>
    <GlassCheckbox label="Согласен с условиями" shape="circle" color="#30d158" bind:checked={settings.agree}/>
    <GlassSlider label="Громкость" startIcon={volumeLow} endIcon={volumeHigh} bind:value={settings.volume}/>
    <GlassSlider label="Яркость" size="lg" color="#ff9f0a" bind:value={settings.brightness}/>
  </div>
{/snippet}

{#snippet play()}
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/>
  </svg>
{/snippet}

<main id="main" class="glass-page">
  <header class="top">
    <a class="back" href={home}>← Sandbox</a>
    <span class="brand">Glass<b>UI</b></span>
  </header>

  <section class="intro">
    <p class="eyebrow">Svelte · WebGL2</p>
    <h1>Glass UI</h1>
    <p class="lead">
      Кнопки из жидкого стекла: преломляют то, что под ними, разбухают под курсором и пружинят.
      Наведи, нажми, зажми и потяни.
    </p>
    <div class="intro-actions">
      <GlassButton size="sm" onclick={toggleTempo} aria-pressed={tempo === 'quick'}>
        {tempo === 'quick' ? 'Темп: быстрый' : 'Темп: обычный'}
      </GlassButton>
      <span class="hint">Смена надписи — по буквам из размытия. Быстрый темп: 250 мс вместо 400.</span>
    </div>
  </section>

  <section class="stage stage-color">
    <span class="backword" aria-hidden="true">LIQUID</span>
    <div class="stage-body">
      <span class="label">Clear</span>
      <div class="row">
        <GlassButton size="xl" tint={0.15} icon={play} iconPosition="start">Play</GlassButton>
        <GlassButton size="lg" tint={0.15} icon={arrow}>Get started</GlassButton>
        <GlassButton size="lg" tint={0.15} href="https://liquidglass.onemorethink.dev/docs" target="_blank" rel="noreferrer">
          Docs ↗
        </GlassButton>
      </div>
    </div>
  </section>

  <section class="stage stage-light">
    <span class="backword dark" aria-hidden="true">GLASS</span>
    <div class="stage-body">
      <span class="label dark">Tinted</span>
      <div class="row">
        <GlassButton material="tinted" color="#0a84ff" size="lg">Сохранить</GlassButton>
        <GlassButton material="tinted" color="#111111" size="lg" icon={arrow}>Купить</GlassButton>
        <GlassButton material="tinted" color="#ff375f" size="lg" onclick={deploy}>
          {deployed ? 'Готово ✓' : 'Deploy'}
        </GlassButton>
        <GlassButton material="tinted" color="#bf5af2" size="lg" iconPosition="start"
                     icon={liked ? heartFilled : heart} onclick={() => (liked = !liked)} aria-pressed={liked}>
          {liked ? 'В избранном' : 'Нравится'}
        </GlassButton>
      </div>
    </div>
  </section>

  <section class="stage stage-stripes">
    <div class="stage-body">
      <span class="label">Sizes</span>
      <div class="row">
        <GlassButton size="sm" tint={0.25}>Small</GlassButton>
        <GlassButton size="md" tint={0.25}>Medium</GlassButton>
        <GlassButton size="lg" tint={0.25}>Large</GlassButton>
        <GlassButton size="xl" tint={0.25}>Extra</GlassButton>
        <GlassButton size="lg" tint={0.25} radius="14px">Corners</GlassButton>
      </div>
    </div>
  </section>

  <section class="stage stage-dark">
    <span class="backword" aria-hidden="true">FROST</span>
    <div class="stage-body">
      <span class="label">Card</span>
      <div class="row cards">
        <GlassCard class="player">
          <p class="np-eyebrow">Сейчас играет</p>
          <p class="np-title">Liquid Days</p>
          <p class="np-sub">Glass Ensemble · 3:42</p>
          <div class="progress" aria-hidden="true"><span></span></div>
          <GlassButton material="tinted" color="#ff375f" icon={play} iconPosition="start">Слушать</GlassButton>
        </GlassCard>
        <GlassCard material="tinted" color="#0a84ff" class="weather">
          <p class="np-eyebrow">Таллин</p>
          <p class="degrees">12°</p>
          <p class="np-sub">Облачно, ветер 5 м/с</p>
        </GlassCard>
      </div>
    </div>
  </section>

  <section class="stage stage-light">
    <div class="stage-body">
      <span class="label dark">Tabs</span>
      <div class="tabs-demo">
        <GlassTabs aria-label="Период" options={ranges} bind:value={range}/>
        <div class="steps">
          <span class="steps-total">{steps[range].total}</span>
          <span class="steps-unit">шагов</span>
        </div>
        <div class="bars" aria-hidden="true">
          {#each steps[range].bars as bar, i (i)}<span style:height="{bar * 10}%"></span>{/each}
        </div>
        <GlassTabs aria-label="Вид" bind:value={view} options={[
          {value: 'list', icon: list, 'aria-label': 'Списком'},
          {value: 'grid', icon: grid, 'aria-label': 'Плиткой'}
        ]}/>
      </div>
    </div>
  </section>

  <section class="stage stage-controls">
    <div class="stage-body">
      <span class="label dark">Controls</span>
      <div class="row panels">
        {@render panel('light')}
        {@render panel('dark')}
      </div>
    </div>
  </section>

  <footer class="credits">
    Движок стекла —
    <a href="https://github.com/bilalgursen/liquid-glass" target="_blank" rel="noreferrer">Liquid Glass UI</a>
    by Bilal Gürşen (MIT), перенесён на Svelte без изменений шейдеров.
  </footer>
</main>

<style>
  .glass-page {
    min-height: 100svh;
    background: #0b0b0d;
    color: #f5f5f7;
    font-family: 'Inter', system-ui, sans-serif;
  }

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.25rem clamp(1rem, 4vw, 3rem);
  }

  .back {
    color: #a1a1aa;
    font-size: 0.9rem;
    text-decoration: none;
  }

  .back:hover { color: #fff; }

  .brand {
    font-size: 1.1rem;
    letter-spacing: -0.02em;
  }

  .intro {
    padding: clamp(2rem, 8vw, 5rem) clamp(1rem, 4vw, 3rem) clamp(2rem, 5vw, 3rem);
    max-width: 48rem;
  }

  .eyebrow {
    margin: 0 0 0.75rem;
    font-family: ui-monospace, monospace;
    font-size: 0.8rem;
    color: #a1a1aa;
  }

  .intro-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1rem;
    margin-top: 1.75rem;
  }

  .hint {
    font-size: 0.85rem;
    color: #8e8e93;
  }

  h1 {
    margin: 0;
    font-size: clamp(3rem, 10vw, 6rem);
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.04em;
  }

  .lead {
    margin: 1.25rem 0 0;
    font-size: 1.1rem;
    line-height: 1.6;
    color: #c7c7cc;
  }

  /* ---- stages: full-bleed backdrops the glass bends ---- */
  .stage {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    place-items: center;
    min-height: 70svh;
    padding: 3rem 1rem;
    overflow: hidden;
  }

  .stage-body {
    display: contents;
  }

  .row {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }

  .label {
    position: absolute;
    top: 1.25rem;
    left: clamp(1rem, 4vw, 3rem);
    font-family: ui-monospace, monospace;
    font-size: 0.75rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgb(255 255 255 / 0.8);
  }

  .label.dark { color: rgb(0 0 0 / 0.55); }

  .backword {
    position: absolute;
    inset: 50% auto auto 50%;
    transform: translate(-50%, -50%);
    font-size: clamp(6rem, 26vw, 22rem);
    font-weight: 900;
    letter-spacing: -0.06em;
    line-height: 1;
    color: rgb(255 255 255 / 0.9);
    white-space: nowrap;
    pointer-events: none;
    user-select: none;
  }

  .backword.dark { color: rgb(0 0 0 / 0.85); }

  /* Each stage has a solid colour under its gradients: the glass takes its tone from the nearest
     solid background (white glass on a light one), and the gradients cover it. */
  .stage-color {
    background-color: #fff;
    background-image:
      linear-gradient(rgb(255 255 255 / 0.18) 1px, transparent 1px),
      linear-gradient(90deg, rgb(255 255 255 / 0.18) 1px, transparent 1px),
      radial-gradient(circle at 20% 30%, #ff375f, transparent 45%),
      radial-gradient(circle at 80% 25%, #ffd60a, transparent 45%),
      radial-gradient(circle at 60% 85%, #0a84ff, transparent 50%),
      linear-gradient(135deg, #5e5ce6, #30d158);
    background-size: 40px 40px, 40px 40px, auto, auto, auto, auto;
  }

  .stage-light {
    background:
      radial-gradient(circle at 25% 70%, #ffd6e0, transparent 45%),
      radial-gradient(circle at 75% 30%, #d6e8ff, transparent 45%),
      #f5f5f7;
  }

  .stage-stripes {
    background-color: #fff;
    background-image: repeating-linear-gradient(-45deg, #ff9f0a 0 24px, #ff375f 24px 48px, #bf5af2 48px 72px, #0a84ff 72px 96px);
  }

  .stage-dark {
    background-color: #111114;
    background-image:
      radial-gradient(circle at 25% 35%, #ff375f, transparent 40%),
      radial-gradient(circle at 75% 65%, #0a84ff, transparent 42%),
      radial-gradient(circle at 60% 20%, #ffd60a, transparent 30%);
  }

  .cards { width: 100%; gap: 1.5rem; }

  .cards :global(.player) { width: 18rem; max-width: 100%; padding: 1.5rem; }
  .cards :global(.weather) { width: 13rem; max-width: 100%; padding: 1.5rem; }

  .np-eyebrow {
    margin: 0;
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: 0.7;
  }

  .np-title {
    margin: 0.4rem 0 0;
    font-size: 1.6rem;
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  .np-sub {
    margin: 0.25rem 0 0;
    font-size: 0.9rem;
    opacity: 0.75;
  }

  .degrees {
    margin: 0.25rem 0 0;
    font-size: 3.5rem;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.04em;
  }

  .progress {
    height: 4px;
    margin: 1.1rem 0 1.25rem;
    border-radius: 2px;
    background: rgb(128 128 128 / 0.35);
  }

  .progress span {
    display: block;
    width: 38%;
    height: 100%;
    border-radius: inherit;
    background: currentColor;
  }

  .tabs-demo {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    color: #171717;
  }

  .steps {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
  }

  .steps-total {
    font-size: clamp(2.5rem, 9vw, 4rem);
    font-weight: 800;
    letter-spacing: -0.04em;
    font-variant-numeric: tabular-nums;
  }

  .steps-unit { color: #737373; }

  .bars {
    display: flex;
    align-items: flex-end;
    gap: 0.5rem;
    height: 6rem;
  }

  .bars span {
    width: 1.75rem;
    border-radius: 6px;
    background: linear-gradient(#ff375f, #bf5af2);
    transition: height 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  @media (prefers-reduced-motion: reduce) {
    .bars span { transition: none; }
  }

  .stage-controls {
    background: linear-gradient(135deg, #f5f5f7, #dcdce4);
  }

  .panels {
    width: 100%;
    gap: 1.5rem;
    align-items: stretch;
  }

  /* The glass of the controls refracts its own drawing over --glass-surface, the panel's colour. */
  .panel {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    width: 20rem;
    max-width: 100%;
    padding: 1.5rem;
    border-radius: 24px;
  }

  .panel-light {
    --glass-surface: #ececf0;
    background: #ececf0;
    box-shadow: 0 10px 30px rgb(0 0 0 / 0.08);
  }

  .panel-dark {
    --glass-surface: #17181c;
    background: #17181c;
    box-shadow: 0 10px 30px rgb(0 0 0 / 0.25);
  }

  .panel-title {
    margin: 0 0 0.25rem;
    font-family: ui-monospace, monospace;
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #8e8e93;
  }

  .credits {
    padding: 2.5rem clamp(1rem, 4vw, 3rem) 3rem;
    font-size: 0.85rem;
    color: #8e8e93;
  }

  .credits a { color: #f5f5f7; }
</style>
