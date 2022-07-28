<template>
<div class="verifyWrapper">
  <div class="verifyInner">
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
  <p>系統驗證中...</p>
  </div>
</div>
</template>

<script lang="ts" setup>

</script>

<style scoped>
p {
  @apply mt-4 mb-8 mx-auto text-3xl;
}

.verifyWrapper {
  @apply
    fixed top-0 left-0 w-full h-full
    flex justify-center items-center
    text-2xl z-50 bg-white;
}

.verifyInner {
  width: 600px;
  @apply
    flex justify-center
    items-center flex-col;
}

.spinner {
  animation: rotator 1.4s linear infinite;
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
  @apply stroke-primary origin-center;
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