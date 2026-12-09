<!-- The game's dialogue/menu frame, drawn with a 9-slice border image. -->
<script lang="ts">
  import type { Snippet } from 'svelte'

  let {
    title,
    flush = false,
    scroll = false,
    opaque = false,
    header,
    children,
  }: {
    title?: string
    /** No inner padding: for framing a portrait. */
    flush?: boolean
    /** Shrink to fit the space available and scroll the contents inside the frame. */
    scroll?: boolean
    /** A solid light-grey fill with dark text instead of the game's see-through one, for long reading. */
    opaque?: boolean
    /** Content above the main content that doesn't scroll with it, e.g. a search bar. */
    header?: Snippet
    children: Snippet
  } = $props()
</script>

<section class="menu-box pmd-frame" class:flush class:scroll class:opaque>
  {#if title}
    <h2 class="title">{title}</h2>
  {/if}
  {@render header?.()}
  <div class="content">
    {@render children()}
  </div>
</section>

<style>
  .menu-box {
    padding: var(--menu-box-padding-y) var(--menu-box-padding-x);
  }

  .flush {
    padding: 0;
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

  .title {
    color: var(--text-highlight);
    margin-bottom: calc(4 * var(--px));
  }
</style>
