import {fireEvent, render} from '@testing-library/svelte'
import {createRawSnippet, tick} from 'svelte'
import GlassButton from '../GlassButton.svelte'
import LabelFixture from './LabelFixture.svelte'

// jsdom has no canvas: the glass never draws, so these check the button around it.
const text = (s: string) => createRawSnippet(() => ({render: () => `<span>${s}</span>`}))

describe('GlassButton', () => {
  // (No canvas in jsdom: the glass sees that and stays away, as it would without WebGL2.)
  beforeEach(() => vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null))

  it('is a button that hosts the glass on its first child', () => {
    const {container} = render(GlassButton, {children: text('Play')})
    const button = container.querySelector('button')!
    expect(button.type).to.eq('button')
    expect(button.hasAttribute('data-glass-host')).to.be.true
    expect(button.firstElementChild!.tagName).to.eq('CANVAS')
    expect(button.textContent).to.contain('Play')
    expect(button.className).to.contain('md').and.contain('clear')
  })

  it('is a link with href, the glass the same', () => {
    const {container} = render(GlassButton, {href: '/docs', children: text('Docs')})
    expect(container.querySelector('button')).to.be.null
    const link = container.querySelector('a')!
    expect(link.getAttribute('href')).to.eq('/docs')
    expect(link.hasAttribute('data-glass-host')).to.be.true
    expect(link.firstElementChild!.tagName).to.eq('CANVAS')
  })

  it('a disabled link goes nowhere', () => {
    const {container} = render(GlassButton, {href: '/docs', disabled: true})
    const link = container.querySelector('a')!
    expect(link.hasAttribute('href')).to.be.false
    expect(link.getAttribute('aria-disabled')).to.eq('true')
  })

  it('tinted glass takes its colour, corners and tempo', () => {
    const {container} = render(GlassButton, {material: 'tinted', color: 'rgb(10, 132, 255)', radius: '14px', tempo: 'quick'})
    const button = container.querySelector('button')!
    expect(button.style.backgroundColor).to.eq('rgb(10, 132, 255)')
    expect(button.style.borderRadius).to.eq('14px')
    expect(button.dataset.glassTempo).to.eq('quick')
  })

  it('stays busy until the promise of onclick settles, and takes no second press', async () => {
    let done = () => {}
    const onclick = vi.fn(() => new Promise<void>(resolve => (done = resolve)))
    const {container} = render(GlassButton, {onclick})
    const button = container.querySelector('button')!

    await fireEvent.click(button)
    expect(button.getAttribute('aria-busy')).to.eq('true')
    expect(button.getAttribute('aria-disabled')).to.eq('true')
    expect(button.disabled).to.be.false

    await fireEvent.click(button)
    expect(onclick).toHaveBeenCalledTimes(1)

    done()
    await new Promise(resolve => setTimeout(resolve))
    expect(button.hasAttribute('aria-busy')).to.be.false
    await fireEvent.click(button)
    expect(onclick).toHaveBeenCalledTimes(2)
  })

  it('a label that changes comes in letter by letter, and is still read whole', async () => {
    const props = $state({label: 'Deploy'})
    const {container} = render(LabelFixture, props)
    const button = container.querySelector('button')!
    expect(button.querySelectorAll('[data-glass-letter]')).to.have.length(0)

    props.label = 'Done'
    await tick()
    await new Promise(resolve => setTimeout(resolve))
    const letters = [...button.querySelectorAll<HTMLElement>('[data-glass-letter]')]
    expect(letters.map(l => l.textContent).join('')).to.eq('Done')
    expect(letters[3].style.getPropertyValue('--glass-c')).to.eq('3')
    expect(letters[0].closest('[aria-hidden]')).not.to.be.null
    expect(button.querySelector('.source')!.textContent).to.eq('Done')
  })
})
