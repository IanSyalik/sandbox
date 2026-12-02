<script lang="ts">
  import type {Snippet} from 'svelte'

  interface Props {
    label: string
    value?: string | number
    valueClass?: string
    class?: string
    children?: Snippet
  }

  let {label, value, valueClass = '', class: className = '', children}: Props = $props()
</script>

{#if value || children}
  <div class="key-value-pair {className}">
    <p class="key">{label}</p>
    <p class="value {valueClass}">
      {#if value}{value}{:else}{@render children?.()}{/if}
    </p>
  </div>
{/if}

<style lang="postcss">
  @reference "./../global.css";

  .key {
    @apply text-gray-400 text-xs;
  }

  .value {
    @apply font-medium;
  }
</style>
