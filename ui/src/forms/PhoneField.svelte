<script lang="ts">
  import { run } from 'svelte/legacy';

  import FormField from './FormField.svelte'
  import countries from 'i18n/countries.json'
  import type {CountryCode} from 'src/api/types'

  interface Props {
    label?: string|undefined;
    value?: string;
    required?: boolean;
    countryCode?: string;
    [key: string]: any
  }

  let {
    label = undefined,
    value = $bindable(''),
    required = true,
    countryCode = '',
    ...rest
  }: Props = $props();

  let areaCode = $derived(countries[countryCode as CountryCode]?.phoneAreaCode)
  run(() => {
    if (areaCode && value?.startsWith(areaCode)) value = '+' + value
  });
  let areaPrefix = $derived(areaCode ? '+' + areaCode : '')

  async function onfocus(e: FormEvent) {
    if (!value) {
      value = areaPrefix
      setTimeout(() => e.currentTarget?.setSelectionRange(value.length, value.length))
    }
  }

  function onblur() {
    if (value == areaPrefix) value = ''
  }

  function onpaste(e: ClipboardEvent) {
    e.preventDefault()
    const pasted = (e.clipboardData || e.clipboardData)?.getData('text')
    value = (pasted?.startsWith("+") ? '' : areaPrefix) + pasted
  }
</script>

<FormField type="tel" {onpaste} bind:value {label} {onfocus} {onblur} minlength={10} maxlength={15} {required} {...rest}/>
