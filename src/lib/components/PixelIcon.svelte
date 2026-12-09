<!--
  A small one-colour pixel-art icon from src/assets/icons, scaled with the rest of the UI.
  The image is used as a mask: only its shape counts, and it's filled with the current text
  colour (`color`), so it can be recoloured like text.
-->
<script lang="ts" module>
  import back from '../../assets/icons/back.png'
  import male from '../../assets/icons/male.png'
  import female from '../../assets/icons/female.png'

  // Sizes in game pixels, matching the images.
  const icons = {
    back: { src: back, width: 9, height: 9 },
    // The font has no ♂/♀, so they're images, 8 px tall like its capitals.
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
    /** Add the same black shadow as the text: 1px right, and 1px right and down. */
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
