<template>
<div>
  <AlertPopup
    :title="alertPopupTitle"
    :description="alertPopupDescription"
    :isOpen="mainStore.isAlertPopupOpen"
    @confirm="mainStore.deleteSinkCheckerProgramItemAt(curActiveProgramItemIdx)"
    @cancel="mainStore.setIsOpenAlertPopup(false)"
  />

  <p class="text-3xl font-bold text-product-300 mb-6">設定 Checker</p>
  <div class="bg-white pt-7 pb-14 px-14 rounded-lg">
    <div class="grid grid-cols-1 gap-4 items-start lg:grid-cols-3 lg:gap-32">
      <div class="grid grid-cols-1 lg:col-span-1">
        <p class="text-lg font-medium text-product-700 mb-5">Checker 清單</p>
        <ItemEditor
          :list="mainStore.getSinkCheckerCurProgramList"
          :activeItemIdx="curActiveProgramItemIdx"
          @add="mainStore.setIsOpenItemCreator(true)"
          @delete="deleteItem"
          @changed="mainStore.setSinkCheckerCurActiveProgramItemIdx"
        >
          <template #linkCreater>
            <ItemCreator
              :isOpen="mainStore.isItemCreatorOpen"
              :name="creatorName"
              :isEnabled="!mainStore.sinkCheckerView.errors.checkerName.isError"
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
                  :defVal="mainStore.sinkCheckerView.checkerName"
                  :isError="mainStore.sinkCheckerView.errors.checkerName.isError"
                  :errorMessage="mainStore.sinkCheckerView.errors.checkerName.errorRes"
                  @changed="mainStore.setSinkCheckerName"
                />
              </template>

              <template #select>
                <div class="flex flex-col items-start w-1/3">
                  <p class="text-sm font-medium text-gray-700 mb-2">類別</p>
                  <Dropdown
                    class="text-left w-full"
                    :list="getCheckerProgramTypes"
                    @changed="mainStore.setSinkCheckerKind"
                  />
                </div>
              </template>
            </ItemCreator>
          </template>
        </ItemEditor>
      </div>

      <div class="grid grid-cols-1 lg:col-span-2 h-full relative">
        <slot name="forwardBackwardButtonGroup"></slot>
        <div v-if="mainStore.hasSelectedSinkCheckerProgramItem">
          <template v-for="(item, index) in mainStore.getSinkCheckerCurProgramList">
            <KeepAlive>
              <component
                v-if="index === curActiveProgramItemIdx"
                :is="mainStore.getSinkCheckerTypeCom"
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

mainStore.setSinkCheckerName("")

const getCheckerProgramTypes = computed(() => {
  return mainStore.checkerViewCommon.checkerProgramTypes.filter(item => item.name !== "String Verifier")
})

const checkerActionsMap = {
  "AllowRange": {
    setColumn: mainStore.setSinkCheckerAllowRangeColumn,
    setRange: mainStore.setSinkCheckerAllowRangeRange
  },
  "AllowValues": {
    setColumns: mainStore.setSinkCheckerAllowValuesColumns,
    setValues: mainStore.setSinkCheckerAllowValuesValues
  },
  "DisallowValues": {
    setColumns: mainStore.setSinkCheckerDisallowValuesColumns,
    setValues: mainStore.setSinkCheckerDisallowValuesValues
  },
  "IOCount": {
    setNumber: mainStore.setSinkCheckerIoCountNumber,
    setCompare: mainStore.setSinkCheckerIoCountCompare
  },
  "StringVerifier": {
    setColumn: mainStore.setSinkCheckerStringVerifierColumn,
    setCompare: mainStore.setSinkCheckerStringVerifierCompare,
    setString: mainStore.setSinkCheckerStringVerifierString,
    setEnableRegularExpression: mainStore.setSinkCheckerStringVerifierEnableRegularExpression
  },
  "TimeVerifier": {
    setColumn: mainStore.setSinkCheckerTimeVerifierColumn,
    setCompare: mainStore.setSinkCheckerTimeVerifierCompare,
    setTime: mainStore.setSinkCheckerTimeVerifierTime,
    setFormat: mainStore.setSinkCheckerTimeVerifierFormat
  },
  "Unique": {
    setFields: mainStore.setSinkCheckerUniqueFields
  },
  "ValueVerifier": {
    setColumn: mainStore.setSinkCheckerValueVerifierColumn,
    setCompare: mainStore.setSinkCheckerValueVerifierCompare,
    setNumber: mainStore.setSinkCheckerValueVerifierNumber
  }
}

const getTargetItemAction = computed(() => {
  for (const [key, value] of Object.entries(checkerActionsMap)) {
    if (key === mainStore.getSinkCheckerCurTypeComName)
      return value
  }
})

const myCheckerNamePlaceholder = ref<string>("")
const myCheckerNameIsEnabled = ref<boolean>(true)

let alertPopupTitle = ref<string>("確定要刪除這個項目嗎")
let alertPopupDescription = ref<string>("")

const creatorName = ref<string>("新增 Checker")

const confirm = () => {
  mainStore.addSinkCheckerProgramItem()
  mainStore.setIsOpenItemCreator(false)
}

const deleteItem = () => {
  if (!mainStore.hasSelectedSinkCheckerProgramItem) return
  mainStore.setIsOpenAlertPopup(true)
}

const getCurDeleteTarget = computed(() => mainStore.getSinkCheckerCurProgramList[curActiveProgramItemIdx.value]?.id)
const curActiveProgramItemIdx = computed(() => mainStore.sinkCheckerView.curActiveProgramItemIdx)

watch(curActiveProgramItemIdx, (newNum, oldNum) => {
  if (newNum !== oldNum && newNum !== -1) {
    alertPopupDescription.value = `即將要刪除 ${getCurDeleteTarget.value}`
  }
}, { immediate: true })

</script>
