<template>
<div class="codeWrapper">
  <div class="pageTitle">Result (Vallina Python)</div>
  <div class="snippetFrame" v-if="code !== ''">
    <code>
      {{ code }}
    </code>
  </div>
</div>

</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useSourceStore } from '../../store'

const source = useSourceStore()
const code = computed(() => source.sourceCode)

</script>

<style scoped>
code {
  word-break: break-word;
}

.codeWrapper {
  width: 1540px;
  @apply py-12 px-14 flex flex-col;
}

.pageTitle {
  @apply text-2xl font-medium mb-8;
}

.snippetFrame {
  max-width: 1540px;
  @apply w-full border-2 border-black px-4 py-4;
}

</style>
