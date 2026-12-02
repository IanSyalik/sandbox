<script lang="ts">
  import icons from './icons'
  import './Icons.css'

  interface Props {
    name: string
    size?: 'xs' | 'sm' | '' | 'lg'
    strokeWidth?: string
    class?: string
  }

  let {name, size = '', strokeWidth = '2', class: className = ''}: Props = $props()
</script>

{@html icons[name]?.replace('<svg', `<svg class="icon shrink-0 ${name} ${size} ${className}" stroke-width=${strokeWidth} focusable="false"`) ?? 'NO-ICON-' + name}
