<!-- @migration-task Error while migrating Svelte code: $$props is used together with named props in a way that cannot be automatically migrated. -->
<script lang="ts">
  export let label: string
  export let value: string|number|undefined = undefined
  export let valueClass = ''
</script>

{#if value || $$slots.default}
  <div class="key-value-pair {$$props.class }">
    <p class="key">{label}</p>
    <p class="value {valueClass}">
      {#if value}{value}{:else}<slot/>{/if}
    </p>
  </div>
{/if}

<style lang="postcss">
  @reference "./../global.css";

  .key {
    @apply text-gray-400 text-xs;
  }

  .value {
    @apply font-medium;
  }
</style>
