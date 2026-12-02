<script lang="ts">
  interface Props {
    width?: string;
    children?: import('svelte').Snippet;
    [key: string]: any
  }

  let { width = 'normal', children, ...rest }: Props = $props();

  const widthClass = width == 'narrow' ? 'max-w-4xl' : width == 'full' ? '' : 'max-w-(--breakpoint-2xl)'
</script>

<div class="mx-auto px-4 sm:px-6 w-full {widthClass} {rest.class }">
  {@render children?.()}
</div>
