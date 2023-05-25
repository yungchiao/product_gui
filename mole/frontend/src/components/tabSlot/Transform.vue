<template>
<div>
  <AlertPopup
    :title="alertPopupTitle"
    :description="alertPopupDescription"
    :isOpen="mole.isAlertPopupOpen"
    @confirm="mole.deleteTransformProgramItemAt(curActiveProgramItemIdx)"
    @cancel="mole.setIsOpenAlertPopup(false)"
  />

  <p class="text-3xl font-bold text-product-300 mb-10">設定資料轉化方式</p>
  <div class="bg-white pt-7 pb-14 px-14 rounded-lg">
    <div class="grid grid-cols-1 gap-4 items-start lg:grid-cols-3 lg:gap-32">
      <div class="grid grid-cols-1 lg:col-span-1">
        <p class="text-lg font-medium text-product-700 mb-5">轉化程序</p>
        <ItemEditor
          :list="mole.getTransformCurProgramList"
          :activeItemIdx="curActiveProgramItemIdx"
          @add="mole.setIsOpenItemCreator(true)"
          @delete="deleteItem"
          @changed="mole.setTransformCurActiveProgramItemIdx"
        >
          <template #linkCreater>
            <ItemCreator
              :isOpen="mole.isItemCreatorOpen"
              :name="creatorName"
              :isEnabled="!mole.transformView.errors.transformName.isError"
              @confirm="confirm"
              @cancel="mole.setIsOpenItemCreator(false)"
            >
              <template #name>
                <p class="text-sm font-medium text-gray-700 mb-2">
                  <span class="text-red-600 mr-1">(必填)</span>名稱
                </p>
                <TextInput class="w-full text-left"
                  :placeholder="myTransformNamePlaceholder"
                  :isEnabled="myTransformNameIsEnabled"
                  :defVal="mole.transformView.transformName"
                  :isError="mole.transformView.errors.transformName.isError"
                  :errorMessage="mole.transformView.errors.transformName.errorRes"
                  @changed="mole.setTransformName"
                />
              </template>

              <template #select>
                <div class="flex flex-col items-start w-1/3">
                  <p class="text-sm font-medium text-gray-700 mb-2">程序</p>
                  <Dropdown
                    class="text-left w-full"
                    :list="mole.transformView.transformProgramTypes"
                    @changed="mole.setTransformKind"
                  />
                </div>
              </template>
            </ItemCreator>
          </template>
        </ItemEditor>
      </div>

      <div class="grid grid-cols-1 lg:col-span-2 h-full relative">
        <slot name="forwardBackwardButtonGroup"></slot>
        <div v-if="mole.hasSelectedTransformProgramItem">
          <template v-for="(item, index) in mole.getTransformCurProgramList">
            <KeepAlive>
              <component
                v-if="index === curActiveProgramItemIdx"
                :is="mole.getTransformTypeCom"
                :data="item"
              />
            </KeepAlive>
          </template>
        </div>
        <div v-else class="flex flex-col items-center justify-center">
          <div>
            <p class="text-lg font-medium text-product-900 mb-2">您目前沒有選擇任何轉化的程序...</p>
            <p class="text-sm font-normal text-product-500">請用左側列表的「新增」按鈕選擇資料轉化程序</p>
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

const mole = useMoleStore()

mole.setTransformName("")

const myTransformNamePlaceholder = ref<string>("")
const myTransformNameIsEnabled = ref<boolean>(true)

let alertPopupTitle = ref<string>("確定要刪除這個項目嗎")
let alertPopupDescription = ref<string>("")

const creatorName = ref<string>("選擇轉化程序")

const confirm = () => {
  mole.addTransformProgramItem()
  mole.setIsOpenItemCreator(false)
}

const deleteItem = () => {
  if (!mole.hasSelectedTransformProgramItem) return
  mole.setIsOpenAlertPopup(true)
}

const getCurDeleteTarget = computed(() => mole.getTransformCurProgramList[curActiveProgramItemIdx.value]?.id)
const curActiveProgramItemIdx = computed(() => mole.transformView.curActiveProgramItemIdx)

watch(curActiveProgramItemIdx, (newNum, oldNum) => {
  if (newNum !== oldNum && newNum !== -1) {
    alertPopupDescription.value = `即將要刪除 ${getCurDeleteTarget.value}`
  }
}, { immediate: true })

</script>
