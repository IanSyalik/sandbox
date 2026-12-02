import {render} from '@testing-library/svelte'
import Icon from './Icon.svelte'

describe('Icon', () => {
  const name = 'x'
  it('renders', async () => {
    const {container} = render(Icon, {name})
    expect(container.querySelector('svg.icon.x')).to.exist
  })
})
