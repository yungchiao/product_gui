<template>
<div>
  <div>
    <p class="text-lg font-medium text-product-900">Hive JDBC 連線資訊</p>
    <p class="text-sm font-normal text-product-500">
      透過 Hive JDBC 接口讀取 Hive 資料。<br />
      可解決因為 Sentry 的權限設定，導致 Spark 無法直接讀取 Hive 資料表的問題目前僅支持在<br />
      spark2.4.0.cloudera上運行
    </p>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="h-[26rem] overflow-auto">
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>URI
      </p>
      <TextInput
        :placeholder="uriPlaceholder"
        :isEnabled="isUriEnabled"
        :defVal="mainStore.sourceView.hiveJdbc.uri"
        :isError="mainStore.sourceView.hiveJdbc.errors.uri?.isError"
        :errorMessage="mainStore.sourceView.hiveJdbc.errors.uri?.errorRes"
        @changed="mainStore.setHiveJdbcUri"
        data-cy="hiveJdbc-uriInput"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Database
      </p>
      <TextInput
        :placeholder="databasePlaceholder"
        :isEnabled="isDatabaseEnabled"
        :defVal="mainStore.sourceView.hiveJdbc.database"
        :isError="mainStore.sourceView.hiveJdbc.errors.database?.isError"
        :errorMessage="mainStore.sourceView.hiveJdbc.errors.database?.errorRes"
        @changed="mainStore.setHiveJdbcDatabase"
        data-cy="hiveJdbc-databaseInput"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex flex-col">
      <p class="text-sm font-medium text-product-700 w-1/3 mb-4">
        <span class="text-red-600 mr-1">(必填)</span>Authentication
      </p>
      <div class="w-full">
        <div class="flex items-start">
          <div class="flex w-1/3 relative">
            <input
              v-model="mainStore.sourceView.hiveJdbc.authenticationMode"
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
              :class="[mainStore.sourceView.hiveJdbc.authenticationMode === 'simple' ? 'bg-productForm-600 border-productForm-600' : '']"
            >
              <span class="inline-block w-1.5 h-1.5 rounded-full bg-white"></span>
            </div>
          </div>

          <div class="w-3/5">
            <div class="flex items-center justify-between mb-6">
              <p class="text-sm font-medium text-product-700">Username</p>
              <div class="w-[70%]">
                <TextInput
                  class="w-full mb-2 max-w-[100%]"
                  :placeholder="userPlaceholder"
                  :isEnabled="isUserEnabled"
                  :defVal="mainStore.sourceView.hiveJdbc.authentication.simple.username"
                  :isError="mainStore.sourceView.hiveJdbc.errors.authentication.simple.username.isError"
                  :errorMessage="mainStore.sourceView.hiveJdbc.errors.authentication.simple.username.errorRes"
                  @changed="mainStore.setHiveJdbcAuthenticationUsername"
                  data-cy="hiveJdbc-usernameInput"
                />
                <p class="text-xs text-product-500">可使用 “$變數名” 讓 Mole 執行時帶入值</p>
              </div>
            </div>
            <div class="flex items-center justify-between">
              <p class="text-sm font-medium text-product-700">Password</p>
              <div class="w-[70%]">
                <TextInput
                  class="w-full mb-2 max-w-[100%]"
                  :placeholder="passwordPlaceholder"
                  :isEnabled="isPasswordEnabled"
                  :defVal="mainStore.sourceView.hiveJdbc.authentication.simple.password"
                  :isError="mainStore.sourceView.hiveJdbc.errors.authentication.simple.password.isError"
                  :errorMessage="mainStore.sourceView.hiveJdbc.errors.authentication.simple.password.errorRes"
                  @changed="mainStore.setHiveJdbcAuthenticationPassword"
                  data-cy="hiveJdbc-passwordInput"
                />
                <p class="text-xs text-product-500">可使用 “$變數名” 讓 Mole 執行時帶入值</p>
              </div>
            </div>
            <div class="h-0.5 w-full my-5 bg-grey-200"></div>
          </div>
        </div>

        <div class="flex items-start">
          <div class="flex w-1/3 relative">
            <input
              v-model="mainStore.sourceView.hiveJdbc.authenticationMode"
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
              :class="[mainStore.sourceView.hiveJdbc.authenticationMode === 'kerberos' ? 'bg-productForm-600 border-productForm-600' : '']"
            >
              <span class="inline-block w-1.5 h-1.5 rounded-full bg-white"></span>
            </div>
          </div>
          <div class="w-3/5 flex justify-between">
            <p class="text-sm font-medium text-product-700">Principal</p>
            <Textarea
              class="w-[70%]"
              :placeholder="principalPlaceholder"
              :isEnabled="isPrincipalEnabled"
              :defVal="mainStore.sourceView.hiveJdbc.authentication.kerberos.principal"
              :isError="mainStore.sourceView.hiveJdbc.errors.authentication.kerberos.principal.isError"
              :errorMessage="mainStore.sourceView.hiveJdbc.errors.authentication.kerberos.principal.errorRes"
              @changed="mainStore.setHiveJdbcAuthenticationPrincipal"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Query
      </p>
      <Textarea
        :placeholder="queryPlaceholder"
        :isEnabled="isQueryEnabled"
        :defVal="mainStore.sourceView.hiveJdbc.query"
        :isError="mainStore.sourceView.hiveJdbc.errors.query?.isError"
        :errorMessage="mainStore.sourceView.hiveJdbc.errors.query?.errorRes"
        @changed="mainStore.setHiveJdbcQuery"
        data-cy="hiveJdbc-queryInput"
      />
    </div>
    <div class="h-0.5 w-full my-6 bg-grey-200"></div>

    <div class="flex items-center mb-7">
      <p class="text-sm font-medium text-product-700 w-1/3">
        Enable Partition (Partition By)
      </p>
      <Switcher
        :defVal="mainStore.sourceView.hiveJdbc.isPartitionEnabled"
        :isEnabled="isPartitionEnabled"
        @changed="mainStore.setHiveJdbcPartitionBy"
      />
    </div>

    <div>
      <div class="flex items-center mb-5">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Column Name</p>
      <TextInput
        :placeholder="columnNamePlaceholder"
        :isEnabled="mainStore.sourceView.hiveJdbc.isPartitionEnabled"
        :defVal="mainStore.sourceView.hiveJdbc.partitionBy.columnName"
        :isError="mainStore.sourceView.hiveJdbc.errors.partitionBy.columnName?.isError"
        :errorMessage="mainStore.sourceView.hiveJdbc.errors.partitionBy.columnName?.errorRes"
        @changed="mainStore.setHiveJdbcColumnName"
        data-cy="hiveJdbc-columnNameInput"
      />
    </div>

    <div class="flex items-center mb-5">
      <p class="text-sm font-medium text-product-700 w-1/3">Partition Number</p>
      <TextInput
        :placeholder="partitionPlaceholder"
        :isEnabled="mainStore.sourceView.hiveJdbc.isPartitionEnabled"
        :defVal="mainStore.sourceView.hiveJdbc.partitionBy.partitionNum"
        :isError="mainStore.sourceView.hiveJdbc.errors.partitionBy.partitionNum?.isError"
        :errorMessage="mainStore.sourceView.hiveJdbc.errors.partitionBy.partitionNum?.errorRes"
        @changed="mainStore.setHiveJdbcPartitionNumber"
      />
    </div>

    <div class="flex items-center mb-5">
      <p class="text-sm font-medium text-product-700 w-1/3">Where Clause</p>
      <TextInput
        :placeholder="whereClausPlaceholder"
        :isEnabled="mainStore.sourceView.hiveJdbc.isPartitionEnabled"
        :defVal="mainStore.sourceView.hiveJdbc.partitionBy.whereClause"
        :isError="mainStore.sourceView.hiveJdbc.errors.partitionBy.whereClause?.isError"
        :errorMessage="mainStore.sourceView.hiveJdbc.errors.partitionBy.whereClause?.errorRes"
        @changed="mainStore.setHiveJdbcWhereClause"
      />
    </div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Allow Column Null</p>
      <Switcher
        :defVal="mainStore.sourceView.hiveJdbc.partitionBy.allowColNull"
        :isEnabled="mainStore.sourceView.hiveJdbc.isPartitionEnabled"
        @changed="mainStore.setHiveJdbcAllowColumnNull"
      />
    </div>
    </div>

  </div>
</div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import {
  TextInput,
  Textarea,
  Switcher
} from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mainStore = useMoleStore()

const uriPlaceholder = ref<string>("")
const databasePlaceholder = ref<string>("")
const userPlaceholder = ref<string>("")
const passwordPlaceholder = ref<string>("")
const principalPlaceholder = ref<string>("")
const queryPlaceholder = ref<string>("")
const columnNamePlaceholder = ref<string>("id")
const partitionPlaceholder = ref<string>("5")
const whereClausPlaceholder = ref<string>("id > 100")

const isUriEnabled = ref<boolean>(true)
const isDatabaseEnabled = ref<boolean>(true)
const isUserEnabled = ref<boolean>(true)
const isPasswordEnabled = ref<boolean>(true)
const isPrincipalEnabled = ref<boolean>(true)
const isQueryEnabled = ref<boolean>(true)
const isPartitionEnabled = ref<boolean>(true)

</script>
