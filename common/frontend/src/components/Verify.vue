<template>
<div
  class="
    fixed top-0 left-0 w-full h-full
    flex justify-center items-center
    text-2xl bg-white duration-150"
  :class="[props.isVerifying ? 'opacity-100 z-50' : 'opacity-0 -z-50']"
>
  <div class="flex justify-center items-center flex-col">
    <svg
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
      width="60px" height="60px"
      viewBox="0 0 50 50"
      style="enable-background:new 0 0 50 50;"
      xml:space="preserve"
    >
      <path
        class="fill-primary"
        d="M43.935,25.145c0-10.318-8.364-18.683-18.683-18.683c-10.318,0-18.683,8.365-18.683,18.683h4.068c0-8.071,6.543-14.615,14.615-14.615c8.072,0,14.615,6.543,14.615,14.615H43.935z"
      >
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
    <p class="mt-4 mb-8 mx-auto text-3xl">系統驗證中...</p>
  </div>
</div>

</template>

<script lang="ts" setup>
const props = defineProps({
  isVerifying: {
    type: Boolean,
    default: false
  }
})

</script>