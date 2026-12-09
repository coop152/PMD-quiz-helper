<!-- A small framed, icon-only button. The label is shown as a tooltip and read by screen readers. -->
<script lang="ts">
  import PixelIcon, { type IconName } from './PixelIcon.svelte'

  let {
    icon,
    label,
    onclick,
    disabled = false,
  }: { icon: IconName; label: string; onclick?: () => void; disabled?: boolean } = $props()
</script>

<button class="icon-button pmd-small-frame" aria-label={label} title={label} {disabled} {onclick}>
  <PixelIcon name={icon} shadow />
</button>

<style>
  .icon-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: calc(26 * var(--px));
    height: calc(24 * var(--px));
    padding: 0;
    cursor: pointer;
    color: var(--text);
  }

  .icon-button:hover,
  .icon-button:focus-visible {
    color: var(--text-highlight);
    outline: none;
  }

  .icon-button:disabled {
    color: var(--text-dim);
    cursor: default;
  }
</style>
