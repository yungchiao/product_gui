<template>
<!-- FIX ME: isVisible狀態切換style沒有覆蓋 -->
<div
  class="
    w-screen h-screen fixed top-0 left-0
    opacity-0 duration-300 z-50"
  :class="[isVisible ? 'opacity-100 visible' : 'invisible']"
>
  <div class="w-full h-full bg-black opacity-30 absolute z-10"></div>
  <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
    <svg
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
      width="60px" height="60px"
      viewBox="0 0 50 50"
      style="enable-background:new 0 0 50 50;"
      xml:space="preserve"
    >
      <path class="fill-primary" d="M43.935,25.145c0-10.318-8.364-18.683-18.683-18.683c-10.318,0-18.683,8.365-18.683,18.683h4.068c0-8.071,6.543-14.615,14.615-14.615c8.072,0,14.615,6.543,14.615,14.615H43.935z">
        <animateTransform attributeType="xml"
          attributeName="transform"
          type="rotate"
          from="0 25 25"
          to="360 25 25"
          dur="0.6s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  </div>
</div>

</template>

<script lang="ts" setup>
import { toRefs } from 'vue'

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false
  }
})

const { isVisible } = toRefs(props)

</script>
