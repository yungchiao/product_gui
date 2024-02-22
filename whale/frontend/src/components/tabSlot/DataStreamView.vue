<template>
<EventModal
  :isOpen="mainStore.isOpenEventModal"
  :hasError="mainStore.hasErrorInCurEventModalItem"
  @cancel="mainStore.isOpenEventModal = false"
  @confirm="mainStore.eventModalUpdateMap"
>
  <template #content>
    <component
      :is="mainStore.curEditComponent"
      :data="mainStore.curEditItemData.clientTemplate"
    />
  </template>
</EventModal>

<ItemCreator
  :isOpen="mainStore.isOpenCreateDataStreamModal"
  :title="mainStore.getCurDataStreamModalTypeOb.title"
  :des="mainStore.getCurDataStreamModalTypeOb.des"
  :dataStreamName="mainStore.getCurDataStreamModalTypeOb.name"
  :dataStreamNameIsError="mainStore.getCurDataStreamModalTypeOb.isError"
  :dataStreamNameErrorRes="mainStore.getCurDataStreamModalTypeOb.errorRes"
  :dataStreamList="mainStore.getCurDataStreamModalTypeOb.list"
  :dataStreamListActiveIdx="mainStore.getCurDataStreamModalTypeOb.listActiveIdx"
  :updateDataStreamName="getCurDataStreamModalTypeActions?.updateName"
  :updateDataStreamListKind="getCurDataStreamModalTypeActions?.updateKind"
  @close="mainStore.isOpenCreateDataStreamModal = false"
  @confirm="mainStore.getNewDataStreamItem"
/>

<AlertPopup
  :isOpen="mainStore.isOpenAlertPopup"
  :title="`確認刪除 ${mainStore.dataStreamType}`"
  :description="mainStore.curRemoveItemName"
  @confirm="mainStore.removeListItem"
  @cancel="mainStore.isOpenAlertPopup = false"
/>

<DataStreamSettingReview
  :isOpen="mainStore.isOpenSettingsReview"
  :dataStreamEventName="mainStore.dataStreamEventName"
  :canGenerate="mainStore.canGenerate"
  @cancel="mainStore.isOpenSettingsReview = false"
  @download="mainStore.getDownloadFile"
  @trigger-save="onTriggerSave"
/>

<SaveDocDialog 
  class="z-[100]"
  :isOpen="isOpenSaveDoc" 
  :doc-id="'yet-impl'"
  @isOpen="closeDailog" 
  @close="isOpenSaveDoc = false"
  @navigate-to-list="mainStore.resetAndNavigateToHome()"/>

<div class="py-12 px-10 bg-white rounded-lg">
  <div class="flex items-start">
    <div class="flex flex-col mb-10 mr-[10vw]">
      <div class="mb-10">
        <div class="mb-14">
          <p class="mb-3 text-lg font-medium text-gray-900">Whale 串流事件的來源與目標資料設定</p>
          <p class="text-sm font-normal text-gray-500">
            Whale 是個串流資料處理的框架，您可以使用 UI 輕鬆設定資料的來源與<br />
            輸出，然後下載設定包，在設定包的 Python 檔案中，撰寫您的商業邏輯
          </p>
        </div>
        <div>
          <p class="mb-2 text-2xl text-gray-700 font-normal">串流事件名稱</p>
          <TextInput
            class="w-full"
            :defVal="mainStore.dataStreamEventName"
            :isError="mainStore.dataStreamEventNameIsError"
            :errorMessage="mainStore.dataStreamEventNameErrorRes"
            @changed="mainStore.setDataStreamEventName"
          />
        </div>
      </div>

      <div>
        <div class="mb-5">
          <p class="mb-5 text-lg text-gray-900 font-medium">
            Spark 主節點(Driver) 設定
            <span class="ml-2 text-gray-500 font-normal text-sm">收納所有運算結果的電腦單元</span>
          </p>

          <div class="bg-gray-200 w-[50%] h-[1px]"></div>

          <div class="py-6 pl-6">
            <p>Master URL  <span class="ml-2 text-gray-500 font-normal text-sm">伺服器位址，例如： local, yarn 等</span></p>
            <input type="text" v-model="mainStore.masterUrlSpark" @input="onUrlChange"
              class="max-w-lg pl-2 h-10 outline-none border border-1 border-gray-300 
              text-left w-full shadow sm:max-w-xs sm:text-l rounded-md text-gray-700"
              placeholder="URL to the driver"
              data-cy="projectNameInput" />
          </div>
        </div>


        <div>
          <p class="mb-5 text-lg text-gray-900 font-medium">
            串流資料來源
            <span class="ml-2 text-gray-500 font-normal text-sm">Event Sources</span>
          </p>

          <div class="bg-gray-200 w-[50%] h-[1px]"></div>

          <div class="py-6 pl-6">
            <ItemEditor
              :list="mainStore.getDataStreamSourceList"
              :activeItemIdx="mainStore.eventSources.curActiveItemIdx"
              :dataStreamType="'Source'"
              @add="mainStore.openItemCreator"
              @delete="mainStore.openRemoveItemModal"
              @changed="mainStore.setDataStreamSourceActiveItemIdx"
              @edit="mainStore.getCurDataStreamEditItem"
            />
          </div>
        </div>

        <div>
          <p class="mb-5 text-lg text-gray-900 font-medium">
            串流資料目的
            <span class="ml-2 text-gray-500 font-normal text-sm">Event Sinks</span>
          </p>

          <div class="bg-gray-200 w-[50%] h-[1px]"></div>

          <div class="py-6 pl-6">
            <ItemEditor
              :list="mainStore.getDataStreamSinkList"
              :activeItemIdx="mainStore.eventSinks.curActiveItemIdx"
              :dataStreamType="'Sink'"
              @add="mainStore.openItemCreator"
              @delete="mainStore.openRemoveItemModal"
              @changed="mainStore.setDataStreamSinkActiveItemIdx"
              @edit="mainStore.getCurDataStreamEditItem"
            />
          </div>
        </div>
      </div>
    </div>

    <img class="w-[40vw]" :src="whaleFlowImg" alt="whale flow img">
  </div>

  <hr class="my-7" />

</div>
</template>

<script lang="ts" setup>
import { computed, watch, ref } from 'vue'
import { EventModal } from '../common'
import whaleFlowImg from '../../assets/whaleFlow.png'
import { TextInput, AlertPopup } from '../../../../../common/frontend/src/components'
import { ItemCreator, ItemEditor } from '../common/index'
import DataStreamSettingReview from '../DataStreamSettingReview.vue'
import { useWhaleStore } from '../../store'
import { useAuthStore } from '../../store/auth'
import SaveDocDialog from '../SaveDocDialog.vue'

const mainStore = useWhaleStore()
const authStore = useAuthStore()

const dataStreamTypeActionMap = {
  "Source": {
    updateName: mainStore.setDataStreamSourceName,
    updateKind: mainStore.setDataStreamSourceKind
  },
  "Sink": {
    updateName: mainStore.setDataStreamSinkName,
    updateKind: mainStore.setDataStreamSinkKind
  }
}

const getCurDataStreamModalTypeActions = computed(() => {
  for (const [k, v] of Object.entries(dataStreamTypeActionMap)) {
    if (k === mainStore.dataStreamType) {
      return v
    }
  }
})

const userAction = computed(() => mainStore.curUserActionType)
const isOpenSaveDoc = ref<boolean>(false)
const onTriggerSave = (evt:unknown) => isOpenSaveDoc.value = true ;
const isOpenCodeResult = ref<boolean>(false)
const closeDailog = (val: boolean) => isOpenCodeResult.value = val

const onUrlChange = (e: any): void => {
  mainStore.setMasterUrlSpark(e.target.value);
}


watch(userAction, (val) => {
  if (
    val === "create" &&
    mainStore.getDataStreamSourceList.length === 0 &&
    mainStore.getDataStreamSinkList.length === 0
  ) {
    mainStore.setDataStreamEventName("")
  }
}, { immediate: true })

</script>
