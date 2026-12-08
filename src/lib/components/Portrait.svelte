<!-- A 40×40 Pokémon portrait, integer-scaled. -->
<script lang="ts">
  let { src, alt }: { src: string; alt: string } = $props()
</script>

<img class="portrait" {src} {alt} />

<style>
  .portrait {
    display: block;
    width: calc(40 * var(--px));
    height: calc(40 * var(--px));
  }
</style>
