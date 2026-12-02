<script lang="ts">
  import type {Snippet} from 'svelte'

  interface Props {
    size?: '' | 'sm' | 'xs'
    class?: string
    children?: Snippet
  }

  let {size = '', class: className = '', children}: Props = $props()
</script>

<div class="key-value-list {size} {className}">
  {@render children?.()}
</div>

<style lang="postcss" global>
  @reference "./../global.css";

  .key-value-list .key-value-pair {
    @apply flex justify-between py-1.5 items-center;
  }

  .key-value-list .key-value-pair:not(:first-of-type) {
    @apply rounded-t-none border-t -mt-[1px];
  }

  .key-value-list .key-value-pair .key {
    @apply grow;
  }

  .key-value-list .key-value-pair .key,
  .key-value-list .key-value-pair .value {
    @apply text-base;
  }

  .key-value-list .key-value-pair .icon {
    @apply mr-2;
  }

  .key-value-list.sm .key-value-pair .key,
  .key-value-list.sm .key-value-pair .value {
    @apply text-sm;
  }

  .key-value-list.sm .key-value-pair {
    @apply py-1 text-sm;
  }

  .key-value-list.xs .key-value-pair .key,
  .key-value-list.xs .key-value-pair .value {
    @apply text-xs;
  }

  .key-value-list.xs .key-value-pair {
    @apply py-0.5;
  }

</style>
