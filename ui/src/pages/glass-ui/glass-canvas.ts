// Registers a control's canvas with the shared glass renderer of the controls (lib/controls/glass):
// what upstream's useGlassCanvas hook did, without React. `spec()` is read fresh every frame, so a
// component keeps its animation state in plain variables and simply returns a new spec.
// The renderer loads lazily, as upstream's: its own chunk, fetched when a control is on the page.
import type {GlassViewHandle, GlassViewSpec} from './lib/controls/glass/runtime'

export type GlassCanvas = {
  /** Something it draws changed (a prop, the theme, its size): repaint once. */
  invalidate: () => void
  destroy: () => void
}

export function attachGlassCanvas(canvas: HTMLCanvasElement, spec: () => GlassViewSpec): GlassCanvas {
  let view: GlassViewHandle | null = null
  let disposed = false
  import('./lib/controls/glass/runtime')
    .then(({getGlassRuntime}) => getGlassRuntime())
    .then(runtime => runtime.createView(canvas, spec))
    .then(created => {
      if (disposed) created.dispose()
      else view = created
    })
    .catch(error => console.warn('Liquid glass renderer unavailable', error))
  return {
    invalidate: () => view?.invalidate(),
    destroy: () => {
      disposed = true
      view?.dispose()
      view = null
    }
  }
}
