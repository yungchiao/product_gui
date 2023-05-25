<template>
<div>
  <AlertPopup
    :title="alertPopupTitle"
    :description="alertPopupDescription"
    :isOpen="mole.isAlertPopupOpen"
    @confirm="mole.deleteTransformCheckerProgramItemAt(curActiveProgramItemIdx)"
    @cancel="mole.setIsOpenAlertPopup(false)"
  />

  <p class="text-3xl font-bold text-product-300 mb-10">設定 Checker</p>
  <div class="bg-white pt-7 pb-14 px-14 rounded-lg">
    <div class="grid grid-cols-1 gap-4 items-start lg:grid-cols-3 lg:gap-32">
      <div class="grid grid-cols-1 lg:col-span-1">
        <p class="text-lg font-medium text-product-700 mb-5">Checker 清單</p>
        <ItemEditor
          :list="mole.getTransformCheckerCurProgramList"
          :activeItemIdx="curActiveProgramItemIdx"
          @add="mole.setIsOpenItemCreator(true)"
          @delete="deleteItem"
          @changed="mole.setTransformCheckerCurActiveProgramItemIdx"
        >
          <template #linkCreater>
            <ItemCreator
              :isOpen="mole.isItemCreatorOpen"
              :name="creatorName"
              :isEnabled="!mole.transformCheckerView.errors.checkerName.isError"
              @confirm="confirm"
              @cancel="mole.setIsOpenItemCreator(false)"
            >
              <template #name>
                <p class="text-sm font-medium text-gray-700 mb-2">
                  <span class="text-red-600 mr-1">(必填)</span>名稱
                </p>
                <TextInput class="w-full text-left"
                  :placeholder="myCheckerNamePlaceholder"
                  :isEnabled="myCheckerNameIsEnabled"
                  :defVal="mole.transformCheckerView.checkerName"
                  :isError="mole.transformCheckerView.errors.checkerName.isError"
                  :errorMessage="mole.transformCheckerView.errors.checkerName.errorRes"
                  @changed="mole.setTransformCheckerName"
                />
              </template>

              <template #select>
                <div class="flex flex-col items-start w-1/3">
                  <p class="text-sm font-medium text-gray-700 mb-2">類別</p>
                  <Dropdown
                    class="text-left w-full"
                    :list="getCheckerProgramTypes"
                    @changed="mole.setTransformCheckerKind"
                  />
                </div>
              </template>
            </ItemCreator>
          </template>
        </ItemEditor>
      </div>

      <div class="grid grid-cols-1 lg:col-span-2 h-full relative">
        <slot name="forwardBackwardButtonGroup"></slot>
        <div v-if="mole.hasSelectedTransformCheckerProgramItem">
          <template v-for="(item, index) in mole.getTransformCheckerCurProgramList">
            <KeepAlive>
              <component
                v-if="index === curActiveProgramItemIdx"
                :is="mole.getTransformCheckerTypeCom"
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

const mole = useMoleStore()

mole.setTransformCheckerName("")

const getCheckerProgramTypes = computed(() => {
  return mole.checkerViewCommon.checkerProgramTypes.filter(item => item.name !== "String Verifier")
})

const checkerActionsMap = {
  "AllowRange": {
    setColumn: mole.setTransformCheckerAllowRangeColumn,
    setRange: mole.setTransformCheckerAllowRangeRange
  },
  "AllowValues": {
    setColumns: mole.setTransformCheckerAllowValuesColumns,
    setValues: mole.setTransformCheckerAllowValuesValues
  },
  "DisallowValues": {
    setColumns: mole.setTransformCheckerDisallowValuesColumns,
    setValues: mole.setTransformCheckerDisallowValuesValues
  },
  "IOCount": {
    setNumber: mole.setTransformCheckerIoCountNumber,
    setCompare: mole.setTransformCheckerIoCountCompare
  },
  "StringVerifier": {
    setColumn: mole.setTransformCheckerStringVerifierColumn,
    setCompare: mole.setTransformCheckerStringVerifierCompare,
    setString: mole.setTransformCheckerStringVerifierString,
    setEnableRegularExpression: mole.setTransformCheckerStringVerifierEnableRegularExpression
  },
  "TimeVerifier": {
    setColumn: mole.setTransformCheckerTimeVerifierColumn,
    setCompare: mole.setTransformCheckerTimeVerifierCompare,
    setTime: mole.setTransformCheckerTimeVerifierTime,
    setFormat: mole.setTransformCheckerTimeVerifierFormat
  },
  "Unique": {
    setFields: mole.setTransformCheckerUniqueFields
  },
  "ValueVerifier": {
    setColumn: mole.setTransformCheckerValueVerifierColumn,
    setCompare: mole.setTransformCheckerValueVerifierCompare,
    setNumber: mole.setTransformCheckerValueVerifierNumber
  }
}

const getTargetItemAction = computed(() => {
  for (const [key, value] of Object.entries(checkerActionsMap)) {
    if (key === mole.getTransformCheckerCurTypeComName)
      return value
  }
})

const myCheckerNamePlaceholder = ref<string>("")
const myCheckerNameIsEnabled = ref<boolean>(true)

let alertPopupTitle = ref<string>("確定要刪除這個項目嗎")
let alertPopupDescription = ref<string>("")

const creatorName = ref<string>("新增 Checker")

const confirm = () => {
  mole.addTransformCheckerProgramItem()
  mole.setIsOpenItemCreator(false)
}

const deleteItem = () => {
  if (!mole.hasSelectedTransformCheckerProgramItem) return
  mole.setIsOpenAlertPopup(true)
}

const getCurDeleteTarget = computed(() => mole.getTransformCheckerCurProgramList[curActiveProgramItemIdx.value]?.id)
const curActiveProgramItemIdx = computed(() => mole.transformCheckerView.curActiveProgramItemIdx)

watch(curActiveProgramItemIdx, (newNum, oldNum) => {
  if (newNum !== oldNum && newNum !== -1) {
    alertPopupDescription.value = `即將要刪除 ${getCurDeleteTarget.value}`
  }
}, { immediate: true })

</script>
