<template>
<div class="uploadWrapper"
  @dragover="dragEvent('over')"
  @dragleave="dragEvent('leave')"
  @dragend="dragEvent('end')"
  @drop="dragEvent('drop')"
  :class="{ 'isDrag': isDrag }"
>
  <div class="controlGroup">
    <p class="drapHint">Drag and drop here for upload</p>
    <FileUpload
      class="uploadBtn"
      ref="upload"
      v-model="files"
      :multiple="multiple"
      :maximum="maximum"
      :drop="true"
      :post-action="postAction"
      :put-action="putAction"
      :accept="accept"
      :extensions="extensions"
    >
      Upload File
    </FileUpload>

    <div class="buttonGroup">
      <button
        class="btn startUpload"
        v-show="!upload || !upload.active"
        @click="upload.active = true"
      >
        Start Upload
      </button>
      <button
        v-if="filesLen > 1"
        class="btn removeAll"
        @click="removeAll"
      >
        remove all
      </button>
    </div>
  </div>

  <ul v-if="filesLen > 1" class="uploadList">
    <li v-for="(file, idx) in files">
      <p class="fileDetail">
        <span>{{ idx + 1 }}.</span>
        <span><b>FileName:</b> {{ file.name }}, </span>
        <span v-if="file.error !== ''"><b>Error:</b> {{ file.error }}, </span>
        <span><b>Success:</b> {{ file.success }}</span>
      </p>
      <button class="btn remove" @click="remove(file)">remove</button>
    </li>
  </ul>

</div>

</template>

<script lang="ts" setup>
import { ref, Ref, toRefs, computed } from 'vue'
import FileUpload, { VueUploadItem } from 'vue-upload-component'

const props = defineProps({
  postAction: {
    type: String,
    default: ""
  },
  putAction: {
    type: String,
    default: ""
  },
  multiple: {
    type: Boolean,
    default: true
  },
  maximum: {
    type: Number,
    default: 5
  },
  accept: {
    type: String,
    default: undefined
  },
  extensions: {
    type: String || RegExp || Array,
    default: undefined
  }
})

const {
  postAction,
  putAction,
  multiple,
  maximum,
  accept,
  extensions
} = toRefs(props)

let files: Ref<VueUploadItem[]> = ref([])
const upload = ref<any>(null)
const isDrag = ref<boolean>(false)

const remove = (file: object) => upload.value.remove(file)
const removeAll = () => files.value.forEach((item: object) => upload.value.remove(item))
const filesLen = computed(() => files.value.length)

const dragEvent = ((type: string) => {
  if (
    type === 'end' ||
    type === 'leave' ||
    type === 'drop'
  ) {
    isDrag.value = false
  } else if (type === 'over') isDrag.value = true
  else return
})

const inputFiles = (
  newFile: VueUploadItem | undefined,
  oldFile: VueUploadItem | undefined
) => {
  console.log('newFile', newFile)
  console.log('oldFile', oldFile)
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

  }
}

const inputFilter = (
  newFile: VueUploadItem | undefined,
  oldFile: VueUploadItem | undefined,
  prevent: (prevent?: boolean) => boolean
) => {
  if (newFile && !oldFile) {}
}

</script>

<style scoped>
li {
  @apply flex justify-between mb-2;
}

li:last-of-type {
  @apply mb-0;
}

.uploadWrapper {
  min-width: 400px;
  @apply
    border-2 border-black
    border-dashed flex
    justify-center items-center
    px-10 py-10 flex-col relative
    overflow-hidden rounded-lg
    duration-150;
}

.uploadWrapper.isDrag {
  background: rgba(0,0,0,0.2);
}

.controlGroup {
  @apply text-center;
}

.uploadList {
  @apply mt-10;
}

.btn {
  @apply
    border-2 border-black rounded
    hover:bg-black hover:text-white
    duration-150 text-sm;
}

.uploadBtn {
  @apply px-4 py-2 rounded mb-2 bg-primary text-white;
}

.remove, .startUpload, .removeAll {
  @apply px-2 py-1 rounded;
}

.remove {
  @apply ml-8;
}

.startUpload, .removeAll {
  @apply mx-2;
}

.fileDetail > span:first-of-type {
  @apply mr-2;
}

.drapHint {
  @apply mb-6;
}

</style>
