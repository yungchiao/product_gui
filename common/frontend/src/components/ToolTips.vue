<template>
<div class="relative">
  <div class="
    hint relative w-4 h-4 bg-primary
    text-white text-xs text-center
    leading-4 rounded-full"
  >
    ?
  </div>
  <div class="
    hintContent mt-1.5
    peer-hint:hover:opacity-100
    absolute whitespace-nowrap flex
    justify-center items-center
    pointer-events-none text-sm
    py-1 px-2.5 opacity-0 duration-300
    rounded-xl left-0 z-50 bg-gray-100"
  >
    <slot name="tooltip"></slot>
  </div>
</div>

</template>

<style scoped>
.hint:hover + .hintContent {
  @apply opacity-100;
}

</style>
