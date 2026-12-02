<script lang="ts">
  import RabbitLogoMark from './RabbitLogoMark.svelte'
  import RabbitLogoText from './RabbitLogoText.svelte'

  interface Props {
    size?: string;
    title?: string;
    textScale?: number;
  }

  let { size = '1em', title = 'Rabbit', textScale = 0.85 }: Props = $props();
</script>

<span
  class="rabbit-logo-full"
  role="img"
  aria-label={title}
  style={`width: ${size};`}
>
  <RabbitLogoMark size="100%" title=""/>
  <RabbitLogoText size={`${textScale * 100}%`} title=""/>
</span>

<style>
  .rabbit-logo-full {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    gap: 0.4em;
    line-height: 0;
    color: currentColor;
  }
</style>
