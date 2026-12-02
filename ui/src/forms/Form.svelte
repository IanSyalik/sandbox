<script lang="ts">
  import type {Snippet} from 'svelte'
  import type {HTMLFormAttributes} from 'svelte/elements'

  interface Props extends HTMLFormAttributes {
    submit: (e: SubmitEvent & {currentTarget: EventTarget & HTMLFormElement}) => any
    validated?: boolean
    children?: Snippet
  }

  let {submit, validated = $bindable(false), class: className = 'spaced', children, ...rest}: Props = $props()

  function onsubmit(e: SubmitEvent & {currentTarget: EventTarget & HTMLFormElement}) {
    e.preventDefault()
    submit(e)
  }
</script>

<form oninvalidcapture={() => validated = true} class:validated {onsubmit} class={className} {...rest}>
  {@render children?.()}
</form>

<style lang="postcss" global>
  @reference "./../global.css";

  .validated input:invalid, .validated select:invalid, .validated textarea:invalid, .validated .invalid {
    @apply border-danger-500 ring-danger-500 focus:border-danger-500 focus:ring-danger-500;
  }
</style>
