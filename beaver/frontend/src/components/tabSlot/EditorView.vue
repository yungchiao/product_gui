<template>
<div class="flex ml-7 mr-3 my-7">
  <div class="w-1/5">
    <p class="font-bold text-md mb-4">curEditFile: {{ beaver.curEditFileKey }}</p>
    <a-input-search class="mb-5" v-model:value="searchValue" placeholder="Files Filter" />
    <div class="w-full h-[76vh] overflow-auto pr-6">
      <a-directory-tree
        show-icon
        :expanded-keys="expandedKeys"
        :auto-expand-parent="autoExpandParent"
        :tree-data="data"
        @expand="onExpand"
        @select="beaver.setEditFile"
      >
        <template #title="{ title }">
          <span v-if="title.indexOf(searchValue) > -1">
            {{ title.substr(0, title.indexOf(searchValue)) }}
            <span class="text-pink-600 font-bold">{{ searchValue }}</span>
            {{ title.substr(title.indexOf(searchValue) + searchValue.length) }}
          </span>
          <span v-else>{{ title }}</span>
        </template>

        <template #switcherIcon="{ expanded, children }">
          <div v-if="(children?.length > 0)" class="h-full flex items-center justify-center">
            <PlayIcon
              class="text-gray-300 h-3 w-3 duration-150"
              :class="[expanded ? 'rotate-90' : '']"
            />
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
      <div class="flex border-b-1 pb-2 mb-4">
        <div class="flex mr-6">
          <p class="mr-2">lang:</p>
          <select class="border border-black outline-none" v-model="beaver.editorStates.lang">
            <option v-for="lang in beaver.editorLangs" :value="lang.name">{{ lang.name }}</option>
          </select>
        </div>
        <div class="flex">
          <p class="mr-2">theme:</p>
          <select class="border border-black outline-none" v-model="beaver.editorStates.theme">
            <option v-for="theme in beaver.editorThemes" :value="theme.name">{{ theme.name }}</option>
          </select>
        </div>
      </div>

      <div class="flex items-center justify-between mb-4 pr-5">
        <p class="text-lg font-normal">編輯 Beaver 設定檔</p>
        <button
          class="
            bg-yellow-700 text-sm font-medium
            text-white px-20 py-3 rounded-md
            border border-gray-700
          "
          @click="beaver.getDownloadFile"
        >Save As...</button>
      </div>

      <div class="flex w-full h-[73vh] overflow-auto pr-5">
        <VAceEditor
          v-model:value="beaver.editorStates.file"
          class="w-3/4 h-full border border-black overflow-auto"
          :lang="beaver.editorStates.lang"
          :theme="beaver.editorStates.theme"
          :options="{
            useWorker: true,
            enableBasicAutocompletion: true,
            enableSnippets: true,
            enableLiveAutocompletion: true,
            showPrintMargin: false
          }"
          :commands="{
            name: 'searchCommond',
            bindKey: {win: 'Ctrl-F',  mac: 'Command-F'},
            exec: editorTextSearch
          }"
          @init="initCustomEditor"
          @change="beaver.fileChange"
        />
        <div class="w-1/4 ml-5">
          <div class="flex items-center justify-center w-full h-full border border-black">
            <p>Beaver Detail Description</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref, watch, reactive } from 'vue'
import { PlayIcon, ExclamationCircleIcon } from '@heroicons/vue/20/solid'
import { useBeaverStore } from '../../store'

import 'ant-design-vue/dist/antd.css'
import type { TreeProps } from 'ant-design-vue'

import { VAceEditor } from 'vue3-ace-editor';
import extSearchbox from 'ace-builds/src-noconflict/ext-searchbox';
import '../aceConfig'

const beaver = useBeaverStore()

const initCustomEditor = (editor: any) => {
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
            meta: "custom"
          }
        })
      )
    }
  }
  editor.completers = [customCompleter]
}

// 開啟editor search
const editorTextSearch = () => extSearchbox.Search()

// 原始資料
const data = ref<TreeProps['treeData']>(beaver.editorData)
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

const expandedKeys = ref<(string | number | any)[]>([]);
const searchValue = ref<string>('');
const autoExpandParent = ref<boolean>(true);

const onExpand = (keys: string[]) => {
  expandedKeys.value = keys;
  autoExpandParent.value = false;
};

watch(searchValue, value => {
  const expanded = flatDataList
    .map((item: { [key: string]: any }) => {
      if (item.title.indexOf(value) > -1) {
        return getParentKey(item.key, data.value);
      }
      return null;
    })
    .filter((item, i, self) => item && self.indexOf(item) === i);

  expandedKeys.value = expanded;
  searchValue.value = value;
  autoExpandParent.value = true;
});

</script>

<style>
/* ant-design: 自訂樣式(用tailwind覆蓋ant design) */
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
