<template>
<div>
  <AlertPopup
    :title="alertPopupTitle"
    :description="alertPopupDescription"
    :isOpen="mainStore.isAlertPopupOpen"
    @confirm="mainStore.deletePostworkProgramItemAt(curActiveProgramItemIdx)"
    @cancel="mainStore.setIsOpenAlertPopup(false)"
  />

  <p class="text-3xl font-bold text-product-300 mb-6">設定 Postwork</p>
  <div class="bg-white py-7 px-14 rounded-lg">
    <div class="grid grid-cols-1 gap-4 items-start lg:grid-cols-3 lg:gap-32">
      <div class="grid grid-cols-1 lg:col-span-1">
        <p class="text-lg font-medium text-product-700 mb-5">Postwork 程序</p>
        <ItemEditor
          :list="mainStore.getPostworkCurProgramList"
          :activeItemIdx="curActiveProgramItemIdx"
          @add="mainStore.setIsOpenItemCreator(true)"
          @delete="deleteItem"
          @changed="mainStore.setPostworkCurActiveProgramItemIdx"
        >
          <template #linkCreater>
            <ItemCreator
              :isOpen="mainStore.isItemCreatorOpen"
              :name="creatorName"
              :isEnabled="!mainStore.postworkView.errors.postworkName.isError"
              @confirm="confirm"
              @cancel="mainStore.setIsOpenItemCreator(false)"
            >
              <template #name>
                <p class="text-sm font-medium text-gray-700 mb-2">名稱</p>
                <TextInput class="w-full text-left"
                  :placeholder="myPostworkNamePlaceholder"
                  :isEnabled="myPostworkNameIsEnabled"
                  :defVal="mainStore.postworkView.postworkName"
                  :isError="mainStore.postworkView.errors.postworkName.isError"
                  :errorMessage="mainStore.postworkView.errors.postworkName.errorRes"
                  @changed="mainStore.setPostworkName"
                />
              </template>

              <template #select>
                <div class="flex flex-col items-start w-1/3">
                  <p class="text-sm font-medium text-gray-700 mb-2">類別</p>
                  <Dropdown
                    class="text-left w-full"
                    :list="mainStore.postworkView.postworkProgramTypes"
                    @changed="mainStore.setPostworkKind"
                  />
                </div>
              </template>
            </ItemCreator>
          </template>
        </ItemEditor>
      </div>

      <div class="grid grid-cols-1 lg:col-span-2 h-full relative">
        <slot name="forwardBackwardButtonGroup"></slot>
        <div v-if="mainStore.hasSelectedPostworkProgramItem">
          <template v-for="(item, index) in mainStore.getPostworkCurProgramList">
            <KeepAlive>
              <component
                v-if="index === curActiveProgramItemIdx"
                :is="mainStore.getPostworkTypeCom"
                :data="item"
              />
            </KeepAlive>
          </template>
        </div>
        <div v-else class="flex flex-col items-center justify-center">
          <div>
            <p class="text-lg font-medium text-product-900 mb-2">您目前沒有選擇任何的 Postwork...</p>
            <p class="text-sm font-normal text-product-500">請用左側列表的「新增」按鈕選擇程序</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</div>

</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { ItemEditor, ItemCreator } from '../common'
import { TextInput, Dropdown, AlertPopup } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mainStore = useMoleStore()

mainStore.setPostworkName("")

const myPostworkNamePlaceholder = ref<string>("")
const myPostworkNameIsEnabled = ref<boolean>(true)

let alertPopupTitle = ref<string>("確定要刪除這個項目嗎")
let alertPopupDescription = ref<string>("")

const creatorName = ref<string>("新增 Postwork")

const confirm = () => {
  mainStore.addPostworkProgramItem()
  mainStore.setIsOpenItemCreator(false)
}

const deleteItem = () => {
  if (!mainStore.hasSelectedPostworkProgramItem) return
  mainStore.setIsOpenAlertPopup(true)
}

const getCurDeleteTarget = computed(() => mainStore.getPostworkCurProgramList[curActiveProgramItemIdx.value]?.id)
const curActiveProgramItemIdx = computed(() => mainStore.postworkView.curActiveProgramItemIdx)

watch(curActiveProgramItemIdx, (newNum, oldNum) => {
  if (newNum !== oldNum && newNum !== -1) {
    alertPopupDescription.value = `即將要刪除 ${getCurDeleteTarget.value}`
  }
}, { immediate: true })

</script>
