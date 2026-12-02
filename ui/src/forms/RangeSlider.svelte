<script lang="ts">
  interface Props {
    value: number
    min: number
    max: number
    step?: number
    class?: string
  }

  let {value = $bindable(), min, max, step = 1, class: className = ''}: Props = $props()
</script>

<div class="text-sm text-muted flex items-center {className}">
  {min}
  <input type="range" class="mx-3 w-full h-3 rounded-xl" bind:value {min} {max} {step}>
  {max}
</div>

<style lang="postcss">
  @reference "./../global.css";

  input {
    @apply appearance-none py-4;
  }

  input::-webkit-slider-runnable-track {
    @apply bg-white h-2 bg-gray-300 appearance-none mt-4 rounded-xl my-4;
  }

  input::-webkit-slider-thumb {
    @apply h-4 w-4 cursor-ew-resize bg-gray-500 rounded-xl shadow-primary-200 appearance-none -mt-1;
  }

  input:focus::-webkit-slider-thumb {
    box-shadow: 0 0 0 1px #fdfdfd, 0 0 0 0.2rem #6b7280;
  }

  input::-moz-range-progress {
    @apply bg-primary-200;
  }

  input::-moz-range-track {
    @apply bg-gray-300;
  }
</style>
