<!--
  A small one-colour pixel-art icon. Assets are put in `src/assets/icons`.
  The image is used as a mask instead of being shown normally,
  so the element can be recoloured like text.
-->
<script lang="ts" module>
  import back from '../../assets/icons/back.png'
  import male from '../../assets/icons/male.png'
  import female from '../../assets/icons/female.png'

  // Every type of icon, plus its size.
  const icons = {
    back: { src: back, width: 9, height: 9 },
    male: { src: male, width: 7, height: 8 },
    female: { src: female, width: 5, height: 8 },
  } satisfies Record<string, { src: string; width: number; height: number }>

  export type IconName = keyof typeof icons
</script>

<script lang="ts">
  let {
    name,
    shadow = false,
  }: {
    name: IconName
    /** If true, adds a drop-shadow (the same one as is applied to text.) */
    shadow?: boolean
  } = $props()

  const icon = $derived(icons[name])
  const offset = $derived(shadow ? 1 : 0)
</script>

<span
  class="pixel-icon"
  class:shadow
  style:--src="url({icon.src})"
  style:--w={icon.width}
  style:--h={icon.height}
  style:width="calc({icon.width + offset} * var(--px))"
  style:height="calc({icon.height + offset} * var(--px))"
  aria-hidden="true"
>
  {#if shadow}
    <span class="layer" style:left="var(--px)"></span>
    <span class="layer" style:left="var(--px)" style:top="var(--px)"></span>
  {/if}
  <span class="layer glyph"></span>
</span>

<style>
  .pixel-icon {
    display: block;
    position: relative;
  }

  .layer {
    position: absolute;
    left: 0;
    top: 0;
    width: calc(var(--w) * var(--px));
    height: calc(var(--h) * var(--px));
    background: #000;
    mask: var(--src) no-repeat 0 0 / 100% 100%;
    image-rendering: pixelated;
  }

  .glyph {
    background: currentColor;
  }
</style>
