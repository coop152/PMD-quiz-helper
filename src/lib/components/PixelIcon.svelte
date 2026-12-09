<!--
  A small pixel-art icon drawn from a pixel map, scaled with the rest of the UI.
  It's filled with the CSS `fill` colour, which it inherits.
-->
<script lang="ts" module>
  // '#' is a filled pixel.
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
    cursor: [
      '#...',
      '##..',
      '###.',
      '####',
      '###.',
      '##..',
      '#...',
    ],
    // The font has no ♂/♀, so they're drawn here, 8 px tall like its capitals.
    male: [
      '...####',
      '.....##',
      '....#.#',
      '.###..#',
      '#...#..',
      '#...#..',
      '#...#..',
      '.###...',
    ],
    female: [
      '.###.',
      '#...#',
      '#...#',
      '#...#',
      '.###.',
      '..#..',
      '#####',
      '..#..',
    ],
  } satisfies Record<string, string[]>

  export type IconName = keyof typeof icons
</script>

<script lang="ts">
  let {
    name,
    shadow = false,
  }: {
    name: IconName
    /** Add the same black shadow as the text: 1px right, and 1px right and down. */
    shadow?: boolean
  } = $props()

  const rows = $derived(icons[name])
  const pixels = $derived(
    rows.flatMap((row, y) => [...row].flatMap((pixel, x) => (pixel === '#' ? [[x, y] as const] : []))),
  )
  const offset = $derived(shadow ? 1 : 0)
  const width = $derived(rows[0].length + offset)
  const height = $derived(rows.length + offset)
</script>

<svg
  class="pixel-icon"
  viewBox="0 0 {width} {height}"
  style:width="calc({width} * var(--px))"
  style:height="calc({height} * var(--px))"
  shape-rendering="crispEdges"
  aria-hidden="true"
>
  {#if shadow}
    <g fill="#000">
      {#each pixels as [x, y] (`${x},${y}`)}
        <rect x={x + 1} y={y} width="1" height="1" />
        <rect x={x + 1} y={y + 1} width="1" height="1" />
      {/each}
    </g>
  {/if}
  <g>
    {#each pixels as [x, y] (`${x},${y}`)}<rect {x} {y} width="1" height="1" />{/each}
  </g>
</svg>

<style>
  .pixel-icon {
    display: block;
  }
</style>
