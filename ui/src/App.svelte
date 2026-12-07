<script lang="ts">
  import {t} from 'src/i18n'
  import Toasts from './components/Toasts.svelte'
  import NotFoundPage from './layout/NotFoundPage.svelte'
  import HomePage from 'src/pages/HomePage.svelte'
  import NotWeddingPage from 'src/pages/not-wedding/NotWeddingPage.svelte'
  import RabbitPage from 'src/pages/rabbit/RabbitPage.svelte'
  import Spinner from 'src/components/Spinner.svelte'
  import {Route, Router} from 'svelte-routing'

  const routerBasePath = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'
</script>

<svelte:head>
  <title>{t.title}</title>
</svelte:head>

<Toasts/>

<Router basepath={routerBasePath}>
  <div class="App min-h-screen flex flex-col">
    <Route path="/"><HomePage/></Route>
    <Route path="/not-wedding"><NotWeddingPage/></Route>
    <Route path="/rabbit"><RabbitPage/></Route>
    <Route path="/glass-ui">
      {#await import('src/pages/glass-ui/GlassUIPage.svelte') then page}
        <page.default/>
      {/await}
    </Route>
    <Route path="/samples/*path">
      {#snippet children({params})}
        {#await import('src/samples/SamplesPage.svelte')}
          <Spinner/>
        {:then samples}
          <samples.default path={params.path}/>
        {/await}
      {/snippet}
    </Route>
    <Route><NotFoundPage/></Route>
  </div>
</Router>
