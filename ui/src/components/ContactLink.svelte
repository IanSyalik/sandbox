<script lang="ts">
  import Icon from 'src/icons/Icon.svelte'

  interface Props {
    contact: string | undefined;
    icon?: string;
    [key: string]: any
  }

  let { contact, icon = '', ...rest }: Props = $props();

  let proto = $derived(contact?.includes('@') ? 'mailto' : 'tel')
</script>

{#if contact}
  <span class={icon ? 'flex items-center' : ''}>
    {#if icon}<Icon name={icon} class="mr-2"/>{/if}
    <a href="{proto}:{contact}" {...rest}>{contact.replace('@', '\u200B@')}</a>
  </span>
{/if}
