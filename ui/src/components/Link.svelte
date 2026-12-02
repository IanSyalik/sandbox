<script lang="ts">
  import type {Snippet} from 'svelte'
  import type {HTMLAnchorAttributes} from 'svelte/elements'
  import {navigate, path} from 'src/i18n'

  interface Props extends HTMLAnchorAttributes {
    to: string
    label?: string
    children?: Snippet
    /** rendered right after the link */
    suffix?: Snippet
  }

  let {to, target, label = '', class: className = 'text-link', children, suffix, ...rest}: Props = $props()

  function clicked(e: Event) {
    if (target) return
    e.preventDefault()
    navigate(to)
  }
</script>

<a href={path(to)} onclick={clicked} {target} {...rest} class={className}>
  {@render children?.()}
  <span>{label}</span>
</a>{@render suffix?.()}
