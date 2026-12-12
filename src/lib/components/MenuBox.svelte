<!-- The generic dialogue/menu box frame. -->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let {
    scroll = false,
    opaque = false,
    header,
    children,
  }: {
    /** If true, the box will shrink to fit the available space and scroll its contents. */
    scroll?: boolean
    /** If true, uses a more readable opaque fill instead of the PMD sky-esque semi-transparent fill. */
    opaque?: boolean
    /** Some content which is anchored at the top of the box and doesn't scroll with the rest (e.g. a search bar). */
    header?: Snippet
    children: Snippet
  } = $props()
</script>

<section class="menu-box pmd-frame" class:scroll class:opaque>
  {@render header?.()}
  <div class="content">
    {@render children()}
  </div>
</section>

<style>
  .menu-box {
    padding: var(--menu-box-padding-y) var(--menu-box-padding-x);
  }

  .opaque {
    background-color: var(--box-fill-opaque);
    color: var(--text-on-opaque);
  }

  .opaque.scroll .content {
    scrollbar-color: #888 transparent;
  }

  .scroll {
    display: flex;
    flex-direction: column;
    min-height: 0;
  }

  .scroll .content {
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--text-dim) transparent;
  }
</style>
