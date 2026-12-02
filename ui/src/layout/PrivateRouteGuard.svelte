<script lang="ts">
  import {navigate} from 'src/i18n'
  import {user} from 'src/stores/auth'
  interface Props {
    children?: import('svelte').Snippet;
  }

  let { children }: Props = $props();

  $effect.pre(() => {
    if (!$user) navigate('login', {state: {from: location.pathname}, replace: true})
  })
</script>

{#if $user}
  {@render children?.()}
{/if}
