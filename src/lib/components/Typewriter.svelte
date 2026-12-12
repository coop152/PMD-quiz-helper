<!--
  Prints dialogue one character at a time.
  The full text is laid out from the start and unprinted characters are just
  hidden, so wrapped words don't snap to the next line partway through being printed.
-->
<script lang="ts">
  import type { Dialogue } from '../dialogue'

  /** Around the same speed as in PMD (One character per frame at 60fps.) */
  const MS_PER_CHARACTER = 1000 / 60

  let {
    text,
    printing = $bindable(true),
  }: {
    text: Dialogue
    /** Is true until every character has been printed. */
    printing?: boolean
  } = $props()

  const paragraphs = $derived.by(() => {
    let index = 0
    return text.map((paragraph) =>
      (typeof paragraph === 'string' ? [paragraph] : paragraph).flatMap((segment) => {
        if (typeof segment === 'string') segment = { text: segment }
        const tone = segment.tone
        return [...segment.text].map((char) => ({ char, tone, index: index++ }))
      }),
    )
  })
  const total = $derived(paragraphs.reduce((sum, p) => sum + p.length, 0))
  const plainText = $derived(paragraphs.map((p) => p.map((c) => c.char).join('')).join('\n'))

  let shown = $state(0)
  let frame: number | undefined

  // Restart printing if the text changes. Uses `.pre` to hide the text before the DOM updates,
  // so you don't see it flash in for a moment.
  $effect.pre(() => {
    // Reading plainText makes the effect re-run when the text changes.
    // (otherwise, it would only detect a change when the length changes.)
    void plainText
    const count = total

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

  /** Skip the animation and show the rest of the text immediately. */
  export function skip() {
    cancelAnimationFrame(frame!)
    shown = total
  }
</script>

<!-- Screen readers skip the effect entirely and get the whole string. -->
<div class="visually-hidden" aria-live="polite">{plainText}</div>
<div aria-hidden="true">
  {#each paragraphs as paragraph, p (p)}
    <p>
      {#each paragraph as { char, tone, index } (index)}<span
          class={tone}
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

  .pokemon {
    color: var(--text-pokemon);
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
