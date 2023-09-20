<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Oracle Sink 設定</p>
    <p class="text-sm font-normal text-product-500">將資料寫入 Oracle 資料庫</p>
  </div>

  <div class="flex h-[26rem] overflow-auto">
    <div class="w-1/2">
      <div class="flex flex-col items-start mb-6">
        <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>URI
        </p>
        <TextInput
          class="w-full"
          :placeholder="uriPlaceholder"
          :isEnabled="isUriIsEnabled"
          :defVal="uri"
          :isError="errors.uri?.isError"
          :errorMessage="errors.uri?.errorRes"
          @changed="mainStore.setSinkOracleUri"
        />
      </div>

      <div class="flex flex-col items-start">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Operation
        </p>
        <Dropdown
          :list="mainStore.sinkOperatorList"
          :selectedIndex="operatorListActiveIndex"
          :isDisabled="true"
          @changed="mainStore.setSinkOracleOperation"
        />
      </div>
    </div>

    <div class="w-1/2">
      <div class="flex flex-col items-start mb-4">
        <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Database Name
        </p>
        <TextInput
          class="w-full"
          :placeholder="databaseNamePlaceholder"
          :isEnabled="isDatabaseNameEnabled"
          :defVal="database"
          :isError="errors.database?.isError"
          :errorMessage="errors.database?.errorRes"
          @changed="mainStore.setSinkOracleDatabaseName"
        />
      </div>

      <div class="flex flex-col items-start mb-4">
        <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Table
        </p>
        <TextInput
          class="w-full"
          :placeholder="tablePlaceholder"
          :isEnabled="isTableEnabled"
          :defVal="table"
          :isError="errors.table?.isError"
          :errorMessage="errors.table?.errorRes"
          @changed="mainStore.setSinkOracleTable"
        />
      </div>

      <div class="flex flex-col items-start mb-4">
        <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>User Name
        </p>
        <div class="w-full">
          <TextInput
            class="w-full mb-2"
            :placeholder="userNamePlaceholder"
            :isEnabled="isUserNameEnabled"
            :defVal="user"
            :isError="errors.user?.isError"
            :errorMessage="errors.user?.errorRes"
            @changed="mainStore.setSinkOracleUser"
          />
          <p class="text-xs text-product-500">可使用 “$變數名” 讓 Mole 執行時帶入值</p>
        </div>
      </div>

      <div class="flex flex-col items-start">
        <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Password
        </p>
        <div class="w-full">
          <TextInput
            class="w-full mb-2"
            :placeholder="passwrodPlaceholder"
            :isEnabled="isPassowrdEnabled"
            :defVal="password"
            :isError="errors.password?.isError"
            :errorMessage="errors.password?.errorRes"
            @changed="mainStore.setSinkOraclePassword"
          />
          <p class="text-xs text-product-500">可使用 “$變數名” 讓 Mole 執行時帶入值</p>
        </div>
      </div>
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { SinkOracle } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkOracle>,
    required: true
  }
})

const {
  uri,
  database,
  table,
  user,
  password,
  errors,
  operatorListActiveIndex
} = toRefs(props.data)

const uriPlaceholder = ref<string>("oracle.localhost:1521")
const databaseNamePlaceholder = ref<string>("")
const tablePlaceholder = ref<string>("")
const userNamePlaceholder = ref<string>("")
const passwrodPlaceholder = ref<string>("")

const isUriIsEnabled = ref<boolean>(true)
const isDatabaseNameEnabled = ref<boolean>(true)
const isTableEnabled = ref<boolean>(true)
const isUserNameEnabled = ref<boolean>(true)
const isPassowrdEnabled = ref<boolean>(true)

</script>
