<script lang="ts">
  import PrivateRouteGuard from './PrivateRouteGuard.svelte'
  import {Route} from 'svelte-routing'
  import type {Component} from 'svelte'

  interface Props {
    path: string;
    component?: Component | undefined;
    children?: import('svelte').Snippet<[any]>;
  }

  let { path, component = undefined, children }: Props = $props();

  const children_render = $derived(children);
</script>

<Route {path} >
  {#snippet children({ params })}
    <PrivateRouteGuard>
      {@const SvelteComponent = component}
    {#if children_render}{@render children_render({ params, })}{:else}
        <SvelteComponent {...params} />
      {/if}
    </PrivateRouteGuard>
  {/snippet}
</Route>
