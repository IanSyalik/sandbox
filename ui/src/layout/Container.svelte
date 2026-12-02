<script lang="ts">
  interface Props {
    width?: string;
    children?: import('svelte').Snippet;
    class?: string;
  }

  let { width = 'normal', children, class: className = '' }: Props = $props();

  const widthClass = $derived( width == 'narrow' ? 'max-w-4xl' : width == 'full' ? '' : 'max-w-(--breakpoint-2xl)')
</script>

<div class="mx-auto px-4 sm:px-6 w-full {widthClass} {className}">
  {@render children?.()}
</div>
