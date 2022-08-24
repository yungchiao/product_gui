<template>
<div class="left-0 top-0 w-full flex items-start flex-col">

  <div class="w-80">
    <div class="mb-6">
      <p class="font-medium text-lg mb-1">建立 新的Tumblebug 專案</p>
      <p class="font-normal	text-sm">專案設定會帶入到最後的程式碼輸出之中</p>
    </div>
    <div class="w-full relative pr-4 mb-3">
      <p class="font-medium text-sm">專案名稱</p>
      <input
        type="text"
        v-model="tumblebug.projectName"
        @input="onNameChange"
        class="h-10 outline-none border-2 border-black text-center w-full"
        :class="{ 'border-alert': tumblebug.errors.projectName.isError }"
        placeholder="專案名稱"
      />
      <div class="text-alert text-xs mt-0.5" v-if="tumblebug.errors.projectName.isError">
        <p class="w-full">此欄位必填。請輸入英文、中文、數字、底線符號(_)、連結符號(-)，長度限制3~100</p>
      </div>
     
    </div>
    <div class="upload">
      <p class="font-medium text-sm">上傳之前建立的 Python 原始碼</p>
      <Upload />
    </div>
  </div>
</div>

</template>

<script lang="ts" setup>
import { onMounted } from 'vue';
import { Upload } from '../../../../common/frontend/src/components';
import { useTumblebugStore } from '../store';

const tumblebug = useTumblebugStore()

const onNameChange = (e:any):void => {
  tumblebug.setProjectName(e.target.value);
}

onMounted(() =>{
  tumblebug.setProjectName(tumblebug.projectName);
})


</script>

<style scoped>

</style>
