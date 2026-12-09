<!--
  Prints dialogue one character per frame (at 60fps), like the game does.
  The full text is laid out from the start and unprinted characters are only
  invisible, so words never jump to the next line partway through.
-->
<script lang="ts">
  import type { Dialogue } from '../dialogue'

  /** One character per frame at 60fps. */
  const MS_PER_CHARACTER = 1000 / 60

  let {
    text,
    printing = $bindable(true),
  }: {
    text: Dialogue
    /** True until every character has been printed. */
    printing?: boolean
  } = $props()

  const paragraphs = $derived.by(() => {
    let index = 0
    return text.map((paragraph) =>
      (typeof paragraph === 'string' ? [paragraph] : paragraph).flatMap((segment) => {
        const { text, highlight = false, dim = false } = typeof segment === 'string' ? { text: segment } : segment
        return [...text].map((char) => ({ char, highlight, dim, index: index++ }))
      }),
    )
  })
  const total = $derived(paragraphs.reduce((sum, p) => sum + p.length, 0))
  const plainText = $derived(paragraphs.map((p) => p.map((c) => c.char).join('')).join('\n'))

  let shown = $state(0)
  let frame: number | undefined

  // Restart printing whenever the text changes. `.pre` resets before the DOM
  // updates, so new text never flashes up fully printed.
  $effect.pre(() => {
    const count = total
    void plainText

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      shown = count
      return
    }

    shown = 0
    const start = performance.now()
    const tick = (now: number) => {
      shown = Math.min(count, Math.floor((now - start) / MS_PER_CHARACTER) + 1)
      if (shown < count) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame!)
  })

  $effect.pre(() => {
    printing = shown < total
  })

  /** Print the rest of the text immediately. */
  export function skip() {
    cancelAnimationFrame(frame!)
    shown = total
  }
</script>

<!-- Screen readers get the whole text at once; the animated copy is hidden from them. -->
<div class="visually-hidden" aria-live="polite">{plainText}</div>
<div aria-hidden="true">
  {#each paragraphs as paragraph, p (p)}
    <p>
      {#each paragraph as { char, highlight, dim, index } (index)}<span
          class:highlight
          class:dim
          class:unprinted={index >= shown}>{char}</span
        >{/each}
    </p>
  {/each}
</div>

<style>
  .highlight {
    color: var(--text-highlight);
  }

  .dim {
    color: var(--text-dim);
  }

  .unprinted {
    visibility: hidden;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
</style>
