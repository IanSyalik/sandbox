<script lang="ts">
  import { run } from 'svelte/legacy';

  import {navigate} from 'src/i18n'
  import {user} from 'src/stores/auth'
  interface Props {
    children?: import('svelte').Snippet;
  }

  let { children }: Props = $props();

  run(() => {
    if (!$user) navigate('login', {state: {from: location.pathname}, replace: true})
  });
</script>

{#if $user}
  {@render children?.()}
{/if}
