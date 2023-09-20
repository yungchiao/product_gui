<template>
<AlertPopup
  :title="alertPopup.title"
  :description="alertPopup.content"
  :isOpen="isOpenAlertPopup"
  @confirm="alertPopupConfirm"
  @cancel="alertPopupCancel"
/>

<Code :isOpen="isOpenCodeResult" @isOpen="closeDailog" @trigger-save="isOpenSaveDoc=true" />
<SaveDocDialog 
  :isOpen="isOpenSaveDoc" 
  :doc-id="mainStore.sourceCodeId"
  @isOpen="closeDailog" 
  @close="isOpenSaveDoc = false"
  @navigate-to-list="mainStore.resetAndNavigateToHome()"/>

<div>
  <p class="text-3xl font-bold text-product-300 mb-6">輸出 Mole DSL</p>
  <div class="bg-white pt-7 pb-14 px-14 rounded-lg flex flex-col">
    <div>
      <div class="flex flex-col">
        <slot name="forwardBackwardButtonGroup"></slot>
        <div class="flex justify-between items-start">
          <div>
            <p class="text-lg font-medium text-product-900 mb-1">您的 ETL 流程</p>
            <p class="text-sm font-normal text-product-500">以下列出整個流程的細節程序與設定值</p>
          </div>
          <button
            class="
              text-base shadow-sm
              py-3 px-10 rounded"
            :class="[mainStore.canGenerate ? 'bg-productForm-600 text-white' : 'bg-disabled text-enabled pointer-events-none']"
            @click="genertate"
            data-cy="codeGenButton"
          >輸出 Mole DSL</button>
        </div>
      </div>
      <div class="h-0.5 w-full my-5 bg-grey-200"></div>

      <div class="overflow-scroll h-[25rem]">
        <!-- ProjectName View -->
        <div class="flex">
          <div
            class="text-sm w-1/3 flex"
            :class="[mainStore.startView.errors?.projectName?.isError ? 'text-alert' : 'text-emerald-600']"
          >
            <ExclamationTriangleIcon v-if="mainStore.startView.errors?.projectName?.isError" class="text-alert w-5 h-5 mr-1" />
            <CheckIcon v-else class="w-6 h-5" />
            <p>ProjectName</p>
          </div>
          <p v-if="mainStore.startView.errors?.projectName?.isError">{{ mainStore.startView.errors?.projectName?.errorRes }}</p>
          <p v-else>{{ mainStore.startView.projectName }}</p>
        </div>
        <div class="h-0.5 w-full my-5 bg-grey-200"></div>

        <!-- Source Result View -->
        <div class="flex">
          <div
            class="text-sm w-1/3 flex"
            :class="[mainStore.getExportViewSourceResult.errorKeys?.length !== 0 ? 'text-alert' : 'text-emerald-600']"
          >
            <CheckIcon v-if="mainStore.getExportViewSourceResult.errorKeys?.length === 0" class="w-6 h-5" />
            <ExclamationTriangleIcon v-else class="text-alert w-5 h-5 mr-1" />
            <p>Source</p>
          </div>
          <div class="flex flex-col w-2/3">
            <p class="mb-9 text-lg font-semibold text-product-900">{{ getCurSourceTypeName }}</p>
            <div>
              <template v-for="(value, name) in mainStore.getExportViewSourceResult">
                <div
                  v-if="name !== 'errors' && name !== 'errorKeys' && name !== 'type'"
                  class="flex text-sm font-normal mb-9 last-of-type:mb-0"
                  :class="[isError(mainStore.getExportViewSourceResult?.errorKeys, name) ? 'text-alert' : 'text-product-900']"
                >
                  <p v-if="isError(mainStore.getExportViewSourceResult?.errorKeys, name) && name !== 'authentication' && name !== 'partitionBy'">(必填)</p>
                  <!-- keyName of authentication view(Source HiveJDBC type) -->
                  <div class="flex flex-col" v-if="name === 'authentication'">
                    <div class="flex">
                      <p v-if="isError(mainStore.getExportViewSourceResult?.errorKeys, name)">(必填)</p>
                      <p class="mr-1 mb-2">{{ handleExportString(name) }}: </p>
                    </div>
                    <div
                      class="flex ml-2" v-for="(v, n) in value"
                      :class="[isError(mainStore.getExportViewSourceResult?.errorKeys, String(n)) ? 'text-alert' : 'text-product-900']"
                    >
                      <p v-if="isError(mainStore.getExportViewSourceResult?.errorKeys, String(n))"> - (必填)</p>
                      <span v-else class="inline-block mr-1">-</span>
                      <p>{{ n }}: {{ v }}</p>
                    </div>
                  </div>
                  <!-- keyName of partitionBy view(Source HiveJDBC type) -->
                  <div class="flex flex-col" v-else-if="name === 'partitionBy'">
                    <div class="flex">
                      <p v-if="isError(mainStore.getExportViewSourceResult?.errorKeys, name)">(必填)</p>
                      <p class="mr-1 mb-2">{{ handleExportString(name) }}: </p>
                    </div>
                    <div
                      v-for="(v, n) in value"
                      class="flex ml-2"
                      :class="[isError(mainStore.getExportViewSourceResult?.errorKeys, String(n)) ? 'text-alert' : 'text-product-900']"
                    >
                      <p v-if="isError(mainStore.getExportViewSourceResult?.errorKeys, String(n))"> - (必填)</p>
                      <span v-else class="inline-block mr-1">-</span>
                      <p>
                        <template v-if="n !== 'allowColNull'">{{ n }}: </template>
                        <template v-else>allowColumnNull: </template>
                        {{ v }}
                      </p>
                    </div>
                  </div>
                  <!-- others keyName view -->
                  <div v-else>
                    <p>{{ handleExportString(String(name)) }}: {{ value }}</p>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
        <div class="h-0.5 w-full my-5 bg-grey-200"></div>

        <!-- Settings Result View(SinkChecker / Sink / TransformChecker / Transform) -->
        <template v-for="(items, type) in (mainStore.getExportViewSettingsResult as any)">
          <div v-if="String(type) === 'Sink' && items.length === 0">
            <div class="flex">
              <div
                class="text-sm w-1/3 flex text-alert"
              >
                <ExclamationTriangleIcon class="text-alert w-5 h-5 mr-1" />
                <p>{{ type }}</p>
              </div>

              <div class="flex flex-col w-2/3">
                請至少新增一個Sink
              </div>
            </div>
            <div class="h-0.5 w-full my-5 bg-grey-200"></div>
          </div>

          <div v-else class="flex flex-col" v-for="item in items">
            <div class="flex">
              <div
                class="text-sm w-1/3 flex"
                :class="[item.errorKeys.length !== 0 ? 'text-alert' : 'text-emerald-600']"
              >
                <CheckIcon v-if="item.errorKeys.length === 0" class="w-6 h-5" />
                <ExclamationTriangleIcon v-else class="text-alert w-5 h-5 mr-1" />
                <p>{{ type + item.id }}</p>
              </div>

              <div class="flex flex-col w-2/3">
                <template v-for="(value, name) in item">
                  <div
                    v-if="isShowKeyName(String(name))"
                    class="flex text-sm font-normal last-of-type:mb-0"
                    :class="[
                      [isError(item.errorKeys, String(name)) ? 'text-alert' : 'text-product-900'],
                      [String(name) === 'hive.jdbc' ? 'mb-0' : 'mb-9']
                    ]"
                  >
                    <!-- keyName of tempViews view(Transform Query Executor type) -->
                    <div class="flex flex-col" v-if="String(name) === 'tempViews'">
                      <div
                        class="flex"
                        :class="[
                          hasMultipleError(item.errorKeys, ['item1-name', 'item1-query', 'item2-name', 'item2-query'])
                            ? 'text-alert' : 'text-product-900'
                        ]"
                      >
                        <p v-if="hasMultipleError(item.errorKeys, ['item1-name', 'item1-query', 'item2-name', 'item2-query'])">(必填)</p>
                        <p class="mb-2">{{ handleExportString(String(name)) }}: </p>
                      </div>

                      <div class="flex flex-col ml-2">
                        <div class="flex flex-col">
                          <div class="first-of-type:mb-2" v-for="(viewItem, idx) in value">
                            <p
                              :class="[item.errorKeys?.includes(`item${idx + 1}-name`) ? 'text-alert' : 'text-product-900']"
                            >{{ `- Temp View Table ${idx + 1}: ${viewItem.name}` }}</p>
                            <p
                              :class="[item.errorKeys?.includes(`item${idx + 1}-query`) ? 'text-alert' : 'text-product-900']"
                            >{{ `- Hive SQL Query ${idx + 1}: ${viewItem.query}` }}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- keyName of source_cols view(Transform Complex Convert type) -->
                    <div v-else-if="String(name) === 'source_cols'">
                      <div
                        class="flex"
                        :class="[hasMultipleError(item.errorKeys, ['source_col', 'new_col']) ? 'text-alert' : 'text-product-900']"
                      >
                        <p v-if="hasMultipleError(item.errorKeys, ['source_col', 'new_col'])">(必填)</p>
                        <p class="mb-2">{{ handleExportString(String(name)) }}: </p>
                      </div>
                      <div class="ml-2">
                        <p
                          :class="[
                            isError(item.errorKeys, 'source_col')
                              ? 'text-alert' : 'text-product-900'
                          ]"
                        >- Source Column Name: {{ value[0].source_col }}</p>
                        <p
                          :class="[
                            isError(item.errorKeys, 'new_col')
                              ? 'text-alert' : 'text-product-900']
                        ">- New Column Name: {{ value[0].new_col }}</p>
                      </div>
                    </div>

                    <!-- keyName of hive.jdbc view(Sink Remote Hive type) -->
                    <div v-else-if="String(name) === 'hive.jdbc'">
                      <div
                        v-for="(_, keyName) in value"
                        class="flex mb-9"
                        :class="[
                          isError(item.errorKeys, String(keyName))
                            ? 'text-alert' : 'text-product-900'
                        ]"
                      >
                        <template v-if="String(keyName) === 'authentication'">
                          <div class="flex flex-col">
                            <div
                              class="flex"
                              :class="[
                                hasMultipleError(
                                  item.errorKeys,
                                  ['username', 'password', 'principal']
                                ) ? 'text-alert' : 'text-product-900']"
                            >
                              <p v-if="hasMultipleError(
                                item.errorKeys,
                                ['username', 'password', 'principal']
                              )">(必填)</p>
                              <p class="mb-2">Authentication: </p>
                            </div>
                            <div class="ml-1">
                              <p>- mode: {{ item.authenticationMode }}</p>
                              <template v-if="item.authenticationMode === 'simple'">
                                <div
                                  v-for="(_, authKeyName) in value.authentication.simple"
                                  class="flex"
                                  :class="[
                                    isError(item.errorKeys, String(authKeyName))
                                      ? 'text-alert' : 'text-product-900'
                                  ]"
                                >
                                  <span class="mr-1">-</span>
                                  <span v-if="isError(item.errorKeys, String(authKeyName))" class="text-alert">(必填)</span>
                                  <p>{{ authKeyName }}: {{ value.authentication.simple[authKeyName] }}</p>
                                </div>
                              </template>

                              <template v-else-if="item.authenticationMode === 'kerberos'">
                                <div
                                  v-for="(_, authKeyName) in value.authentication.kerberos"
                                  class="flex"
                                  :class="[
                                    isError(item.errorKeys, String(authKeyName))
                                      ? 'text-alert' : 'text-product-900'
                                  ]"
                                >
                                  <span class="mr-1">-</span>
                                  <span v-if="isError(item.errorKeys, String(authKeyName))" class="text-alert">(必填)</span>
                                  <p>{{ authKeyName }}: {{ value.authentication.kerberos[authKeyName] }}</p>
                                </div>
                              </template>
                            </div>
                          </div>
                        </template>
                        <template v-else>
                          <span v-if="isError(item.errorKeys, String(keyName))" class="text-alert">(必填)</span>
                          <p>{{ handleExportString(String(keyName)) }}: {{ value[keyName] }}</p>
                        </template>
                      </div>
                    </div>

                    <!-- others keyName view -->
                    <div class="flex" v-else>
                      <span v-if="isError(item.errorKeys, String(name))">(必填)</span>
                      <p v-if="String(name) === 'user'">UserName: {{ value }}</p>
                      <p v-else-if="String(name) === 'fs.path'">Path: {{ value }}</p>
                      <p v-else>{{ handleExportString(String(name)) }}: {{ value }}</p>
                    </div>

                  </div>
                </template>
              </div>
            </div>
            <div class="h-0.5 w-full my-5 bg-grey-200"></div>
          </div>
        </template>

        <!-- postwork view -->
        <div v-for="item in mainStore.getPostworkCurProgramList">
          <div class="flex text-sm">
            <div class="flex w-1/3 text-emerald-600">
              <CheckIcon class="w-6 h-5" />
              <p>Postwork{{ item.id }}</p>
            </div>
            <div class="w-2/3">(無設定值)</div>
          </div>
          <div class="h-0.5 w-full my-5 bg-grey-200"></div>
        </div>

        <div class="flex">
          <p class="text-sm text-product-500 w-1/3">更多 Mole 設定檔使用方法</p>
          <p class="text-sm text-product-500 w-1/3"><a class="underline decoration-double text-product-700" 
            target="_blank"
            href="http://docs.mole.cfhlab.studio/mole_docs/Get_Started/Usage/mole-submit.html">參考 Mole 官方文件，了解更多使用方法</a></p>
        </div>

      </div>
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, toRefs, watch } from 'vue'
import { useMoleStore } from '../../store'
import { AlertPopup } from '../../../../../common/frontend/src/components'
import Code from '../Code.vue'
import { CheckIcon } from '@heroicons/vue/24/solid'
import { ExclamationTriangleIcon } from '@heroicons/vue/24/solid'
import SaveDocDialog from '../SaveDocDialog.vue'

const mainStore = useMoleStore()

/** handleExportString: 將顯示種類中的資料欄位名稱(keyName)的開頭轉為大寫 **/
const handleExportString = (val: string) => val.charAt(0).toUpperCase().concat(val.slice(1))

/** isShowKeyName: 確認種類中的資料欄位名稱(keyName)是否有在排除的條件中 **/
const isShowKeyName = (name: string) => {
  // 不顯示excludeKeys陣列中的名稱以及任何error為開頭的keyName
  const excludeKeys = ["id", "name", "kind", "authenticationMode"]
  return !excludeKeys.includes(name) && !/index|error[a-z]+/gi.test(name)
}

/** isError: 確認單一key資料欄位名稱是否沒有錯誤 **/
const isError = (errorKeys: Array<string>, targetKey: string) => errorKeys?.includes(targetKey)

/** hasMultipleError: 確認複數資料欄位是否沒有錯誤 **/
const hasMultipleError = (errorKeys: Array<string>, targets: Array<string>) => {
  return targets.some(item => errorKeys.some(target => item === target))
}

const getCurSourceTypeName = computed(() => mainStore.sourceView.sourceList[mainStore.sourceView.sourceListActiveIndex].name)

const getGenerateCodeFailRes = computed(() => mainStore.generateCodeFailRes)
const { title, content } = toRefs(getGenerateCodeFailRes.value)

const alertPopup = reactive({
  title: "",
  content: ""
})

const isOpenAlertPopup = ref<boolean>(false)
const isOpenCodeResult = ref<boolean>(false)
const isOpenSaveDoc = ref<boolean>(false)


const closeDailog = (val: boolean) => isOpenCodeResult.value = val
const alertPopupConfirm = () => { isOpenAlertPopup.value = false }
const alertPopupCancel = () => { isOpenAlertPopup.value = false }

watch(getGenerateCodeFailRes, (val) => {
  if (val) {
    alertPopup.title = title.value
    alertPopup.content = content.value
  }
}, { deep: true, immediate: true })

const genertate = async () => {
  await mainStore.generateCode()
  isOpenCodeResult.value = mainStore.isGenerateCodeSuccess
  isOpenAlertPopup.value = !mainStore.isGenerateCodeSuccess
}

const onTriggerSave = () => isOpenSaveDoc.value = true ;

</script>
