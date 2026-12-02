<script lang="ts">
  import G from 'src/graphical/G.svelte'
  import {setContext} from 'svelte'
  import {writable} from 'svelte/store'

  interface Props {
    width?: number;
    height?: number;
    offset?: number;
    windowWidth?: any;
    windowHeight?: any;
    xMax?: any;
    xMin?: number;
    chartWidth?: any;
    chartHeight?: any;
    top?: import('svelte').Snippet<[any]>;
    bottom?: import('svelte').Snippet<[any]>;
    left?: import('svelte').Snippet<[any]>;
    right?: import('svelte').Snippet<[any]>;
    chart?: import('svelte').Snippet<[any]>;
    [key: string]: any
  }

  let {
    width = 1000,
    height = 500,
    offset = 25,
    windowWidth = width,
    windowHeight = height,
    xMax = windowWidth,
    xMin = 0,
    chartWidth = $bindable(width),
    chartHeight = $bindable(height),
    top,
    bottom,
    left,
    right,
    chart,
    ...rest
  }: Props = $props();

  let heightTop = $state(0)
  let heightBottom = $state(0)
  let widthLeft = $state(0)
  let widthRight = $state(0)
  let initialX = 0
  let offsetX = $state(0)
  let deltaX = 0
  let isDragging = false

  // chartWidth/chartHeight are bindable outputs for the parent, so they are written from an effect
  $effect.pre(() => {
    chartWidth = width - widthLeft - widthRight - offset - offset
    chartHeight = height - heightTop - heightBottom - offset - offset
  })
  let matrix = writable(new DOMMatrix())
  setContext('matrix',  matrix)
  $effect.pre(() => {
    $matrix = new DOMMatrix().scale(chartWidth / windowWidth, chartHeight / windowHeight).translate(offsetX, windowHeight / 2)
  })
  let screenToRealMatrix: DOMMatrix

  function startDrag(event: MouseEvent | TouchEvent) {
    screenToRealMatrix = $matrix.multiply(DOMMatrix.fromMatrix((event.target as SVGGraphicsElement).getScreenCTM() as DOMMatrix)).inverse()
    initialX = screenToRealMatrix.transformPoint(screenPoint(event)).x
    isDragging = true
    return false
  }

  function endDrag(event: MouseEvent | TouchEvent) {
    isDragging = false
  }

  function mousemove(event: MouseEvent | TouchEvent) {
    if (isDragging) {
      const currentX = screenToRealMatrix.transformPoint(screenPoint(event)).x
      deltaX = currentX - initialX
      let offset = offsetX + deltaX
      if (xMin - offset > 0 && (xMax-windowWidth+offset) > 0) {
        offsetX = offset
      }
      initialX = currentX
    }
  }

  function screenPoint(event: MouseEvent | TouchEvent): DOMPoint {
    if (event instanceof MouseEvent) {
      return new DOMPoint(event.clientX, event.clientY)
    } else if (event instanceof TouchEvent) {
      return new DOMPoint(event.touches[0].clientX, event.touches[0].clientY)
    } else {
      return new DOMPoint(0, 0)
    }
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<svg {...rest}
     onmousedown={e => {e.preventDefault(); startDrag(e)}}
     onmouseleave={e => {e.preventDefault(); endDrag(e)}}
     onmousemove={e => {e.preventDefault(); mousemove(e)}}
     onmouseup={e => {e.preventDefault(); endDrag(e)}}
     ontouchcancel={e => {e.preventDefault(); endDrag(e)}}
     ontouchend={e => {e.preventDefault(); endDrag(e)}}
     ontouchmove={e => {e.preventDefault(); mousemove(e)}}
     ontouchstart={e => {e.preventDefault(); startDrag(e)}}
     viewBox="0,0,{width},{height}"
     role="application"
>
  <defs>
    <clipPath id="chartClip">
      <rect height="{chartHeight}" width="{chartWidth}" x="0" y="0"></rect>
    </clipPath>
  </defs>
  <g transform="translate({widthLeft + offset}, 0)">
    <G bind:height={heightTop} transform="translate(0, {0})">
      {@render top?.({ matrix: $matrix, })}
    </G>
    <G bind:height={heightBottom} transform="translate(0,{height-heightBottom})">
      {@render bottom?.({ matrix: $matrix, })}
    </G>
  </g>

  <g transform="scale(1,-1) translate(0,{-chartHeight-heightTop-offset})">
    <G bind:width={widthLeft}>
      {@render left?.({ matrix: $matrix, })}
    </G>
    <G bind:width={widthRight} transform="translate({width-widthRight},0)">
      {@render right?.({ matrix: $matrix, })}
    </G>
    <g clip-path="url(#chartClip)" transform="translate({widthLeft + offset},0)">
      {@render chart?.({ chartHeight, chartWidth, matrix: $matrix, })}
    </g>
  </g>
</svg>
