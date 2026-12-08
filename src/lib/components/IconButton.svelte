<!-- A small framed, icon-only button. The label is shown as a tooltip and read by screen readers. -->
<script lang="ts" module>
  // Pixel-art icons: '#' is a filled pixel.
  const icons = {
    back: [
      '...#.....',
      '..##.....',
      '.######..',
      '..##...#.',
      '...#....#',
      '........#',
      '........#',
      '.......#.',
      '..#####..',
    ],
  } satisfies Record<string, string[]>

  export type IconName = keyof typeof icons
</script>

<script lang="ts">
  let {
    icon,
    label,
    onclick,
    disabled = false,
  }: { icon: IconName; label: string; onclick?: () => void; disabled?: boolean } = $props()

  const rows = $derived(icons[icon])
  const width = $derived(rows[0].length)
  const height = $derived(rows.length)
</script>

<button class="icon-button pmd-frame" aria-label={label} title={label} {disabled} {onclick}>
  <svg
    viewBox="0 0 {width} {height}"
    style:width="calc({width} * var(--px))"
    style:height="calc({height} * var(--px))"
    shape-rendering="crispEdges"
    aria-hidden="true"
  >
    {#each rows as row, y (y)}
      {#each row as pixel, x (x)}
        {#if pixel === '#'}<rect {x} {y} width="1" height="1" />{/if}
      {/each}
    {/each}
  </svg>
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
    fill: var(--text);
  }

  .icon-button:hover,
  .icon-button:focus-visible {
    fill: var(--text-highlight);
    outline: none;
  }

  .icon-button:disabled {
    fill: var(--text-dim);
    cursor: default;
  }
</style>
