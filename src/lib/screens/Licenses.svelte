<!-- The licenses for the assets this tool uses, e.g. the font. -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import IconButton from '../components/IconButton.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import { flow } from '../flow.svelte'
  import { licenses } from '../licenses'

  /** Splits text into plain parts and URLs, so the URLs can be links. */
  function linkify(text: string) {
    return text.split(/(https?:\/\/\S+[^\s.,)])/).map((part, i) => ({ part, isUrl: i % 2 === 1 }))
  }
</script>

<GameScreen dialogue={['This tool uses the following assets. Here are their licenses.']}>
  {#snippet menu()}
    <MenuBox scroll opaque>
      {#each licenses as license (license.name)}
        <section class="license">
          <h2 class="name">{license.name}</h2>
          {#each license.paragraphs as paragraph, i (i)}
            <p>
              {#each linkify(paragraph) as { part, isUrl }, j (j)}
                {#if isUrl}<a href={part} target="_blank" rel="noreferrer">{part}</a>{:else}{part}{/if}
              {/each}
            </p>
          {/each}
        </section>
      {/each}
    </MenuBox>
  {/snippet}

  {#snippet actions()}
    <IconButton icon="back" label={`Back: ${flow.backAction}`} onclick={() => flow.back()} />
  {/snippet}
</GameScreen>

<style>
  /* Legal text is long, so it's set in a plain, readable font rather than the pixel one. */
  .license {
    font-family: system-ui, sans-serif;
    font-size: calc(7 * var(--px));
    line-height: 1.4;
    text-shadow: none;
    -webkit-font-smoothing: auto;
    -moz-osx-font-smoothing: auto;
    /* Long URLs would otherwise make the box scroll sideways. */
    overflow-wrap: anywhere;
    white-space: pre-line;
  }

  .license + .license {
    margin-top: 1.4em;
  }

  .name {
    font-weight: bold;
  }

  p + p,
  .name + p {
    margin-top: 0.7em;
  }

  a {
    color: var(--link-on-opaque);
  }
</style>
