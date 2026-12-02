<script lang="ts">
  import {untrack} from 'svelte'
  import FormField from './FormField.svelte'

  interface Props {
    label?: string
    value?: number
    min?: number
    max?: number
    units: [string, string]
    unitRatio: number
    step?: number
    required?: boolean
    helpText?: string
    onchange?: (v: number | undefined) => void
    unit?: string
    class?: string
    [key: string]: any
  }

  let {
    label,
    value = $bindable(),
    min = 0,
    max = Infinity,
    units,
    unitRatio,
    step = 1,
    required = true,
    helpText = '',
    onchange,
    unit = $bindable(units[0]),
    class: className = '',
    ...rest
  }: Props = $props()

  let digits = $derived(-Math.log10(step))
  const roundToStep = (n: number) => parseFloat(n.toFixed(-Math.log10(step)))

  let unitValue: number | undefined = $state(untrack(() => value))
  // start from the given bounds; updateUnitValue() converts them when the unit changes
  let unitMin = $state(untrack(() => min)), unitMax = $state(untrack(() => max))

  // sync the displayed value when the parent changes `value`
  let oldValue: number | undefined
  $effect.pre(() => {
    if (oldValue == value) return
    untrack(() => {
      unitValue = value
      if (unit == units[1]) updateUnitValue()
      oldValue = value
    })
  })

  function updateUnitValue() {
    if (value === undefined) return unitValue = undefined
    const convert = unit == units[1]
    const ratio = convert ? unitRatio : 1 / unitRatio
    unitValue = roundToStep((unitValue ?? 0) * ratio)
    unitMin = convert ? Math.round(unitMin * ratio) : min
    unitMax = convert ? Math.round(unitMax * ratio) : max
    return convert
  }

  function updateValue() {
    if (unitValue != 0 && !unitValue) return value = undefined
    oldValue = value = unit == units[0] ? unitValue : roundToStep(unitValue / unitRatio)
  }

  function onUnitChanged() {
    if (updateUnitValue()) updateValue()
    onchange?.(value)
  }
</script>

<FormField {label} {helpText} class={className}>
  {#snippet children({id})}
    <div class="flex">
      <input {id} type="number" {...rest} min={unitMin.toFixed(digits)} max={unitMax.toFixed(digits)} {step} {required}
             bind:value={unitValue} onchange={updateValue}
             class="rounded-r-none! border-r-0!">
      <select class="rounded-l-none! w-auto! pl-1! pr-7!" bind:value={unit} onchange={onUnitChanged}>
        {#each units as u}<option>{u}</option>{/each}
      </select>
    </div>
  {/snippet}
</FormField>
