<template>
<div
  class="loadingIndicatorWrapper"
  :class="{ 'isLoading': isVisible }"
>
  <svg
    class="spinner"
    width="40px"
    height="40px"
    viewBox="0 0 66 66"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      class="path"
      fill="none"
      stroke-width="6"
      stroke-linecap="round"
      cx="33" cy="33" r="30"></circle>
  </svg>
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

<style scoped>
.loadingIndicatorWrapper {
  @apply
    w-screen h-screen fixed top-0 left-0
    opacity-0 invisible duration-300;
}

.loadingIndicatorWrapper.isLoading {
  @apply opacity-100 visible;
}

.spinner {
  animation: rotator 1.4s linear infinite;
  @apply
    absolute top-2/4 left-2/4
    translate-x-2/4 translate-y-2/4;
}

@keyframes rotator {
	0% {
		transform: rotate(0deg);
	}
	100% {
		transform: rotate(270deg);
	}
}

.path {
  @apply stroke-primary origin-center	;
  stroke-dasharray: 187;
  stroke-dashoffset: 0;
  animation: dash 1.4s ease-in-out infinite;
}

@keyframes dash {
  0% {
    stroke-dashoffset: 187;
  }
  50% {
    stroke-dashoffset: 46.75;
    transform: rotate(135deg);
  }
  100% {
    stroke-dashoffset: 187;
    transform: rotate(380deg);
  }
}

</style>
