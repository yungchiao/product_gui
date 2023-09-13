<template>
<EventModal
  :isOpen="whale.isOpenEventModal"
  :hasError="whale.hasErrorInCurEventModalItem"
  @cancel="whale.isOpenEventModal = false"
  @confirm="whale.eventModalUpdateMap"
>
  <template #content>
    <component
      :is="whale.curEditComponent"
      :data="whale.curEditItemData.clientTemplate"
    />
  </template>
</EventModal>

<ItemCreator
  :isOpen="whale.isOpenCreateDataStreamModal"
  :title="whale.getCurDataStreamModalTypeOb.title"
  :des="whale.getCurDataStreamModalTypeOb.des"
  :dataStreamName="whale.getCurDataStreamModalTypeOb.name"
  :dataStreamNameIsError="whale.getCurDataStreamModalTypeOb.isError"
  :dataStreamNameErrorRes="whale.getCurDataStreamModalTypeOb.errorRes"
  :dataStreamList="whale.getCurDataStreamModalTypeOb.list"
  :dataStreamListActiveIdx="whale.getCurDataStreamModalTypeOb.listActiveIdx"
  :updateDataStreamName="getCurDataStreamModalTypeActions?.updateName"
  :updateDataStreamListKind="getCurDataStreamModalTypeActions?.updateKind"
  @close="whale.isOpenCreateDataStreamModal = false"
  @confirm="whale.getNewDataStreamItem"
/>

<AlertPopup
  :isOpen="whale.isOpenAlertPopup"
  :title="`確認刪除 ${whale.dataStreamType}`"
  :description="whale.curRemoveItemName"
  @confirm="whale.removeListItem"
  @cancel="whale.isOpenAlertPopup = false"
/>

<DataStreamSettingReview
  :isOpen="whale.isOpenSettingsReview"
  :dataStreamEventName="whale.dataStreamEventName"
  :canGenerate="whale.canGenerate"
  @cancel="whale.isOpenSettingsReview = false"
  @download="whale.getDownloadFile"
/>

<div class="py-12 px-10">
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
            :defVal="whale.dataStreamEventName"
            :isError="whale.dataStreamEventNameIsError"
            :errorMessage="whale.dataStreamEventNameErrorRes"
            @changed="whale.setDataStreamEventName"
          />
        </div>
      </div>

      <div>
        <div>
          <p class="mb-5 text-lg text-gray-900 font-medium">
            串流資料來源
            <span class="ml-2 text-gray-500 font-normal text-sm">Event Sources</span>
          </p>

          <div class="bg-gray-200 w-[50%] h-[1px]"></div>

          <div class="py-6 pl-6">
            <ItemEditor
              :list="whale.getDataStreamSourceList"
              :activeItemIdx="whale.eventSources.curActiveItemIdx"
              :dataStreamType="'Source'"
              @add="whale.openItemCreator"
              @delete="whale.openRemoveItemModal"
              @changed="whale.setDataStreamSourceActiveItemIdx"
              @edit="whale.getCurDataStreamEditItem"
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
              :list="whale.getDataStreamSinkList"
              :activeItemIdx="whale.eventSinks.curActiveItemIdx"
              :dataStreamType="'Sink'"
              @add="whale.openItemCreator"
              @delete="whale.openRemoveItemModal"
              @changed="whale.setDataStreamSinkActiveItemIdx"
              @edit="whale.getCurDataStreamEditItem"
            />
          </div>
        </div>
      </div>
    </div>

    <img class="w-[40vw]" :src="whaleFlowImg" alt="whale flow img">
  </div>

  <hr class="my-7" />

  <UserDataList
    v-if="authStore.hasUserDocFeature"
    :headerCols="whale.lister.headerCols"
    :list="whale.listerfilterItems"
    :searchVal="whale.lister.searchVal"
    :sortedType="whale.lister.sortedType"
    :productColor="'text-blue-500'"
    @download="whale.downloadListerItem"
    @copy="whale.copyListerItem"
    @remove="whale.removeListerItem"
    @searchChanged="whale.listerSearch"
    @sort="whale.listerSort"
  />
</div>
</template>

<script lang="ts" setup>
import { computed, watch } from 'vue'
import { EventModal } from '../common'
import whaleFlowImg from '../../assets/whaleFlow.png'
import { TextInput, AlertPopup } from '../../../../../common/frontend/src/components'
import { ItemCreator, ItemEditor } from '../common/index'
import DataStreamSettingReview from '../DataStreamSettingReview.vue'
import { useWhaleStore } from '../../store'
import { useAuthStore } from '../../store/auth'
import { UserDataList } from '../../../../../common/frontend/src/components/userDataList'

const whale = useWhaleStore()
const authStore = useAuthStore()

const dataStreamTypeActionMap = {
  "Source": {
    updateName: whale.setDataStreamSourceName,
    updateKind: whale.setDataStreamSourceKind
  },
  "Sink": {
    updateName: whale.setDataStreamSinkName,
    updateKind: whale.setDataStreamSinkKind
  }
}

const getCurDataStreamModalTypeActions = computed(() => {
  for (const [k, v] of Object.entries(dataStreamTypeActionMap)) {
    if (k === whale.dataStreamType) {
      return v
    }
  }
})

const userAction = computed(() => whale.curUserActionType)

watch(userAction, (val) => {
  if (
    val === "create" &&
    whale.getDataStreamSourceList.length === 0 &&
    whale.getDataStreamSinkList.length === 0
  ) {
    whale.setDataStreamEventName("")
  }
}, { immediate: true })

</script>
