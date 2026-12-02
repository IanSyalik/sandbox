<script lang="ts">
  import {t} from 'src/i18n'
  interface Props {
    [key: string]: any
  }

  let { ...props }: Props = $props();
</script>

<img class="{props.class || 'h-7'}" src="/img/logo.png" title={t.title} alt="Codeborne logo">
