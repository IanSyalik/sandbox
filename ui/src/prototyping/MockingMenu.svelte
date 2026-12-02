<script lang="ts">
  import Icon from 'src/icons/Icon.svelte'


  interface Props {
    position?: 'right' | 'bottom-right';
    title?: string;
    icon?: string;
    children?: import('svelte').Snippet;
  }

  let {
    position = 'right',
    title = '',
    icon = 'settings-automation',
    children
  }: Props = $props();
</script>

<div class="fixed z-50 transition ease-in-out
          opacity-60 hover:opacity-100
          {position}
">
  <div class="grid gap-2 p-3 rounded-l shadow-lg bg-white">
    {#if icon}
      <div>
        <Icon name={icon} class="text-muted"/>
      </div>
    {/if}
    {#if title}
      <strong>{title}</strong>
    {/if}
    {@render children?.()}
  </div>
</div>

<style lang="postcss">
  @reference "./../global.css";

  .right > div {
    @apply -translate-y-1/2;
  }

  .bottom-right {
    @apply right-0 bottom-0 mx-6;
  }
</style>
