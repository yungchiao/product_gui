<template>
<div class="relative">
  <div class="tooltipsIcon">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke-width="1.5"
      stroke="currentColor"
      class="w-6 h-6"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
      />
    </svg>
  </div>
  <div class="
    tooltipsContent absolute whitespace-nowrap flex justify-center
    items-center pointer-events-none text-sm font-medium p-4 opacity-0
    duration-300 text-gray-700 bottom-[calc(20px_+_0.6rem)]
    rounded-lg right-0 z-50 bg-gray-100 border border-gray-500"
  >
    <slot name="tooltipsContent"></slot>
  </div>
</div>

</template>

<style scoped>
.tooltipsIcon:hover + .tooltipsContent {
  @apply opacity-100;
}

</style>
