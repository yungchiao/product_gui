<template>
<div class="toolTipsWrapper">
  <div class="hint">?</div>
  <div class="hintContent">
    <slot name="tooltip"></slot>
  </div>
</div>
</template>

<style scoped>
.toolTipsWrapper {
  @apply relative;
}

.hint {
  border-radius: 50%;
  @apply
    relative w-4 h-4 bg-primary
    text-white text-xs text-center
    leading-4	mb-1;
}

.hint:hover + .hintContent {
  @apply opacity-100;
}

.hintContent {
  background: #E1F0FF;
  @apply
    absolute whitespace-nowrap flex
    justify-center items-center
    pointer-events-none text-sm
    py-1 px-2 opacity-0 duration-300
    rounded-xl left-0;
}

</style>
