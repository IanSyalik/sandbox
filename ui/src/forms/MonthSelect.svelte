<script lang="ts">
  import {untrack} from 'svelte'
  import SelectField from './SelectField.svelte'
  import {lang} from '../i18n'


  const format = new Intl.DateTimeFormat(lang, {month: 'long'}).format
  interface Props {
    month?: number|string;
    since?: string;
    until?: string;
    yearOption?: string;
    months?: any;
    [key: string]: any
  }

  let {
    month = $bindable(new Date().getMonth()),
    since = $bindable(''),
    until = $bindable(''),
    yearOption = '',
    months = $bindable([...Array(12).keys()].indexBy(m => m, m => format(new Date(2021, m)))),
    ...rest
  }: Props = $props();
  // initial setup only: yearOption is not expected to change
  untrack(() => {
    if (yearOption) months['year'] = yearOption
    setMonth(month as string)
  })

  function setMonth(m: string) {
    let date = new Date()
    date.setDate(1)
    date.setMonth(m == 'year' ? 0 : +m)
    since = date.toLocaleDateString('lt')
    date.setMonth(m == 'year' ? 12 : +m + 1)
    date.setDate(0)
    until = date.toLocaleDateString('lt')
  }
</script>

<SelectField options={months} bind:value={month} onchange={e => setMonth(e.currentTarget.value)} {...rest}/>
