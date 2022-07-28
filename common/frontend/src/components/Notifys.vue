<template>
<div class="notifyWrapper">
  <div class="notifyInner">
    <template v-if="state === 'fail' || state === 'stop'">
      <svg
        class="exclamation"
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
        <p>系統驗證失敗，請再試一次</p>
        <div class="systemText">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, alias!
        </div>
      </template>
      <template v-if="state === 'stop'">
        <p>您的工作階段已終止，請稍候再試</p>
        <div class="systemText">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium, commodi?
        </div>
      </template>
    </template>
  </div>
</div>
</template>

<script lang="ts" setup>
const props = defineProps({
  params: {
    type: Object,
    required: true
  }
})

const { route } = props.params
const state = route.params.state

</script>

<style scoped>
p {
  @apply mt-4 mb-8 mx-auto text-3xl;
}

.notifyWrapper {
  @apply
    fixed top-0 left-0 w-full h-full
    flex justify-center items-center
    text-2xl z-50 bg-white;
}

.notifyInner {
  width: 600px;
  @apply
    flex justify-center
    items-center flex-col;
}

.exclamation {
  @apply w-20 h-20
}

.systemText {
  @apply
    border-4 border-black
    p-10 w-full relative text-xl;
}

.systemText:after {
  content: "系統訊息";
  @apply
    absolute -top-4 left-1/2
    bg-white px-1 -translate-x-1/2;
}

</style>
