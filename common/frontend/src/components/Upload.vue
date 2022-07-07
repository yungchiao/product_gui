<template>
<div class="uploadWrapper">
  <ul class="uploadList">
    <li v-for="file in files">
      <img :src="file.thumb" alt="">
      <span>Name: {{ file.name }}, Error: {{ file.error }}, Success: {{ file.success }}</span>
      <button class="delFileBtn" @click="remove(file)">remove</button>
    </li>
  </ul>

  <FileUpload
    ref="upload"
    v-model="files"
    :multiple="true"
    :maximum="10"
    :drop="true"
    class="uploadBtn"
    @input-file="inputFile"
  >
    Upload file
  </FileUpload>

  <span v-show="upload && upload.dropActive">Drag and drop here for upload</span>

</div>

</template>

<script lang="ts" setup>
import { ref, Ref } from 'vue'
import FileUpload, { VueUploadItem } from 'vue-upload-component'

let files: Ref<VueUploadItem[]> = ref([])
const upload = ref<any>(null)

const remove = (file: object) => upload.value.remove(file)

const inputFile = (newFile: any, oldFile: any) => {
  console.log('newFile type', newFile.name)
  console.log('oldFile type', typeof oldFile)
  if (newFile && oldFile) {
    // update
    if (newFile.active && !oldFile.active) {
      // beforeSend
      upload.value.update(newFile, { error: 'size' })
    }

    if (newFile.progress !== oldFile.progress) {
      // progress
    }

    if (newFile.error && !oldFile.error) {
      // error
    }

    if (newFile.success && !oldFile.success) {
      // success
    }
  }
  if (!newFile && oldFile) {
    // remove
    if (oldFile.success && oldFile.response.id) {

    }
  }
  // Automatically activate upload
  // if (Boolean(newFile) !== Boolean(oldFile) || oldFile.error !== newFile.error) {
  //   if (this.uploadAuto && !this.$refs.upload.active) {
  //     this.$refs.upload.active = true
  //   }
  // }
}

const inputFilter = (newFile: any, oldFile: any, prevent: any) => {
  if (newFile && !oldFile) {
    if (/(\/|^)(Thumbs\.db|desktop\.ini|\..+)$/.test(newFile.name)) {
      return prevent()
    }

    if (/\.(php5?|html?|jsx?)$/i.test(newFile.name)) {
      return prevent()
    }
  }
}

</script>

<style scoped>
li {
  @apply flex justify-between mb-2;
}
.uploadWrapper {
  @apply
    border-2 border-black
    border-dashed flex
    justify-center items-center
    px-10 py-10 flex-col;
}

.uploadList {
  @apply mb-6;
}

.uploadBtn {
  @apply
    border-2 border-black px-4 py-2 rounded
    hover:bg-black hover:text-white duration-300
    mb-4;
}

.delFileBtn {
  @apply
    border-2 border-black px-2 rounded
    hover:bg-black hover:text-white duration-300
    mx-2;
}

</style>