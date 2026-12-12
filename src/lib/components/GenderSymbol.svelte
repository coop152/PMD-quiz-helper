<!-- A ♂ or ♀ that sits in-line with text. Needed because the font doesn't have the symbols in it (even though the game has them.) -->
<script lang="ts">
  import type { Gender } from '../data/types'
  import PixelIcon from './PixelIcon.svelte'

  let { gender }: { gender: Gender } = $props()
</script>

<span class="gender-symbol" role="img" aria-label={gender}><PixelIcon name={gender} shadow /></span>

<style>
  .gender-symbol {
    display: inline-block;
    /* Adjust for the drop shadow. */
    vertical-align: calc(-1 * var(--px));
  }
</style>
