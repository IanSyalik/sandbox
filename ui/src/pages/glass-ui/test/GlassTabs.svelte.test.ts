import {fireEvent, render} from '@testing-library/svelte'
import {createRawSnippet, tick} from 'svelte'
import GlassCard from '../GlassCard.svelte'
import GlassTabs from '../GlassTabs.svelte'

// jsdom has no canvas: the glass never draws, so these check the controls around it.
beforeEach(() => vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null))

const options = [
  {value: 'day', label: 'Day'},
  {value: 'week', label: 'Week'},
  {value: 'month', label: 'Month'}
]

describe('GlassTabs', () => {
  it('is a radiogroup with the lens first and one tab stop', () => {
    const {container} = render(GlassTabs, {'aria-label': 'Range', options, value: 'week'})
    const group = container.querySelector('[role=radiogroup]')!
    expect(group.getAttribute('aria-label')).to.eq('Range')
    expect(group.hasAttribute('data-glass-host')).to.be.true
    expect(group.firstElementChild!.tagName).to.eq('CANVAS')
    const radios = [...group.querySelectorAll<HTMLButtonElement>('[role=radio]')]
    expect(radios.map(r => r.getAttribute('aria-checked'))).to.deep.eq(['false', 'true', 'false'])
    expect(radios.map(r => r.tabIndex)).to.deep.eq([-1, 0, -1])
    expect(radios[1].querySelector('[data-glass-highlight]')).not.to.be.null
    expect(group.querySelectorAll('[data-glass-highlight]')).to.have.length(1)
  })

  it('chooses on click and tells', async () => {
    const onValueChange = vi.fn()
    const props = $state({'aria-label': 'Range', options, value: 'day', onValueChange})
    const {container} = render(GlassTabs, props)
    await fireEvent.click(container.querySelectorAll('[role=radio]')[2])
    expect(onValueChange).toHaveBeenCalledWith('month')
    expect(props.value).to.eq('month')
    expect(container.querySelectorAll('[role=radio]')[2].getAttribute('aria-checked')).to.eq('true')
  })

  it('arrow keys, Home and End move the selection and the focus, wrapping round', async () => {
    const props = $state({'aria-label': 'Range', options, value: 'day'})
    const {container} = render(GlassTabs, props)
    const group = container.querySelector('[role=radiogroup]')!
    const radios = () => [...group.querySelectorAll<HTMLButtonElement>('[role=radio]')]

    await fireEvent.keyDown(group, {key: 'ArrowRight'})
    expect(props.value).to.eq('week')
    expect(document.activeElement).to.eq(radios()[1])

    await fireEvent.keyDown(group, {key: 'End'})
    expect(props.value).to.eq('month')
    await fireEvent.keyDown(group, {key: 'ArrowRight'})
    expect(props.value).to.eq('day')
    await fireEvent.keyDown(group, {key: 'ArrowLeft'})
    expect(props.value).to.eq('month')
    await fireEvent.keyDown(group, {key: 'Home'})
    expect(props.value).to.eq('day')
    expect(document.activeElement).to.eq(radios()[0])
  })

  it('submits the value under its name', async () => {
    const props = $state({'aria-label': 'Range', options, value: 'week', name: 'range'})
    const {container} = render(GlassTabs, props)
    const input = container.querySelector<HTMLInputElement>('input[type=hidden]')!
    expect(input.name).to.eq('range')
    expect(input.value).to.eq('week')
    props.value = 'day'
    await tick()
    expect(input.value).to.eq('day')
  })

  it('with nothing selected, the first option takes the tab stop', () => {
    const {container} = render(GlassTabs, {'aria-label': 'Range', options})
    expect([...container.querySelectorAll<HTMLButtonElement>('[role=radio]')].map(r => r.tabIndex)).to.deep.eq([0, -1, -1])
  })
})

describe('GlassCard', () => {
  it('hosts the glass first, then its shadow and your content', () => {
    const children = createRawSnippet(() => ({render: () => '<p>Hello</p>'}))
    const {container} = render(GlassCard, {children, class: 'player', tint: 0.5, blur: 6})
    const card = container.querySelector<HTMLElement>('[data-glass-host]')!
    expect(card.firstElementChild!.tagName).to.eq('CANVAS')
    expect(card.querySelector('.shadow')).not.to.be.null
    expect(card.textContent).to.contain('Hello')
    expect(card.className).to.contain('clear').and.contain('player')
    expect(card.style.borderRadius).to.eq('28px')
    expect(card.style.getPropertyValue('--glass-card-tint')).to.eq('50%')
    expect(card.style.getPropertyValue('--glass-card-blur')).to.eq('6px')
  })

  it('tinted glass takes its colour', () => {
    const {container} = render(GlassCard, {material: 'tinted', color: 'rgb(10, 132, 255)', radius: '16px'})
    const card = container.querySelector<HTMLElement>('[data-glass-host]')!
    expect(card.style.backgroundColor).to.eq('rgb(10, 132, 255)')
    expect(card.style.borderRadius).to.eq('16px')
  })
})
