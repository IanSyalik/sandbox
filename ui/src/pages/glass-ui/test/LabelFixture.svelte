<script lang="ts">
  // Test fixture: a glass button whose label the test changes.
  import GlassButton from '../GlassButton.svelte'

  let {label}: {label: string} = $props()
</script>

<GlassButton>{label}</GlassButton>
