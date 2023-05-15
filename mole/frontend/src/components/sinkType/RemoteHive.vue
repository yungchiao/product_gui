<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Remote Hive Sink 設定</p>
    <p class="text-sm font-normal text-product-500">將 dataframe 寫入遠端的 Hive internal 或 external table</p>
  </div>

  <div class="flex flex-col h-[26rem] overflow-auto">
    <div class="w-full flex">
      <div class="w-1/2">
        <div class="flex flex-col items-start mb-6">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>URI
          </p>
          <TextInput
            class="w-full"
            :placeholder="uriPlaceholder"
            :defVal="hiveJdbc.uri"
            :isError="errors['hive.jdbc'].uri.isError"
            :errorMessage="errors['hive.jdbc'].uri.errorRes"
            @changed="mole.setSinkRemoteHiveUri"
          />
        </div>

        <div class="flex flex-col items-start mb-6">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>Database Name
          </p>
          <TextInput
            class="w-full"
            :placeholder="databaseNamePlaceholder"
            :defVal="hiveJdbc.database"
            :isError="errors['hive.jdbc'].database.isError"
            :errorMessage="errors['hive.jdbc'].database.errorRes"
            @changed="mole.setSinkRemoteHiveDatabase"
          />
        </div>

        <div class="flex flex-col items-start mb-6">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>Table Name
          </p>
          <TextInput
            class="w-full"
            :placeholder="tableNamePlaceholder"
            :defVal="hiveJdbc.table"
            :isError="errors['hive.jdbc'].table.isError"
            :errorMessage="errors['hive.jdbc'].table.errorRes"
            @changed="mole.setSinkRemoteHiveTable"
          />
        </div>
      </div>
      <div class="w-1/2">
        <div class="flex flex-col items-start mb-6">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>Path
          </p>
          <TextInput
            class="w-full"
            :placeholder="pathPlaceholder"
            :defVal="fsPath"
            :isError="errors['fs.path'].isError"
            :errorMessage="errors['fs.path'].errorRes"
            @changed="mole.setSinkRemoteHivePath"
          />
        </div>

        <div class="flex flex-col items-start mb-6">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>Operation
          </p>
          <Dropdown
            :list="mole.sinkOperatorList"
            :selectedIndex="operatorListActiveIndex"
            @changed="mole.setSinkRemoteHiveOperation"
          />
        </div>

        <div class="flex flex-col items-start mb-10">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Format</p>
          <Dropdown
            :list="mole.sinkSftpFormatList"
            :selectedIndex="formatListActiveIndex"
            @changed="mole.setSinkRemoteHiveFormat"
          />
        </div>
      </div>
    </div>

    <div class="w-full flex justify-center relative">
      <div class="w-full">
        <div class="flex flex-col">
          <p class="text-sm font-medium text-product-700 mb-4">
            <span class="text-red-600 mr-1">(必填)</span>Authentication
          </p>
          <div class="w-full ml-3">
            <div class="flex flex-col items-start mb-12">
              <div class="flex w-1/3 relative mb-5">
                <input
                  v-model="authenticationMode"
                  id="simple"
                  name="authentication"
                  value="simple"
                  class="opacity-0 mr-2"
                  type="radio"
                >
                <label for="simple" class="text-sm font-medium text-product-700">Simple</label>
                <div
                  class="
                    flex justify-center items-center
                    pointer-events-none mt-0.5
                    absolute w-4 h-4 rounded-full
                    border border-product-300
                    duration-300
                  "
                  :class="[authenticationMode === 'simple' ? 'bg-productForm-600 border-productForm-600' : '']"
                >
                  <span class="inline-block w-1.5 h-1.5 rounded-full bg-white"></span>
                </div>
              </div>

              <div class="w-full">
                <div class="flex flex-col items-start mb-9 ml-10">
                  <p class="text-sm font-medium text-product-700 mb-2">Username</p>
                  <div class="w-[70%]">
                    <TextInput
                      class="w-full mb-2 !max-w-[100%]"
                      :placeholder="authUsernamePlaceholder"
                      :defVal="hiveJdbc.authentication.simple.username"
                      :isError="errors['hive.jdbc'].authentication.simple.username.isError"
                      :errorMessage="errors['hive.jdbc'].authentication.simple.username.errorRes"
                      @changed="mole.setSinkRemoteHiveAuthenticationUsername"
                      data-cy="hiveJdbc-usernameInput"
                    />
                    <p class="text-xs text-product-500">可使用 “$變數名” 讓 Mole 執行時帶入值</p>
                  </div>
                </div>
                <div class="flex flex-col items-start ml-10">
                  <p class="text-sm font-medium text-product-700 mb-2">Password</p>
                  <div class="w-[70%]">
                    <TextInput
                      class="w-full mb-2 !max-w-[100%]"
                      :placeholder="authPasswordPlaceholder"
                      :defVal="hiveJdbc.authentication.simple.password"
                      :isError="errors['hive.jdbc'].authentication.simple.password.isError"
                      :errorMessage="errors['hive.jdbc'].authentication.simple.password.errorRes"
                      @changed="mole.setSinkRemoteHiveAuthenticationPassword"
                      data-cy="hiveJdbc-passwordInput"
                    />
                    <p class="text-xs text-product-500">可使用 “$變數名” 讓 Mole 執行時帶入值</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="w-full flex flex-col items-start">
              <div class="flex w-1/3 relative mb-5">
                <input
                  v-model="authenticationMode"
                  id="kerberos"
                  name="authentication"
                  value="kerberos"
                  class="mr-2 opacity-0"
                  type="radio"
                >
                <label for="kerberos" class="text-sm font-medium text-product-700">Kerberos</label>
                <div
                  class="
                    flex justify-center items-center
                    pointer-events-none mt-0.5
                    absolute w-4 h-4 rounded-full
                    border border-product-300
                    duration-300
                  "
                  :class="[authenticationMode === 'kerberos' ? 'bg-productForm-600 border-productForm-600' : '']"
                >
                  <span class="inline-block w-1.5 h-1.5 rounded-full bg-white"></span>
                </div>
              </div>
              <div class="w-3/5 flex flex-col ml-10">
                <p class="text-sm font-medium text-product-700 mb-2">Principal</p>
                <Textarea
                  class="w-full"
                  :placeholder="authPrincipalPlaceholder"
                  :defVal="hiveJdbc.authentication.kerberos.principal"
                  :isError="errors['hive.jdbc'].authentication.kerberos.principal.isError"
                  :errorMessage="errors['hive.jdbc'].authentication.kerberos.principal.errorRes"
                  @changed="mole.setSinkRemoteHiveAuthenticationPrincipal"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="h-full w-[1px] bg-gray-400 absolute left-1/2 -translate-x-[2.5rem]"></div>

      <div class="w-full">
        <div class="flex flex-col items-start mb-5">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Header</p>
          <Switcher
            :defVal="header"
            @changed="mole.setSinkRemoteHiveHeader"
          />
        </div>

        <div class="flex flex-col items-start mb-5">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Sep</p>
          <TextInput
            class="w-full"
            :defVal="sep"
            @changed="mole.setSinkRemoteHiveSep"
          />
        </div>

        <div class="flex flex-col items-start mb-5">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Partition By</p>
          <TextInput
            class="w-full"
            :placeholder="partitionByPlaceholder"
            :defVal="partitionBy"
            :isError="errors.partitionBy.isError"
            :errorMessage="errors.partitionBy.errorRes"
            @changed="mole.setSinkRemoteHivePartitionBy"
          />
        </div>

        <div class="flex flex-col items-start mb-5">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Partition Size</p>
          <TextInput
            class="w-full"
            :placeholder="partitionSizePlaceholder"
            :defVal="partitionSize"
            :isError="errors.partitionSize.isError"
            :errorMessage="errors.partitionSize.errorRes"
            @changed="mole.setSinkRemoteHivePartitionSize"
          />
        </div>

        <div class="flex flex-col items-start mb-4">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Date Cast</p>
          <Switcher
            :defVal="dateCast"
            @changed="mole.setSinkRemoteHiveDateCast"
          />
        </div>

        <div class="flex flex-col items-start mb-4">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Time Cast</p>
          <Switcher
            :defVal="timeCast"
            @changed="mole.setSinkRemoteHiveTimeCast"
          />
        </div>

        <div class="flex flex-col items-start">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Decimal Cast</p>
          <Switcher
            :defVal="decimalCast"
            @changed="mole.setSinkRemoteHiveDecimalCast"
          />
        </div>
      </div>
    </div>
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Textarea, Switcher, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { SinkRemoteHive } from '../../store/mole'

const mole = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkRemoteHive>,
    required: true
  }
})

const {
  authenticationMode,
  operatorListActiveIndex,
  formatListActiveIndex,
  "hive.jdbc": hiveJdbc,
  "fs.path": fsPath,
  sep,
  header,
  partitionBy,
  partitionSize,
  dateCast,
  timeCast,
  decimalCast,
  errors
} = toRefs(props.data)

const uriPlaceholder = ref<string>("localhost:10000")
const databaseNamePlaceholder = ref<string>("name")
const tableNamePlaceholder = ref<string>("name")
const authUsernamePlaceholder = ref<string>("user123, $USERNAME")
const authPasswordPlaceholder = ref<string>("youpassowrd, $PASSWORD")
const authPrincipalPlaceholder = ref<string>(`principal: "YOURNAME/YOURHOST@YOURDMAIN" 
// 與Hive JDBC URL相同的pricipal`)
const pathPlaceholder = ref<string>("hdfs://REMOTE_NAMENODE_HOST:REMOTE_NAMENODE_PORT/YOUR_PATH")
const partitionByPlaceholder = ref<string>("Col1, Col2...")
const partitionSizePlaceholder = ref<string>("integer")

</script>
