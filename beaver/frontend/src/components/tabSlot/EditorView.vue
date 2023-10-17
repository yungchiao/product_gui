<template>
  <div class="flex ml-7 mr-3 my-7">
    <div class="w-1/5">
      <button
        class="
          mb-2 py-2 px-10 text-base rounded-md font-medium
          flex justify-center items-center bg-sky-600
          text-white shadow-sm
        "
        @click="mainStore.setCurTabPos('serviceSetting')"
      >
        <ArrowLeftIcon class="w-5 mr-4" />
        <p>回到服務設定</p>
      </button>

      <a-input-search class="mb-5" v-model:value="mainStore.menuTreeSearchVal" placeholder="搜尋檔案名稱..." />
      <div class="w-full h-[76vh] overflow-auto pr-6">
        <a-directory-tree
          :expanded-keys="mainStore.expandedKeys"
          :auto-expand-parent="autoExpandParent"
          :tree-data="data"
          :selectedKeys="[mainStore.curEditorSelectedKeys]"
          @expand="onExpand"
          @select="mainStore.setEditFile"
        >
          <template #title="{ title }">
            <span v-if="title?.indexOf(searchValue) > -1">
              {{ title.substr(0, title?.indexOf(searchValue)) }}
              <span class="text-pink-600 font-bold">{{ searchValue }}</span>
              {{ title.substr(title?.indexOf(searchValue) + searchValue.length) }}
            </span>
            <span v-else>{{ title }}</span>
          </template>

          <template #icon="{ children, expanded }">
            <div class="h-full flex items-center justify-center">
              <PlayIcon
                v-if="children?.length > 0"
                class=" h-3 w-3 duration-150"
                :class="[expanded ? 'rotate-90 text-gray-600' : 'text-gray-300']"
              />
              <ExclamationCircleIcon
                v-if="children?.length === 0"
                class="w-4 h-4 text-red-700"
              />
            </div>
          </template>
        </a-directory-tree>
      </div>
    </div>

    <div class="bg-black w-[1px] h-[86vh] mr-6 ml-3"></div>

    <div class="w-4/5 flex">
      <div class="w-full mr-4">
        <div class="flex mb-4 items-center">
          <div class="flex items-center mr-14">
            <p class="mr-3 font-normal text-lg">佈景主題</p>
            <div class="shadow-sm border px-3 py-1.5 border-gray-300 text-sm font-medium rounded-md">
              <select class="outline-none" v-model="mainStore.editorStates.themeStyle">
                <option v-for="theme in mainStore.editorThemes" :value="theme.name">{{ theme.name }}</option>
              </select>
            </div>
          </div>
          <div class="flex items-center">
            <p class="text-lg font-normal mr-3">字型大小</p>
            <div>
              <button class="rounded-l-md border border-gray-300 text-lg px-2 py-2"
                :class="[editorFonSize <= 12 ? 'pointer-events-none' : '']" @click="fontSizeMinus">
                <MinusIcon class="w-4 h-4 duration-150" :class="[editorFonSize <= 12 ? 'text-gray-300' : 'text-black']" />
              </button>
              <button class="rounded-r-md border border-gray-300 border-l-0 text-lg px-2 py-2" @click="fontSizePlus">
                <PlusIcon class="w-4 h-4 text-black" />
              </button>
            </div>
          </div>
        </div>

        <div class="flex flex-row mb-3 pr-5 gap-4 items-center">
          <p class="flex-1 text-lg font-normal">編輯 Beaver 設定檔</p>
          <div class="flex grow-0 items-center">
            <div class="border-2 border-green-500 rounded-full w-4 h-4 flex items-center justify-center mr-1">
              <CheckIcon class="w-2.5 text-green-500" />
            </div>
            <p class="text-xs text-gray-400">您的修改會自動儲存，除非您關閉視窗或重建設定</p>
          </div>
        </div>

        <div class="flex w-full h-[73vh] overflow-auto pr-5">
          <div class="w-full relative">
            <button
              class="
                absolute right-0 top-0 text-sm z-10 mt-3
                font-medium border mr-3 justify-center
                px-3 py-3 rounded-md flex items-center duration-100"
              :class="[isCopySuccess ? 'text-lime-400 border-lime-400' : 'text-gray-100 border-gray-100']"
              @click="copyCurEditFile"
            >
              <DocumentDuplicateIcon
                class="w-5 text-gray-100 mr-2 duration-100"
                :class="[isCopySuccess ? 'text-lime-400' : 'text-gray-100']"
              />
              <p>Copy</p>
            </button>
            <VAceEditor v-model:value="mainStore.editorStates.fileContent" class="w-full h-full border border-black overflow-auto"
              :lang="mainStore.editorStates.fileLang"
              :theme="mainStore.editorStates.themeStyle"
              :commands="{
                name: 'searchCommond',
                bindKey: { win: 'Ctrl-F', mac: 'Command-F' },
                exec: editorTextSearch
              }"
              @init="initCustomEditor"
              @change="mainStore.updateChangedFileInEditor(mainStore.originalData)"
            />
          </div>
          <div class="w-1/4 ml-5">
            <Remarks class="w-full h-full border border-gray-500 overflow-auto"></Remarks>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, reactive, computed } from 'vue'
import { PlayIcon, ExclamationCircleIcon, PlusIcon, MinusIcon, CheckIcon, ArrowLeftIcon } from '@heroicons/vue/20/solid'
import { DocumentDuplicateIcon } from '@heroicons/vue/24/outline'
import { useBeaverStore } from '../../store'

import 'ant-design-vue/dist/antd.css'
import type { TreeProps } from 'ant-design-vue'

import { VAceEditor } from 'vue3-ace-editor';
import extSearchbox from 'ace-builds/src-noconflict/ext-searchbox';
import '../aceConfig'
import Remarks from '../Remarks.vue'

import useClipboard from 'vue-clipboard3'

const mainStore = useBeaverStore()
mainStore.getCustomAutoCompleteList()

const { toClipboard } = useClipboard()
const isCopySuccess = ref<boolean>(false)
const copyCurEditFile = async () => {
  try {
    await toClipboard(mainStore.editorStates.fileContent)
    isCopySuccess.value = true
  } catch(e) {
    console.log("copy error", e)
  }

  setTimeout(() => {
    isCopySuccess.value = false
  }, 1000)
}

const editorInstance = ref<any>()
const editorFonSize = ref<number>(12)

const fontSizePlus = () => editorInstance.value.setFontSize(++editorFonSize.value)
const fontSizeMinus = () => {
  if (editorFonSize.value <= 12) {
    return
  }

  editorInstance.value.setFontSize(--editorFonSize.value)
}

const initCustomEditor = (editor: any) => {
  editorInstance.value = editor

  const customCompleter = {
    getCompletions: (
      editor: any,
      session: any,
      pos: any,
      prefix: any,
      callback: any
    ) => {
      callback(null, mainStore.customAutoCompleteList.map((word: string) => {
        return {
          caption: word,
          value: word,
          meta: "system"
        }
      })
      )
    }
  }
  editor.setOptions({
    useWorker: true,
    enableBasicAutocompletion: true,
    enableSnippets: true,
    enableLiveAutocompletion: true,
    showPrintMargin: false
  })

  editor.completers?.push(customCompleter)
}

// 開啟editor search
const editorTextSearch = () => extSearchbox.Search()

// 原始資料
const data = ref<TreeProps['treeData']>(mainStore.editorMenuTreeData)
// 攤平後的原始資料
const flatDataList: TreeProps['treeData'] = reactive([])

// 將原始資料攤平
const generateList = (data: TreeProps['treeData'] = []) => {
  for (let i = 0; i < data.length; i++) {
    const node = data[i];
    const key = node.key;

    flatDataList.push({ key, title: key });
    if (node.children) {
      generateList(node.children);
    }
  }
};
generateList(data.value);

// 取得找到目標的父節點
const getParentKey = (
  key: string | number,
  tree: TreeProps['treeData'] = [],
): string | number | undefined => {
  let parentKey;

  for (let i = 0; i < tree.length; i++) {
    const node = tree[i];
    if (node.children) {
      if (node.children.some(item => item.key === key)) {
        parentKey = node.key;
      } else if (getParentKey(key, node.children)) {
        parentKey = getParentKey(key, node.children);
      }
    }
  }

  return parentKey;
};

const searchValue = computed(() => mainStore.menuTreeSearchVal)
const expandedId = computed(() => mainStore.expandedId)
const autoExpandParent = ref<boolean>(true);

const onExpand = (keys: string[]) => {
  mainStore.updateExpandedKeys(keys)

  const currSelectFilePath = keys[keys.length - 1]
  const currSelectTarget = currSelectFilePath.split("/")
  const splitCurrTarget = currSelectTarget[currSelectTarget.length - 1].split(".")
  const isTargetFolder = splitCurrTarget.length > 1

  autoExpandParent.value = isTargetFolder
}

const expanded = (val: string) => {
  return flatDataList
    .map((item: { [key: string]: any }) => {
      if (item.title.indexOf(val) > -1) {
        return getParentKey(item.key, data.value)
      }
      return null
    })
    .filter((item, i, self) => item && self.indexOf(item) === i)
}

watch(expandedId, val => {
  if (val) {
    const expandedKeys = expanded(val)
    mainStore.updateExpandedKeys(expandedKeys)
  }
}, { immediate: true, deep: true })

watch(searchValue, value => {
  const expandedKeys = expanded(value)

  if (value.length !== 0) {
    mainStore.updateExpandedKeys(expandedKeys)
    mainStore.updateMenuTreeSearchVal(value);
    autoExpandParent.value = true;
  }
}, { immediate: true, deep: true });

</script>

<style>
/* ant-design: 自訂樣式(用tailwind覆蓋ant design) */
p {
  @apply mb-0;
}

.ant-tree.ant-tree-directory .ant-tree-treenode .ant-tree-node-content-wrapper.ant-tree-node-selected {
  @apply text-black bg-amber-400 rounded-md;
}

.ant-tree.ant-tree-block-node .ant-tree-list-holder-inner .ant-tree-node-content-wrapper {
  @apply flex justify-start items-center py-0;
}

.ant-tree.ant-tree-directory .ant-tree-treenode::before {
  @apply hidden;
}

.ant-tree .ant-tree-node-content-wrapper {
  @apply p-2 w-auto;
}

.ant-tree-title {
  @apply text-base my-2 whitespace-nowrap;
}

.ant-tree-switcher {
  @apply hidden;
}
</style>
