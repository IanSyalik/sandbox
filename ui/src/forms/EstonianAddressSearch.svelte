<script lang="ts">
  import { run } from 'svelte/legacy';

  import {debounce} from 'src/shared/debounce'
  import {t} from 'src/i18n'
  import type {AddressSearch, EstonianAddress, EstonianAddressApartment} from 'src/api/estonianAddressRegister'
  import estonianAddressRegister, {ApartmentSearch} from 'src/api/estonianAddressRegister'
  import CustomAutocompleteField from 'src/forms/CustomAutocompleteField.svelte'
  import Spinner from 'src/components/Spinner.svelte'

  interface Props {
    showApartments?: boolean;
    searchApartments?: boolean;
    showNonAddressObjects?: boolean;
    results?: number;
    address: EstonianAddress | undefined;
    [key: string]: any
  }

  let {
    showApartments = true,
    searchApartments = true,
    showNonAddressObjects = false,
    results = 10,
    address = $bindable(),
    ...rest
  }: Props = $props();

  let selectedApartment: EstonianAddress | undefined = $state()
  let selectedAddress: EstonianAddress | undefined = $state()

  run(() => {
    address = selectedApartment || selectedAddress
  });

  let addresses: EstonianAddress[] = $state([])
  let apartments: EstonianAddressApartment[] | undefined = $state()

  let query = $state(''), loading = $state(false)
  const debouncedSearch = debounce(search, 400)
  run(() => {
    debouncedSearch(query)
  });

  async function search(query: string) {
    if (query.length > 2) {
      try {
        if (addresses.some(a => a.ipikkaadress == query)) return
        apartments = undefined
        loading = true
        addresses = await estonianAddressRegister.searchAddress({
          address: query,
          results: results,
          appartment: searchApartments ? ApartmentSearch.SEARCH_WITHOUT_BUILDING_DATA : ApartmentSearch.DO_NOT_SEARCH,
          unik: !showNonAddressObjects,
          iTappAsendus: true
        } as AddressSearch)
      } catch (e: any) {
        if (e.name !== 'AbortError') throw e
      } finally {
        loading = false
      }
    } else {
      addresses = []
      apartments = selectedAddress = selectedApartment = undefined
    }
  }

  function select(address: EstonianAddress) {
    selectedAddress = address
    apartments = showApartments ? address.appartments : undefined
    selectedApartment = undefined
  }

  async function refreshAddressWithApartment(adrId: string) {
    try {
      selectedApartment = adrId ? await estonianAddressRegister.getByAdrId(adrId) : undefined
      addresses = [selectedApartment ?? selectedAddress!]
      query = addresses[0]?.ipikkaadress || ''
    } catch (e: any) {
      if (e.name !== 'AbortError') throw e
    }
  }
</script>

<CustomAutocompleteField bind:query options={addresses} optionMapper={a => a.ipikkaadress} onselected={e => select(e)} {...rest}>
  {#if loading}<Spinner class="absolute w-8 h-8 p-1 right-8"/>{/if}
  {#if apartments}
    <select class="-ml-1 rounded-l-none! w-auto! pl-2! pr-7!" onchange={e => refreshAddressWithApartment(e.currentTarget.value)} required>
      <option value="">{t.addresses.selectApartment}</option>
      {#each apartments as apartment}
        <option value={apartment.adr_id}>{apartment.tahis}</option>
      {/each}
    </select>
  {/if}
</CustomAutocompleteField>
