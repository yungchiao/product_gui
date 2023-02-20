<template>
  <div class="flex ml-7 mr-3 my-7">
    <div class="w-1/5">
      <a-input-search class="mb-5" v-model:value="beaver.menuTreeSearchVal" placeholder="搜尋檔案名稱..." />
      <div class="w-full h-[76vh] overflow-auto pr-6">
        <a-directory-tree show-icon :expanded-keys="beaver.expandedKeys" :auto-expand-parent="autoExpandParent"
          :tree-data="data" :selectedKeys="[beaver.curEditorSelectedKeys]" @expand="onExpand" @select="beaver.setEditFile">
          <template #title="{ title }">
            <span v-if="title?.indexOf(searchValue) > -1">
              {{ title.substr(0, title?.indexOf(searchValue)) }}
              <span class="text-pink-600 font-bold">{{ searchValue }}</span>
              {{ title.substr(title?.indexOf(searchValue) + searchValue.length) }}
            </span>
            <span v-else>{{ title }}</span>
          </template>

          <template #switcherIcon="{ expanded, children }">
            <div v-if="(children?.length > 0)" class="h-full flex items-center justify-center">
              <PlayIcon class="text-gray-300 h-3 w-3 duration-150" :class="[expanded ? 'rotate-90' : '']" />
            </div>
          </template>

          <template #icon="{ children }">
            <div v-if="(children?.length === 0)" class="h-full flex items-center justify-center">
              <ExclamationCircleIcon class="w-4 h-4 text-red-700" />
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
              <select class="outline-none" v-model="beaver.editorStates.theme">
                <option v-for="theme in beaver.editorThemes" :value="theme.name">{{ theme.name }}</option>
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
          <button type="button"
            class="grow-0 px-8 py-3 inline-flex items-center rounded-md border border-transparent 
            bg-yellow-200 text-sm font-medium leading-4 text-gray-600 
            hover:bg-product-500 focus:outline-none focus:ring-2 focus:ring-product-500 
            focus:ring-offset-0"
            @click="triggerGetSharableLink">
            <ShareIcon class="-ml-0.5 mr-2 h-4 w-4" />
            分享叢集設定包
          </button>
          <button type="button" class="grow-0
                      bg-yellow-700 text-sm font-medium
                      text-white px-8 py-3 rounded-md
                      border border-gray-700 inline-flex items-center
                      hover:bg-yellow-900 leading-4" @click="beaver.getDownloadFile">
            <ArrowDownTrayIcon class="text-gray-50 -ml-0.5 w-4 h-4 mr-2" />
            <p>下載叢集設定包</p>
          </button>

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
            <VAceEditor v-model:value="beaver.editorStates.file" class="w-full h-full border border-black overflow-auto"
              :lang="beaver.editorStates.lang"
              :theme="beaver.editorStates.theme"
              :commands="{
                name: 'searchCommond',
                bindKey: { win: 'Ctrl-F', mac: 'Command-F' },
                exec: editorTextSearch
              }"
              @init="initCustomEditor"
              @change="beaver.fileChange"
            />
          </div>
          <div class="w-1/4 ml-5">
            <Remarks class="w-full h-full border border-gray-500 overflow-auto"></Remarks>
          </div>
        </div>
      </div>
    </div>
  </div>

<SharableLinkWindow :is-open="isSharableWindowOpen" :url="beaver.generatedUrl" :snippet="beaver.generatedSnippet"
  @close="isSharableWindowOpen = false"></SharableLinkWindow>
</template>

<script lang="ts" setup>
import { ref, watch, reactive, computed } from 'vue'
import { PlayIcon, ExclamationCircleIcon, PlusIcon, MinusIcon, CheckIcon, ArrowDownTrayIcon, ShareIcon } from '@heroicons/vue/20/solid'
import { DocumentDuplicateIcon } from '@heroicons/vue/24/outline'
import { useBeaverStore } from '../../store'

import 'ant-design-vue/dist/antd.css'
import type { TreeProps } from 'ant-design-vue'

import { VAceEditor } from 'vue3-ace-editor';
import extSearchbox from 'ace-builds/src-noconflict/ext-searchbox';
import '../aceConfig'
import SharableLinkWindow from '../SharableLinkWindow.vue'
import Remarks from '../Remarks.vue'

import useClipboard from 'vue-clipboard3'

const beaver = useBeaverStore()
beaver.getCustomAutoCompleteList()

const { toClipboard } = useClipboard()
const isCopySuccess = ref<boolean>(false)
const copyCurEditFile = async () => {
  try {
    await toClipboard(beaver.editorStates.file)
    isCopySuccess.value = true
  } catch(e) {
    console.log("copy error", e)
  }

  setTimeout(() => {
    isCopySuccess.value = false
  }, 1000)
}

const isSharableWindowOpen = ref<boolean>(false)
const editorInstance = ref<any>()
const editorFonSize = ref<number>(12)
const triggerGetSharableLink = async () => {
  const isSuccess = await beaver.getSharedLink()
  if (isSuccess)
    isSharableWindowOpen.value = true
  else
    beaver.displayNotification(true, 'alert', '無法取得分享連結', true, 5000)
}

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
      callback(null, beaver.customAutoCompleteList.map((word: string) => {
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
const data = ref<TreeProps['treeData']>(beaver.editorMenuTreeData)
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

const searchValue = computed(() => beaver.menuTreeSearchVal)
const expandedId = computed(() => beaver.expandedId)
const autoExpandParent = ref<boolean>(true);

const onExpand = (keys: string[]) => beaver.updateExpandedKeys(keys)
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
    beaver.updateExpandedKeys(expandedKeys)
  }
}, { immediate: true, deep: true })

watch(searchValue, value => {
  const expandedKeys = expanded(value)

  if (value.length !== 0) {
    beaver.updateExpandedKeys(expandedKeys)
    beaver.updateMenuTreeSearchVal(value);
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
  @apply py-2 px-3;
}

.ant-tree-title {
  @apply text-base my-2 whitespace-nowrap;
}
</style>
