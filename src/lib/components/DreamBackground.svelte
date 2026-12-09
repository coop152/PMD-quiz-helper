<!--
  The wavy background from the personality test. Two layers of a vertical
  wave strip scroll at different speeds down both edges of the screen.
-->
<script lang="ts">
  import under from '../../assets/ui/dream_layer_under.png'
  import over from '../../assets/ui/dream_layer_over.png'
</script>

<div class="dream" aria-hidden="true" style:--under="url({under})" style:--over="url({over})">
  <div class="edge left">
    <div class="layer under"></div>
    <div class="layer over"></div>
  </div>
  <div class="edge right">
    <div class="layer under"></div>
    <div class="layer over"></div>
  </div>
</div>

<style>
  .dream {
    position: fixed;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    pointer-events: none;
  }

  .edge {
    position: absolute;
    top: 0;
    bottom: 0;
    width: calc(147 * var(--px));
    /* Slowly cycle both layers through the whole colour wheel. */
    animation: hue 20s linear infinite;
  }

  .left {
    left: 0;
  }

  .right {
    right: 0;
    transform: scaleX(-1);
  }

  .layer {
    position: absolute;
    inset: 0;
    background-repeat: repeat-y;
    background-size: calc(147 * var(--px)) calc(192 * var(--px));
    image-rendering: pixelated;
    /* Step one game pixel at a time so the art stays on the pixel grid. */
    animation: scroll steps(192) infinite;
  }

  .under {
    background-image: var(--under);
    animation-duration: 12s;
    animation-direction: reverse;
  }

  .over {
    background-image: var(--over);
    animation-duration: 8s;
  }

  @keyframes scroll {
    from {
      background-position: 0 0;
    }
    to {
      background-position: 0 calc(192 * var(--px));
    }
  }

  @keyframes hue {
    from {
      filter: hue-rotate(0deg);
    }
    to {
      filter: hue-rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .edge,
    .layer {
      animation: none;
    }
  }
</style>
