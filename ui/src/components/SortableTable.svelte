<script lang="ts" generics="T extends Record<string, any>">
  import type {Snippet} from 'svelte'
  import {dt, t} from 'src/i18n'
  import Spinner from 'src/components/Spinner.svelte'
  import {debounce} from 'src/shared/debounce'

  type Column = keyof T | '' | false | undefined
  type Field = Column | ((item: T) => any)

  interface Props {
    id?: string
    items: T[] | undefined
    labels?: Record<string, any>
    columns: (Column | [string, Field])[]
    rightAlignFrom?: keyof T | number
    rightAlign?: (Column | string)[]
    sortedBy?: Field
    asc?: number
    renderMax?: number
    class?: string
    /** custom row rendering; defaults to one cell per column */
    children?: Snippet<[{item: T, i: number}]>
    thead?: Snippet
    tfoot?: Snippet
  }

  let {
    id,
    items = $bindable(),
    labels = {},
    columns,
    rightAlignFrom,
    rightAlign = [],
    sortedBy = $bindable(),
    asc = $bindable(1),
    renderMax = $bindable(100),
    class: className = '',
    children,
    thead,
    tfoot
  }: Props = $props()

  let fields = $derived(columns.map(c => c instanceof Array ? c[1] ?? c[0] : c) as Field[])
  let columnLabels = $derived(columns.map(c => c instanceof Array ? c[0] : c) as (string|undefined)[])
  let rightAligned = $derived(rightAlignFrom
    ? columnLabels.slice(typeof rightAlignFrom == 'number' ? rightAlignFrom : fields.indexOf(rightAlignFrom))
    : rightAlign)
  let rightAlignIndices = $derived(new Set(rightAligned.map(c => columnLabels.indexOf(c as string))))

  function get(item: T, by: Field) {
    const v = by instanceof Function ? by(item) : by && item[by]
    return v?.toLowerCase ? v.toLowerCase() : v
  }

  function sortBy(array: T[], by: Field) {
    if (sortedBy === by) asc = -asc; else asc = 1
    sortedBy = by
    return array.sort((a, b) => {
      const bya = get(a, by), byb = get(b, by)
      if (bya === byb) return 0
      else if (bya > byb) return asc
      else return -asc
    })
  }

  function findScrollParent(el: HTMLElement | null): HTMLElement {
    if (!el) return document.documentElement
    const overflow = el.computedStyleMap?.().get('overflow-y')
    return overflow == 'auto' || overflow == 'scroll' ? el : findScrollParent(el.parentElement)
  }

  let scrollable: HTMLElement | undefined = $state()
  function renderMoreOnScroll(el: HTMLElement) {
    const container = findScrollParent(el)
    scrollable = container

    const onScroll = debounce(() => {
        if (!items || renderMax >= items.length) return
        const scrollMax = container.scrollHeight - container.clientHeight * 1.2
        if (container.scrollTop >= scrollMax) {
          renderMax = items.length
          queueMicrotask(() => container.scrollTo(0, container.scrollHeight))
        } else if (container.scrollTop + container.clientHeight > scrollMax) renderMax += 50
      }, 300)

    const target = container === document.documentElement ? window : container
    target.addEventListener('scroll', onScroll)
    return {destroy: () => target.removeEventListener('scroll', onScroll)}
  }
</script>

<div class="-mx-4 overflow-x-auto md:mx-0 md:overflow-visible {className}" use:renderMoreOnScroll>
  <div class="min-w-full pb-3">
    <table {id}>
      <thead>
      <tr>
        {#each columnLabels as column, i}
          {#if column || column === ''}
            <th onclick={() => items = items && !!column ? sortBy(items, fields[i]) : items}
                scope="col"
                class="text-muted {asc === 1 ? 'asc' : 'desc'} {rightAlignIndices.has(i) ? 'text-right' : ''}"
                class:sortable={!!column}
                class:sorted={sortedBy === fields[i]}>
              {#if column}
                <span class="pr-1">{dt(column, column.includes('.') ? undefined : labels) ?? column}</span>
              {/if}
            </th>
          {/if}
        {/each}
      </tr>
      {#if items}
        {@render thead?.()}
      {/if}
      </thead>
      <tbody>
      {#if items}
        {#each items.slice(0, renderMax) as item, i (item['id'] ?? i)}
          {#if children}
            {@render children({item, i})}
          {:else}
            <tr>
              {#each fields as f, fi}
                <td class:text-right={rightAlignIndices.has(fi)}>{get(item, f)}</td>
              {/each}
            </tr>
          {/if}
        {:else}
          <tr>
            <td colspan={columns.length} class="text-center">{t.general.noItems}</td>
          </tr>
        {/each}
        {#if renderMax < items.length}
          <tr>
            <td colspan={columns.length} class="text-center" style="height: {scrollable?.clientHeight}px">
              <Spinner class="py-24 h-11"/>
            </td>
          </tr>
        {/if}
      {:else}
        <tr>
          <td colspan={columns.length} class="text-center"><Spinner/></td>
        </tr>
      {/if}
      </tbody>
      {#if items?.length}
        {@render tfoot?.()}
      {/if}
    </table>
  </div>
</div>

<style lang="postcss">
  @reference "./../global.css";

  table {
    @apply relative bg-white text-black min-w-full md:shadow-sm border-separate border-spacing-0;
  }

  table :global(th), table :global(td) {
    @apply px-4 py-3 border-b border-gray-200;
  }

  table thead th {
    @apply text-xs font-medium uppercase tracking-wider sticky top-0 bg-white border-b-2 border-gray-200 border-solid;
  }

  table :global(th:last-child), :global(td:last-child:not(:first-child)) {
    text-align: right;
  }

  th.sortable {
    cursor: pointer;
  }

  th.sorted::after {
    @apply border-gray-500;
    position: absolute;
    content: '';
    transform: translateY(-50%);
    top: 1.7em;
    width: 0;
    height: 0;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
  }

  th.sorted.asc::after {
    border-bottom: 5px solid;
  }

  th.sorted.desc::after {
    border-top: 5px solid;
  }
</style>
