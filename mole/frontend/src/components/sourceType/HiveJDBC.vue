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
        :defVal="mole.sourceView.hiveJdbc.uri"
        :isError="mole.sourceView.hiveJdbc.errors.uri?.isError"
        :errorMessage="mole.sourceView.hiveJdbc.errors.uri?.errorRes"
        @changed="mole.setHiveJdbcUri"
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
        :defVal="mole.sourceView.hiveJdbc.database"
        :isError="mole.sourceView.hiveJdbc.errors.database?.isError"
        :errorMessage="mole.sourceView.hiveJdbc.errors.database?.errorRes"
        @changed="mole.setHiveJdbcDatabase"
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
              v-model="mole.sourceView.hiveJdbc.authenticationMode"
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
              :class="[mole.sourceView.hiveJdbc.authenticationMode === 'simple' ? 'bg-productForm-600 border-productForm-600' : '']"
            >
              <span class="inline-block w-1.5 h-1.5 rounded-full bg-white"></span>
            </div>
          </div>

          <div class="w-3/5">
            <div class="flex items-center justify-between mb-6">
              <p class="text-sm font-medium text-product-700">Username</p>
              <TextInput
                class="w-full"
                :placeholder="userPlaceholder"
                :isEnabled="isUserEnabled"
                :defVal="mole.sourceView.hiveJdbc.authentication.simple.username"
                :isError="mole.sourceView.hiveJdbc.errors.authentication.simple.username.isError"
                :errorMessage="mole.sourceView.hiveJdbc.errors.authentication.simple.username.errorRes"
                @changed="mole.setHiveJdbcAuthenticationUsername"
              />
            </div>
            <div class="flex items-center justify-between">
              <p class="text-sm font-medium text-product-700">Password</p>
              <TextInput
                class="w-full"
                :placeholder="passwordPlaceholder"
                :isEnabled="isPasswordEnabled"
                :defVal="mole.sourceView.hiveJdbc.authentication.simple.password"
                :isError="mole.sourceView.hiveJdbc.errors.authentication.simple.password.isError"
                :errorMessage="mole.sourceView.hiveJdbc.errors.authentication.simple.password.errorRes"
                @changed="mole.setHiveJdbcAuthenticationPassword"
              />
            </div>
            <div class="h-0.5 w-full my-5 bg-grey-200"></div>
          </div>
        </div>

        <div class="flex items-start">
          <div class="flex w-1/3 relative">
            <input
              v-model="mole.sourceView.hiveJdbc.authenticationMode"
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
              :class="[mole.sourceView.hiveJdbc.authenticationMode === 'kerberos' ? 'bg-productForm-600 border-productForm-600' : '']"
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
              :defVal="mole.sourceView.hiveJdbc.authentication.kerberos.principal"
              :isError="mole.sourceView.hiveJdbc.errors.authentication.kerberos.principal.isError"
              :errorMessage="mole.sourceView.hiveJdbc.errors.authentication.kerberos.principal.errorRes"
              @changed="mole.setHiveJdbcAuthenticationPrincipal"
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
        :defVal="mole.sourceView.hiveJdbc.query"
        :isError="mole.sourceView.hiveJdbc.errors.query?.isError"
        :errorMessage="mole.sourceView.hiveJdbc.errors.query?.errorRes"
        @changed="mole.setHiveJdbcQuery"
      />
    </div>
    <div class="h-0.5 w-full mt-5 mb-2 bg-grey-200"></div>

    <p class="text-sm font-medium text-product-700 w-1/3 mb-10">
      <span class="text-red-600 mr-1">(必填)</span>Partition By
    </p>

    <div class="flex items-center mb-5">
      <p class="text-sm font-medium text-product-700 w-1/3">Column Name</p>
      <TextInput
        :placeholder="columnNamePlaceholder"
        :isEnabled="isColumnNameEnabled"
        :defVal="mole.sourceView.hiveJdbc.columnName"
        :isError="mole.sourceView.hiveJdbc.errors.columnName?.isError"
        :errorMessage="mole.sourceView.hiveJdbc.errors.columnName?.errorRes"
        @changed="mole.setHiveJdbcColumnName"
      />
    </div>

    <div class="flex items-center mb-5">
      <p class="text-sm font-medium text-product-700 w-1/3">Partition Number</p>
      <TextInput
        :placeholder="partitionPlaceholder"
        :isEnabled="isPartitionNumberEnabled"
        :defVal="mole.sourceView.hiveJdbc.partitionNumber"
        :isError="mole.sourceView.hiveJdbc.errors.partitionNumber?.isError"
        :errorMessage="mole.sourceView.hiveJdbc.errors.partitionNumber?.errorRes"
        @changed="mole.setHiveJdbcPartitionNumber"
      />
    </div>

    <div class="flex items-center mb-5">
      <p class="text-sm font-medium text-product-700 w-1/3">Where Clause</p>
      <TextInput
        :placeholder="whereClausPlaceholder"
        :isEnabled="isWhereClauseEnabled"
        :defVal="mole.sourceView.hiveJdbc.whereClause"
        :isError="mole.sourceView.hiveJdbc.errors.whereClause?.isError"
        :errorMessage="mole.sourceView.hiveJdbc.errors.whereClause?.errorRes"
        @changed="mole.setHiveJdbcWhereClause"
      />
    </div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Allow Column Null</p>
      <Switcher
        :defVal="mole.sourceView.hiveJdbc.allowColumnNull"
        :isEnabled="isAllowColumnNullEnabled"
        @changed="mole.setHiveJdbcAllowColumnNull"
      />
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  TextInput,
  Textarea,
  Switcher
} from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

const uriPlaceholder = ref<string>("")
const databasePlaceholder = ref<string>("")
const userPlaceholder = ref<string>("")
const passwordPlaceholder = ref<string>("")
const principalPlaceholder = ref<string>("")
const queryPlaceholder = ref<string>("")
const columnNamePlaceholder = ref<string>("")
const partitionPlaceholder = ref<string>("")
const whereClausPlaceholder = ref<string>("")

const isUriEnabled = ref<boolean>(true)
const isDatabaseEnabled = ref<boolean>(true)
const isUserEnabled = ref<boolean>(true)
const isPasswordEnabled = ref<boolean>(true)
const isPrincipalEnabled = ref<boolean>(true)
const isQueryEnabled = ref<boolean>(true)
const isColumnNameEnabled = ref<boolean>(true)
const isPartitionNumberEnabled = ref<boolean>(true)
const isWhereClauseEnabled = ref<boolean>(true)
const isAllowColumnNullEnabled = ref<boolean>(true)

</script>
