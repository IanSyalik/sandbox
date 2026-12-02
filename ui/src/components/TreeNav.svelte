<script>
  import TreeNav from './TreeNav.svelte';
  import { preventDefault } from 'svelte/legacy';

  import {slide} from 'svelte/transition'
  import TreeNavLink from 'src/components/TreeNavLink.svelte'
  import Icon from 'src/icons/Icon.svelte'

  /**
   * @typedef {Object} Props
   * @property {boolean} [expanded]
   * @property {any} label
   * @property {any} children
   */

  /** @type {Props} */
  let { expanded = $bindable(false), label, children } = $props();

  function toggle() {
    expanded = !expanded
  }
</script>

<div>
  <a href={'#'}
     class:expanded
     onclick={preventDefault(toggle)}
     class="flex items-center rounded-sm hover:bg-neutral-50 py-1 font-semibold"
  >
    <div class="transition-all duration-200 {expanded ? 'rotate-90' : 'rotate-0'}">
      <Icon name="chevron-right" />
    </div>
    <span>{label}</span>
  </a>

  {#if expanded}
    <ul transition:slide={{duration: 100}}>
      {#each children as child}
        <li>
          {#if child.children}
            <TreeNav {...child}/>
          {:else}
            <TreeNavLink {...child}/>
          {/if}
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style lang="postcss">
  @reference "./../global.css";

  ul {
    @apply px-3 py-0 my-0;
  }

  li {
    @apply ml-1;
  }
</style>
