<script lang="ts">
  import {t} from 'src/i18n'
  import Container from 'src/layout/Container.svelte'
  import Header from 'src/layout/Header.svelte'

  interface Props {
    title?: string;
    width?: string;
    header?: import('svelte').Snippet;
    children?: import('svelte').Snippet;
  }

  let {
    title = '',
    width = 'normal',
    header,
    children
  }: Props = $props();
</script>

<svelte:head>
  {#if title}
    <title>{t.title} - {title}</title>
  {/if}
</svelte:head>

<div class="min-h-screen relative bg-gray-50">

  <Container {width}>
    <Header/>

    {#if title}
      <div class="mb-6 flex justify-between items-center">
        <h1 class="text-3xl font-extrabold flex gap-6">{title}</h1>
        {@render header?.()}
      </div>
    {/if}

    {@render children?.()}
  </Container>
</div>
