<script lang="ts">
  import NumberField from './NumberField.svelte'
  import {defaultCurrency, formatCurrency} from '../i18n'

  interface Props {
    label?: string | undefined;
    value: number | string | undefined;
    currency?: any;
    [key: string]: any
  }

  let { label = undefined, value = $bindable(), currency = defaultCurrency, ...rest }: Props = $props();
</script>

<NumberField {label} step="any" bind:value unit={formatCurrency(currency)} {...rest}/>
