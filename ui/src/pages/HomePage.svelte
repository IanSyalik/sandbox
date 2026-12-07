<script lang="ts">
  import {navigate, path, t} from 'src/i18n'
  import RabbitLogoText from 'src/pages/rabbit/RabbitLogoText.svelte'
  import weddingPhoto1 from 'src/pages/not-wedding/1.JPG?url'
  import weddingPhoto2 from 'src/pages/not-wedding/2.JPG?url'
  import weddingPhoto3 from 'src/pages/not-wedding/3.jpg?url'
  import rabbitFigure from 'src/pages/rabbit/frames-hd/fly_180.webp?url'

  const weddingPanels = [
    {src: weddingPhoto1, label: '08'},
    {src: weddingPhoto2, label: '08'},
    {src: weddingPhoto3, label: '26'}
  ]

  function go(e: MouseEvent, to: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navigate(to)
  }
</script>

<svelte:head>
  <title>{t.title}</title>
  <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@500;600&family=Rouge+Script&display=swap" rel="stylesheet">
</svelte:head>

<main id="main" class="home">
  <a href={path('not-wedding')} class="card card-wedding" onclick={e => go(e, 'not-wedding')}>
    <div class="wedding-glow" aria-hidden="true"></div>

    <div class="card-top">
      <span class="wedding-eyebrow">08 · 08 · 2026 · Yayaki House</span>
    </div>

    <div class="wedding-names" aria-hidden="true">
      <span class="wedding-gradient">Jaan Jana</span>
      <span class="wedding-gradient wedding-amp">&</span>
    </div>

    <div class="wedding-panels" aria-hidden="true">
      {#each weddingPanels as panel, i}
        <div class="wedding-panel" style="--i: {i - 1}">
          <div class="wedding-photo" style="background-image: url({panel.src})"></div>
          <span class="wedding-panel-label">{panel.label}</span>
        </div>
      {/each}
    </div>

    <div class="card-bottom">
      <div>
        <h2 class="wedding-title wedding-gradient">Save the Date</h2>
        <p class="wedding-text">Приглашение на свадьбу Jaan & Jana</p>
      </div>
      <span class="cta cta-wedding">Открыть <span class="cta-arrow" aria-hidden="true">→</span></span>
    </div>
  </a>

  <a href={path('rabbit')} class="card card-rabbit" onclick={e => go(e, 'rabbit')}>
    <div class="card-top">
      <span class="rabbit-wordmark"><RabbitLogoText size="7rem" title="Rabbit"/></span>
      <span class="rabbit-chip">Edition of 10</span>
    </div>

    <div class="rabbit-stage" aria-hidden="true">
      <div class="rabbit-shadow"></div>
      <img class="rabbit-figure" src={rabbitFigure} alt="" width="1440" height="1440">
    </div>

    <div class="card-bottom">
      <div>
        <span class="rabbit-eyebrow">Drop #1 · Spring 2026</span>
        <h2 class="rabbit-title">Not for everyone.<br>On purpose.</h2>
      </div>
      <span class="cta cta-rabbit">Pre-order <span class="cta-arrow" aria-hidden="true">→</span></span>
    </div>
  </a>

  <a href={path('glass-ui')} class="card card-glass" onclick={e => go(e, 'glass-ui')}>
    <div class="card-top">
      <span class="glass-brand">Glass<b>UI</b></span>
      <span class="glass-chip">WebGL2</span>
    </div>

    <div class="glass-stage" aria-hidden="true">
      <span class="glass-word">LIQUID</span>
      <span class="glass-pill">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>
        Play
      </span>
    </div>

    <div class="card-bottom">
      <div>
        <span class="glass-eyebrow">Svelte · Liquid Glass</span>
        <h2 class="glass-title">Стекло, которое<br>гнёт страницу</h2>
      </div>
      <span class="cta cta-glass">Открыть <span class="cta-arrow" aria-hidden="true">→</span></span>
    </div>
  </a>
</main>

<style>
  .home {
    display: grid;
    grid-template-columns: 1fr;
    min-height: 100svh;
    font-family: 'Inter', system-ui, sans-serif;
  }

  @media (min-width: 1200px) {
    .home {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  /* ---------- shared card frame: edge to edge, no gaps ---------- */
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 92svh;
    padding: clamp(1.25rem, 4vw, 3rem);
    overflow: hidden;
    isolation: isolate;
    text-decoration: none;
    outline: none;
  }

  @media (min-width: 1200px) {
    .card {
      min-height: 100svh;
    }
  }

  .card:focus-visible {
    box-shadow: inset 0 0 0 4px #0066ff;
  }

  .card-top, .card-bottom {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .card-bottom {
    align-items: flex-end;
  }

  /* Narrow cards (a phone, or three columns side by side): the button goes under the text. */
  @media (max-width: 639px), (min-width: 1200px) {
    .card-bottom {
      flex-direction: column;
      align-items: flex-start;
      gap: 1.25rem;
    }
  }

  @media (min-width: 1200px) {
    .wedding-title { font-size: clamp(2.25rem, 3.4vw, 3.25rem); }
    .rabbit-title, .glass-title { font-size: clamp(1.9rem, 2.6vw, 2.6rem); }
  }

  .cta {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 0.6rem;
    padding: 0.8rem 1.1rem 0.8rem 1.4rem;
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    transition: transform 300ms ease;
  }

  .cta-arrow {
    display: inline-grid;
    place-items: center;
    width: 1.6rem;
    height: 1.6rem;
    border-radius: 999px;
    transition: transform 300ms ease;
  }

  .card:hover .cta-arrow, .card:focus-visible .cta-arrow {
    transform: translateX(3px);
  }

  /* ---------- Not Wedding ---------- */
  .card-wedding {
    background: linear-gradient(180deg, var(--color-nw-300) 0%, var(--color-nw-100) 100%);
    color: var(--color-nw-900);
  }

  .wedding-glow {
    position: absolute;
    inset: -20% -10% auto;
    height: 70%;
    border-radius: 999px;
    background: radial-gradient(closest-side, #fff, rgba(255, 255, 255, 0.6), transparent);
    filter: blur(30px);
    z-index: -1;
  }

  .wedding-eyebrow {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--color-nw-700);
  }

  .wedding-gradient {
    color: transparent;
    background-image: linear-gradient(180deg,
      color-mix(in srgb, var(--color-nw-600) 92%, transparent) 0%,
      var(--color-nw-500) 26%,
      var(--color-nw-600) 62%,
      var(--color-nw-700) 100%);
    -webkit-background-clip: text;
    background-clip: text;
  }

  .wedding-names {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: center;
    margin-top: 0.5rem;
    font-family: 'Rouge Script', cursive;
    font-size: clamp(3.5rem, 9vw, 5.5rem);
    line-height: 1;
  }

  .wedding-amp {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-40%, -50%);
    font-size: 1.9em;
    opacity: 0.4;
  }

  .wedding-panels {
    position: relative;
    display: flex;
    justify-content: center;
    gap: clamp(0.5rem, 2vw, 1rem);
    margin: 1.5rem 0;
  }

  .wedding-panel {
    position: relative;
    width: clamp(5.5rem, 14vw, 9rem);
    aspect-ratio: 9 / 20;
    transform: rotate(calc(var(--i) * 5deg)) translateY(calc(var(--i) * var(--i) * 0.75rem));
    transition: transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  @media (min-width: 1024px) {
    .wedding-panel {
      width: clamp(6rem, 9vw, 10rem);
    }
  }

  .card-wedding:hover .wedding-panel, .card-wedding:focus-visible .wedding-panel {
    transform: rotate(calc(var(--i) * 9deg)) translate(calc(var(--i) * 1rem), calc(var(--i) * var(--i) * 1.25rem - 0.5rem));
  }

  .wedding-photo {
    width: 100%;
    height: 100%;
    border-radius: 999px;
    background-size: cover;
    background-position: center;
    box-shadow: 0 24px 48px -24px color-mix(in srgb, var(--color-nw-900) 45%, transparent);
  }

  .wedding-panel-label {
    position: absolute;
    right: -0.25rem;
    bottom: -0.5rem;
    font-family: 'Bodoni Moda', serif;
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    font-weight: 600;
    line-height: 1;
    color: var(--color-nw-50);
    text-shadow: 0 10px 28px color-mix(in srgb, var(--color-nw-900) 30%, transparent);
  }

  .wedding-title {
    margin: 0;
    font-family: 'Bodoni Moda', serif;
    font-size: clamp(2.25rem, 6vw, 3.75rem);
    font-weight: 600;
    line-height: 1;
  }

  .wedding-text {
    margin: 0.5rem 0 0;
    font-size: 0.95rem;
    color: var(--color-nw-800);
  }

  .cta-wedding {
    background: var(--color-nw-800);
    color: var(--color-nw-50);
  }

  .cta-wedding .cta-arrow {
    background: var(--color-nw-50);
    color: var(--color-nw-800);
  }

  /* ---------- Rabbit ---------- */
  .card-rabbit {
    background: #fff;
    color: #0a0a0a;
    border-top: 1px solid #eee;
  }

  @media (min-width: 1200px) {
    .card-rabbit {
      border-top: 0;
      border-left: 1px solid #eee;
    }
  }

  .rabbit-wordmark {
    display: inline-flex;
    line-height: 0;
  }

  .rabbit-chip {
    padding: 0.4rem 0.8rem;
    border: 1px solid #0a0a0a;
    border-radius: 999px;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  .rabbit-stage {
    position: relative;
    flex: 1;
    min-height: 20rem;
    margin: 0.75rem 0;
    pointer-events: none;
  }

  /* the frame is a square with the figure centred in it; scale it to the free height */
  .rabbit-figure {
    position: absolute;
    left: 50%;
    top: 0;
    width: auto;
    height: 100%;
    max-width: none;
    transform: translateX(-50%);
    transition: transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .rabbit-shadow {
    position: absolute;
    left: 50%;
    bottom: 1%;
    width: min(40%, 16rem);
    height: 1.5rem;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(0, 0, 0, 0.18), transparent);
    transform: translateX(-50%);
    transition: transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 600ms;
  }

  .card-rabbit:hover .rabbit-figure, .card-rabbit:focus-visible .rabbit-figure {
    transform: translateX(-50%) translateY(-4%) rotate(-2deg);
  }

  .card-rabbit:hover .rabbit-shadow, .card-rabbit:focus-visible .rabbit-shadow {
    transform: translateX(-50%) scale(0.75);
    opacity: 0.7;
  }

  .rabbit-eyebrow {
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #0066ff;
  }

  .rabbit-title {
    margin: 0;
    font-size: clamp(1.9rem, 5vw, 3rem);
    font-weight: 800;
    line-height: 1.02;
    letter-spacing: -0.03em;
  }

  .cta-rabbit {
    background: #0a0a0a;
    color: #fff;
  }

  .cta-rabbit .cta-arrow {
    background: #fff;
    color: #0a0a0a;
  }

  /* ---------- Glass UI ---------- */
  .card-glass {
    background:
      linear-gradient(rgb(255 255 255 / 0.07) 1px, transparent 1px) 0 0 / 36px 36px,
      linear-gradient(90deg, rgb(255 255 255 / 0.07) 1px, transparent 1px) 0 0 / 36px 36px,
      radial-gradient(circle at 25% 40%, rgb(255 55 95 / 0.75), transparent 40%),
      radial-gradient(circle at 75% 35%, rgb(255 214 10 / 0.6), transparent 40%),
      radial-gradient(circle at 55% 70%, rgb(10 132 255 / 0.75), transparent 45%),
      #0b0b0d;
    color: #f5f5f7;
  }

  .glass-brand {
    font-size: 1.25rem;
    letter-spacing: -0.02em;
  }

  .glass-chip {
    padding: 0.4rem 0.8rem;
    border: 1px solid rgb(255 255 255 / 0.35);
    border-radius: 999px;
    font-family: ui-monospace, monospace;
    font-size: 0.7rem;
    letter-spacing: 0.1em;
  }

  .glass-stage {
    position: relative;
    flex: 1;
    display: grid;
    place-items: center;
    min-height: 16rem;
    margin: 1rem 0;
  }

  .glass-word {
    position: absolute;
    font-size: clamp(5rem, 16vw, 9rem);
    font-weight: 900;
    letter-spacing: -0.06em;
    line-height: 1;
    color: rgb(255 255 255 / 0.92);
  }

  @media (min-width: 1200px) {
    .glass-word {
      font-size: clamp(5rem, 8vw, 9rem);
    }
  }

  /* A CSS stand-in for the glass: the real one (WebGL2) lives on its own page. */
  .glass-pill {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    height: 4rem;
    padding: 0 2rem;
    border-radius: 999px;
    font-size: 1.15rem;
    font-weight: 600;
    color: #fff;
    text-shadow: 0 1px 10px rgb(0 0 0 / 0.45);
    /* Half over the word, so the "glass" visibly sits on something. */
    translate: 0 2.75rem;
    background: linear-gradient(180deg, rgb(255 255 255 / 0.22), rgb(255 255 255 / 0.04));
    border: 1px solid rgb(255 255 255 / 0.55);
    box-shadow: inset 0 1px 1px rgb(255 255 255 / 0.8), inset 0 -8px 18px rgb(0 0 0 / 0.18), 0 18px 40px -12px rgb(0 0 0 / 0.7);
    backdrop-filter: blur(2px) saturate(1.8) brightness(0.8);
    -webkit-backdrop-filter: blur(2px) saturate(1.8) brightness(0.8);
    transition: transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .glass-pill svg {
    width: 1.1rem;
    height: 1.1rem;
  }

  .card-glass:hover .glass-pill, .card-glass:focus-visible .glass-pill {
    transform: scale(1.08);
  }

  .glass-eyebrow {
    display: block;
    margin-bottom: 0.5rem;
    font-family: ui-monospace, monospace;
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #a1a1aa;
  }

  .glass-title {
    margin: 0;
    font-size: clamp(1.9rem, 5vw, 2.75rem);
    font-weight: 800;
    line-height: 1.02;
    letter-spacing: -0.03em;
  }

  .cta-glass {
    background: rgb(255 255 255 / 0.14);
    color: #fff;
    border: 1px solid rgb(255 255 255 / 0.3);
    backdrop-filter: blur(8px);
  }

  .cta-glass .cta-arrow {
    background: #fff;
    color: #0b0b0d;
  }

  @media (prefers-reduced-motion: reduce) {
    .glass-pill {
      transition: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .wedding-panel, .rabbit-figure, .rabbit-shadow, .cta-arrow {
      transition: none;
    }
  }
</style>
