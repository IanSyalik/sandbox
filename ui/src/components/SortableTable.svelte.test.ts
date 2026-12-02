import {fireEvent, render} from '@testing-library/svelte'
import SortableTable from './SortableTable.svelte'
import enDict from 'i18n/en.json'

describe('SortableTable', () => {
  it('sorts items by clicking on headers', async () => {
    const items = [{a: 2, b: 'zzz'}, {a: 1, b: 'aaa'}]
    const labels = enDict.addresses
    const columns: any[] = [['country', 'a'], ['street', 'b']]
    const props = $state({labels, items, columns, class: 'another-class'})
    const {container} = render(SortableTable, props)
    expect(container.querySelector('.another-class')).to.be.ok
    expect(container.textContent).to.contain(enDict.addresses.country)
    expect(container.textContent).to.contain(enDict.addresses.street)
    const firstColumn = () => [...container.querySelectorAll('tbody tr')].map(tr => tr.querySelector('td')!.textContent)
    expect(firstColumn()).to.deep.equal(['2', '1'])

    const headers = container.querySelectorAll('th')
    await fireEvent.click(headers[0])
    expect(headers[0].classList.contains('sorted')).to.be.true
    expect(headers[0].classList.contains('asc')).to.be.true
    expect(firstColumn()).to.deep.equal(['1', '2'])

    await fireEvent.click(headers[0])
    expect(headers[0].classList.contains('desc')).to.be.true
    expect(firstColumn()).to.deep.equal(['2', '1'])
  })

  it('do not sort columns with empty headers', async () => {
    const items = [{a: 2, b: 'zzz'}, {a: 1, b: 'aaa'}]
    const labels = enDict.addresses
    const columns: any[] = [['', 'a'], ['time', 'b']]
    const {container} = render(SortableTable, {labels, items, columns, class: 'another-class'})
    const firstColumn = () => [...container.querySelectorAll('tbody tr')].map(tr => tr.querySelector('td')!.textContent)

    const headers = container.querySelectorAll('th')
    await fireEvent.click(headers[0])
    expect(headers[0].classList.contains('sorted')).to.be.false
    expect(firstColumn()).to.deep.equal(['2', '1'])
  })

  it('shows spinner if items not yet loaded', async () => {
    const {container} = render(SortableTable, {items: undefined, columns: []})
    expect(container.querySelector('tbody')).to.exist
    expect(container.querySelector('.spinner')).to.exist
  })

  it('handles no items', async () => {
    const {container} = render(SortableTable, {items: [], columns: []})
    expect(container.querySelector('tbody')!.textContent).to.contain(enDict.general.noItems)
  })
})
