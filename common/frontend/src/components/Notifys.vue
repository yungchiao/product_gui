<template>
<div class="
  fixed top-0 left-0 w-screen h-screen
  flex justify-center items-center
  text-2xl z-50 bg-white"
>
  <div class="flex justify-center items-center flex-col">
    <template v-if="state === 'fail' || state === 'stop'">
      <svg
        class="w-20 h-20"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fill-rule="evenodd"
          d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
          clip-rule="evenodd"
        />
      </svg>
      <template v-if="state === 'fail'">
        <p class="mt-4 mb-8 mx-auto text-3xl">系統驗證失敗，請再試一次</p>
        <div class="border-4 border-black p-10 w-full relative text-xl">
          <p class="absolute -top-4 left-1/2 bg-white px-1 -translate-x-1/2">系統訊息</p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, alias!
        </div>
      </template>
      <template v-if="state === 'stop'">
        <p class="mt-4 mb-8 mx-auto text-3xl">您的工作階段已終止，請稍候再試</p>
        <div class="border-4 border-black p-10 w-full relative text-xl">
          <p class="absolute -top-4 left-1/2 bg-white px-1 -translate-x-1/2">系統訊息</p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium, commodi?
        </div>
      </template>
    </template>
  </div>
</div>
</template>

<script lang="ts" setup>
import { toRefs, PropType } from 'vue'
const props = defineProps({
  state: {
    type: String as PropType<"stop" | "fail">,
    required: true
  }
})

const { state } = toRefs(props)

</script>
