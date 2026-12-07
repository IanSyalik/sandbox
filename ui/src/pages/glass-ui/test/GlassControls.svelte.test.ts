import {fireEvent, render} from '@testing-library/svelte'
import GlassCheckbox from '../GlassCheckbox.svelte'
import GlassSlider from '../GlassSlider.svelte'
import GlassSwitch from '../GlassSwitch.svelte'

// jsdom has no WebGL2: the glass is not drawn, so these check the controls around it.
vi.mock('../glass-canvas', () => ({attachGlassCanvas: () => ({invalidate: () => {}, destroy: () => {}})}))

describe('GlassSwitch', () => {
  it('is a labelled switch over its canvas', () => {
    const {container} = render(GlassSwitch, {label: 'Notifications', description: 'Sounds', checked: true})
    const control = container.querySelector<HTMLButtonElement>('[role=switch]')!
    expect(control.getAttribute('aria-checked')).to.eq('true')
    expect(control.querySelector('canvas')).not.to.be.null
    const label = container.querySelector('label')!
    expect(label.htmlFor).to.eq(control.id)
    expect(document.getElementById(control.getAttribute('aria-labelledby')!)!.textContent).to.eq('Notifications')
    expect(label.textContent).to.contain('Sounds')
  })

  it('toggles by click (keys and the label arrive as clicks) and tells', async () => {
    const onChange = vi.fn()
    const props = $state({label: 'Notifications', checked: false, onChange})
    const {container} = render(GlassSwitch, props)
    await fireEvent.click(container.querySelector('label')!)
    expect(props.checked).to.be.true
    expect(onChange).toHaveBeenCalledWith(true)
    await fireEvent.click(container.querySelector('[role=switch]')!)
    expect(props.checked).to.be.false
  })

  it('a pointer press toggles once on release, not again on the click after it', async () => {
    const props = $state({'aria-label': 'Wi-Fi', checked: false})
    const {container} = render(GlassSwitch, props)
    const control = container.querySelector('[role=switch]')!
    expect(control.getAttribute('aria-label')).to.eq('Wi-Fi')
    await fireEvent.pointerDown(control, {button: 0, pointerId: 1, clientX: 5})
    await fireEvent.pointerUp(control, {button: 0, pointerId: 1, clientX: 5})
    await fireEvent.click(control)
    expect(props.checked).to.be.true
  })

  it('submits under its name only while on', async () => {
    const props = $state({name: 'notify', checked: true})
    const {container} = render(GlassSwitch, props)
    expect(container.querySelector<HTMLInputElement>('input[name=notify]')!.value).to.eq('on')
    await fireEvent.click(container.querySelector('[role=switch]')!)
    expect(container.querySelector('input[name=notify]')).to.be.null
  })

  it('a disabled switch does not toggle', async () => {
    const props = $state({checked: false, disabled: true})
    const {container} = render(GlassSwitch, props)
    const control = container.querySelector<HTMLButtonElement>('[role=switch]')!
    expect(control.disabled).to.be.true
    await fireEvent.pointerDown(control, {button: 0, pointerId: 1})
    await fireEvent.pointerUp(control, {button: 0, pointerId: 1})
    expect(props.checked).to.be.false
  })
})

describe('GlassCheckbox', () => {
  it('is a labelled checkbox that toggles and submits while checked', async () => {
    const onChange = vi.fn()
    const props = $state({label: 'Remember me', name: 'remember', checked: false, onChange})
    const {container} = render(GlassCheckbox, props)
    const control = container.querySelector('[role=checkbox]')!
    expect(control.getAttribute('aria-checked')).to.eq('false')
    expect(container.querySelector('input[name=remember]')).to.be.null

    await fireEvent.click(control)
    expect(props.checked).to.be.true
    expect(onChange).toHaveBeenCalledWith(true)
    expect(control.getAttribute('aria-checked')).to.eq('true')
    expect(container.querySelector<HTMLInputElement>('input[name=remember]')!.value).to.eq('on')
  })

  it('a circle has round corners', () => {
    const {container} = render(GlassCheckbox, {shape: 'circle', size: 'lg', 'aria-label': 'Agree'})
    expect(container.querySelector<HTMLElement>('[role=checkbox]')!.style.borderRadius).to.eq('14px')
  })
})

describe('GlassSlider', () => {
  // (bind:clientWidth watches the track with a ResizeObserver, which jsdom lacks.)
  beforeAll(() => {
    globalThis.ResizeObserver ??= class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver
  })

  it('a native range input carries the value, the label and the form name', () => {
    const {container} = render(GlassSlider, {label: 'Volume', name: 'volume', value: 30, min: 10, max: 90, step: 5})
    const input = container.querySelector<HTMLInputElement>('input[type=range]')!
    expect(input.value).to.eq('30')
    expect(input.min).to.eq('10')
    expect(input.max).to.eq('90')
    expect(input.step).to.eq('5')
    expect(input.name).to.eq('volume')
    expect(container.querySelector('label')!.htmlFor).to.eq(input.id)
    expect(container.querySelector('.value')!.textContent).to.eq('30')
  })

  it('keys move the value through the input, and it tells', async () => {
    const onChange = vi.fn()
    const props = $state({label: 'Volume', value: 50, onChange})
    const {container} = render(GlassSlider, props)
    const input = container.querySelector<HTMLInputElement>('input[type=range]')!
    await fireEvent.input(input, {target: {value: '72'}})
    expect(props.value).to.eq(72)
    expect(onChange).toHaveBeenCalledWith(72)
    expect(container.querySelector('.value')!.textContent).to.eq('72')
  })
})
