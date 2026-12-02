<script lang="ts">
  import {t} from 'src/i18n'
  import RabbitLogoMark from 'src/pages/rabbit/RabbitLogoMark.svelte'

  let {class: className = 'h-7'}: {class?: string} = $props()
</script>

<span class="inline-flex text-gray-900 {className}" title={t.title}>
  <RabbitLogoMark height="100%" title="Rabbit"/>
</span>
