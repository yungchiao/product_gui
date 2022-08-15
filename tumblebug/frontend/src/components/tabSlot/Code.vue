<template>
<div class="codeWrapper">
  <div class="pageTitle">原始碼 (Python 3.6+)</div>
  <div class="snippetFrame" v-if="sourceCode !== ''">
    <pre class="language-python line-numbers">
        <code>
          <div v-html="code"></div>
        </code>
      </pre>
  </div>
  <div class="btns" v-if="sourceCode !== ''">
    <button
      class="btn copy mr-4"
      :class="{ 'copySuccess': isCopySuccess }"
      @click="copyCode"
    >
      <p v-if="!isCopySuccess">複製到剪貼簿</p>
      <p v-else>複製成功</p>
    </button>
    <button class="btn download" @click="downloadCode">下載</button>
  </div>
</div>
</template>

<script lang="ts" setup>

import Prism from 'prismjs';
import 'prismjs/components/prism-python'
import 'prismjs/themes/prism-solarizedlight.css'
import { storeToRefs } from 'pinia';
import { computed, ref, onBeforeMount } from 'vue'
import { useTumblebugStore } from '../../store'
import useClipboard from 'vue-clipboard3'


onBeforeMount(() => {
  Prism.manual = true;
})


const tumblebug = useTumblebugStore()
const { toClipboard } = useClipboard()

const sourceCode = computed(() => tumblebug.sourceCode)
const sourceCodeId = computed(() => tumblebug.sourceCodeId)

const code = computed(() => {
  if (!sourceCode.value)
    return ""
  try {
    const formattedCode = Prism.highlight(tumblebug.sourceCode, Prism.languages.py, 'python')
    return formattedCode;
  } catch (e: any) {
    console.error("unable to resolve the incoming codes.")
    return sourceCode.value;
  }
})

const downloadCode = async () => {
  await tumblebug.getDownloadFile(sourceCodeId.value)
}

const isCopySuccess = ref<boolean>(false)
const copyCode = async () => {
  try {
    await toClipboard(sourceCode.value)
    isCopySuccess.value = true
  } catch(e) {
    console.error(e)
  }

  setTimeout(() => {
    isCopySuccess.value = false
  }, 1000)
}

</script>

<style scoped>

.codeWrapper {
  /* width: 1540px; */
  @apply py-12 px-14 flex flex-col;
}

.pageTitle {
  @apply text-2xl font-medium mb-8;
}

.snippetFrame {
  /* max-width: 1540px; */
  height: 55vh;
  overflow: scroll;
  @apply w-full border-2 border-black px-4 py-4;
}

.btns {
  @apply flex self-end mt-4;
}

.btn {
  @apply
    px-4 py-2 border-2 border-black
    text-black bg-transparent
    hover:text-white hover:bg-black
    duration-150 rounded;
}

.btn.copy {
  width: 132px;
  max-width: 100%;
}

.btn.copySuccess {
  background: #53FF53;
  @apply pointer-events-none border-transparent;
}

</style>
