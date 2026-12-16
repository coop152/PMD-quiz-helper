<!-- A small icon-only button. -->
<script lang="ts">
  import PixelIcon, { type IconName } from './PixelIcon.svelte'

  let {
    icon,
    label,
    onclick,
  }: { icon: IconName; label: string; onclick?: () => void } = $props()
</script>

<button class="icon-button pmd-small-frame" aria-label={label} title={label} {onclick}>
  <PixelIcon name={icon} shadow />
</button>

<style>
  .icon-button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: calc(3 * var(--px));
    cursor: pointer;
    color: var(--text);
  }

  .icon-button:hover,
  .icon-button:focus-visible {
    color: var(--text-highlight);
    outline: none;
  }
</style>
