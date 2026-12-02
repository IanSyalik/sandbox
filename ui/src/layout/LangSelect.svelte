<script lang="ts">
  import {lang, langs, rememberLang} from 'src/i18n'
  import SelectField from 'src/forms/SelectField.svelte'

  interface Props {
    location?: Location
    class?: string
  }

  let {location = window.location, class: className = ''}: Props = $props()

  async function onchange(e: Event & {currentTarget: HTMLSelectElement}) {
    const newLang = e.currentTarget.value
    rememberLang(newLang)
    location.href = location.pathname.replace(new RegExp(`^/${lang}(/|$)`), `/${newLang}$1`)
  }
</script>

<SelectField class="lang {className}" value={lang} options={langs.indexBy(l => l, l => l)} {onchange}/>
