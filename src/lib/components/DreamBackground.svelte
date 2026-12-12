<!--
  The wavy background from the personality test. The wave graphics are aligned
  to the middle of the screen and mirrored, with a bit of an offset, then
  the outside is filled with solid colour to fill the whole screen.
  The layers scroll in opposite directions, and it has a colour shift effect.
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
    width: 50%;
    /* Cycles through every colour. */
    animation: hue 20s linear infinite;
  }

  .left {
    left: 0;
  }

  .right {
    right: 0;
    transform: scaleX(-1);
    /* Shift this side's waves to make the zigzag pattern. */
    --offset: calc(24 * var(--px));
  }

  .layer {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    width: calc(147 * var(--px));
    background-repeat: repeat-y;
    background-size: calc(147 * var(--px)) calc(192 * var(--px));
    image-rendering: pixelated;
    /* Custom scroll animation (look down below), sticks to the pixel grid. */
    animation: scroll steps(192) infinite;
  }

  /* Fill the gap between the edge of the image and the edge of the screen. */
  .layer::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    right: 100%;
    width: 100vw;
    background: var(--fill);
  }

  .under {
    --fill: #bde76b;
    background-image: var(--under);
    animation-duration: 12s;
    animation-direction: reverse;
  }

  .over {
    --fill: #a5d65a;
    background-image: var(--over);
    animation-duration: 8s;
  }

  @keyframes scroll {
    from {
      background-position: 0 var(--offset, 0px);
    }
    to {
      background-position: 0 calc(192 * var(--px) + var(--offset, 0px));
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
