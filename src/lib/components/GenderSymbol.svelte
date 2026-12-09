<!-- A ♂ or ♀ that sits in a line of text, in the text's colour. The font has no glyphs for them. -->
<script lang="ts">
  import type { Gender } from '../data/types'
  import PixelIcon from './PixelIcon.svelte'

  let { gender }: { gender: Gender } = $props()
</script>

<span class="gender-symbol" role="img" aria-label={gender}><PixelIcon name={gender} shadow /></span>

<style>
  /* Its bottom row sits on the baseline (the icon's extra bottom row is the shadow). */
  .gender-symbol {
    display: inline-block;
    vertical-align: calc(-1 * var(--px));
    fill: currentColor;
  }
</style>
