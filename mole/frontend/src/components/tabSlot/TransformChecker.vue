<template>
<div>
  <AlertPopup
    :title="alertPopupTitle"
    :description="alertPopupDescription"
    :isOpen="mainStore.isAlertPopupOpen"
    @confirm="mainStore.deleteTransformCheckerProgramItemAt(curActiveProgramItemIdx)"
    @cancel="mainStore.setIsOpenAlertPopup(false)"
  />

  <p class="text-3xl font-bold text-product-300 mb-6">設定 Checker</p>
  <div class="bg-white pt-7 pb-14 px-14 rounded-lg">
    <div class="grid grid-cols-1 gap-4 items-start lg:grid-cols-3 lg:gap-32">
      <div class="grid grid-cols-1 lg:col-span-1">
        <p class="text-lg font-medium text-product-700 mb-5">Checker 清單</p>
        <ItemEditor
          :list="mainStore.getTransformCheckerCurProgramList"
          :activeItemIdx="curActiveProgramItemIdx"
          @add="mainStore.setIsOpenItemCreator(true)"
          @delete="deleteItem"
          @changed="mainStore.setTransformCheckerCurActiveProgramItemIdx"
        >
          <template #linkCreater>
            <ItemCreator
              :isOpen="mainStore.isItemCreatorOpen"
              :name="creatorName"
              :isEnabled="!mainStore.transformCheckerView.errors.checkerName.isError"
              @confirm="confirm"
              @cancel="mainStore.setIsOpenItemCreator(false)"
            >
              <template #name>
                <p class="text-sm font-medium text-gray-700 mb-2">
                  <span class="text-red-600 mr-1">(必填)</span>名稱
                </p>
                <TextInput class="w-full text-left"
                  :placeholder="myCheckerNamePlaceholder"
                  :isEnabled="myCheckerNameIsEnabled"
                  :defVal="mainStore.transformCheckerView.checkerName"
                  :isError="mainStore.transformCheckerView.errors.checkerName.isError"
                  :errorMessage="mainStore.transformCheckerView.errors.checkerName.errorRes"
                  @changed="mainStore.setTransformCheckerName"
                />
              </template>

              <template #select>
                <div class="flex flex-col items-start w-1/3">
                  <p class="text-sm font-medium text-gray-700 mb-2">類別</p>
                  <Dropdown
                    class="text-left w-full"
                    :list="getCheckerProgramTypes"
                    @changed="mainStore.setTransformCheckerKind"
                  />
                </div>
              </template>
            </ItemCreator>
          </template>
        </ItemEditor>
      </div>

      <div class="grid grid-cols-1 lg:col-span-2 h-full relative">
        <slot name="forwardBackwardButtonGroup"></slot>
        <div v-if="mainStore.hasSelectedTransformCheckerProgramItem">
          <template v-for="(item, index) in mainStore.getTransformCheckerCurProgramList">
            <KeepAlive>
              <component
                v-if="index === curActiveProgramItemIdx"
                :is="mainStore.getTransformCheckerTypeCom"
                :data="item"
                :actions="getTargetItemAction"
              />
            </KeepAlive>
          </template>
        </div>
        <div v-else class="flex flex-col items-center justify-center">
          <div>
            <p class="text-lg font-medium text-product-900 mb-2">您目前沒有選擇任何 Checker...</p>
            <p class="text-sm font-normal text-product-500">請用左側列表的「新增」按鈕選擇資料檢查程序</p>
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

mainStore.setTransformCheckerName("")

const getCheckerProgramTypes = computed(() => {
  return mainStore.checkerViewCommon.checkerProgramTypes.filter(item => item.name !== "String Verifier")
})

const checkerActionsMap = {
  "AllowRange": {
    setColumn: mainStore.setTransformCheckerAllowRangeColumn,
    setRange: mainStore.setTransformCheckerAllowRangeRange
  },
  "AllowValues": {
    setColumns: mainStore.setTransformCheckerAllowValuesColumns,
    setValues: mainStore.setTransformCheckerAllowValuesValues
  },
  "DisallowValues": {
    setColumns: mainStore.setTransformCheckerDisallowValuesColumns,
    setValues: mainStore.setTransformCheckerDisallowValuesValues
  },
  "IOCount": {
    setNumber: mainStore.setTransformCheckerIoCountNumber,
    setCompare: mainStore.setTransformCheckerIoCountCompare
  },
  "StringVerifier": {
    setColumn: mainStore.setTransformCheckerStringVerifierColumn,
    setCompare: mainStore.setTransformCheckerStringVerifierCompare,
    setString: mainStore.setTransformCheckerStringVerifierString,
    setEnableRegularExpression: mainStore.setTransformCheckerStringVerifierEnableRegularExpression
  },
  "TimeVerifier": {
    setColumn: mainStore.setTransformCheckerTimeVerifierColumn,
    setCompare: mainStore.setTransformCheckerTimeVerifierCompare,
    setTime: mainStore.setTransformCheckerTimeVerifierTime,
    setFormat: mainStore.setTransformCheckerTimeVerifierFormat
  },
  "Unique": {
    setFields: mainStore.setTransformCheckerUniqueFields
  },
  "ValueVerifier": {
    setColumn: mainStore.setTransformCheckerValueVerifierColumn,
    setCompare: mainStore.setTransformCheckerValueVerifierCompare,
    setNumber: mainStore.setTransformCheckerValueVerifierNumber
  }
}

const getTargetItemAction = computed(() => {
  for (const [key, value] of Object.entries(checkerActionsMap)) {
    if (key === mainStore.getTransformCheckerCurTypeComName)
      return value
  }
})

const myCheckerNamePlaceholder = ref<string>("")
const myCheckerNameIsEnabled = ref<boolean>(true)

let alertPopupTitle = ref<string>("確定要刪除這個項目嗎")
let alertPopupDescription = ref<string>("")

const creatorName = ref<string>("新增 Checker")

const confirm = () => {
  mainStore.addTransformCheckerProgramItem()
  mainStore.setIsOpenItemCreator(false)
}

const deleteItem = () => {
  if (!mainStore.hasSelectedTransformCheckerProgramItem) return
  mainStore.setIsOpenAlertPopup(true)
}

const getCurDeleteTarget = computed(() => mainStore.getTransformCheckerCurProgramList[curActiveProgramItemIdx.value]?.id)
const curActiveProgramItemIdx = computed(() => mainStore.transformCheckerView.curActiveProgramItemIdx)

watch(curActiveProgramItemIdx, (newNum, oldNum) => {
  if (newNum !== oldNum && newNum !== -1) {
    alertPopupDescription.value = `即將要刪除 ${getCurDeleteTarget.value}`
  }
}, { immediate: true })

</script>
