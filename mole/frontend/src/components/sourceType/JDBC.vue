<template>
<div>
  <div>
    <p class="text-lg font-medium text-product-900">JDBC 連線資訊</p>
    <p class="text-sm font-normal text-product-500">Mole 支援多種 JDBC 類型的資料庫</p>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="h-[26rem] overflow-auto">
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Type
      </p>
      <Dropdown
        :list="mainStore.databaseList"
        :isEnabled="isTypeEnabled"
        :selectedIndex="mainStore.sourceView.jdbc.databaseListActiveIndex"
        @changed="mainStore.setJdbcDatabaseType"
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
        :defVal="mainStore.sourceView.jdbc.database"
        :isError="mainStore.sourceView.jdbc.errors.database?.isError"
        :errorMessage="mainStore.sourceView.jdbc.errors.database?.errorRes"
        @changed="mainStore.setJdbcDatabase"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>URI
      </p>
      <TextInput
        :placeholder="uriPlaceholder"
        :isEnabled="isUriEnabled"
        :defVal="mainStore.sourceView.jdbc.uri"
        :isError="mainStore.sourceView.jdbc.errors.uri?.isError"
        :errorMessage="mainStore.sourceView.jdbc.errors.uri?.errorRes"
        @changed="mainStore.setJdbcUri"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>User
      </p>
      <div class="w-2/3">
        <TextInput
          class="w-1/2 mb-2"
          :placeholder="userPlaceholder"
          :isEnabled="isUserEnabled"
          :defVal="mainStore.sourceView.jdbc.user"
          :isError="mainStore.sourceView.jdbc.errors.user?.isError"
          :errorMessage="mainStore.sourceView.jdbc.errors.user?.errorRes"
          @changed="mainStore.setJdbcUser"
        />
        <p class="text-xs text-product-500">可使用 “$變數名” 讓 Mole 執行時帶入值</p>
      </div>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Password
      </p>
      <div class="w-2/3">
        <TextInput
          class="w-1/2 mb-2"
          :placeholder="passwordPlaceholder"
          :isEnabled="isPasswordEnabled"
          :defVal="mainStore.sourceView.jdbc.password"
          :isError="mainStore.sourceView.jdbc.errors.password?.isError"
          :errorMessage="mainStore.sourceView.jdbc.errors.password?.errorRes"
          @changed="mainStore.setJdbcPassword"
        />
        <p class="text-xs text-product-500">可使用 “$變數名” 讓 Mole 執行時帶入值</p>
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
        :defVal="mainStore.sourceView.jdbc.query"
        :isError="mainStore.sourceView.jdbc.errors.query?.isError"
        :errorMessage="mainStore.sourceView.jdbc.errors.query?.errorRes"
        @changed="mainStore.setJdbcQuery"
      />
    </div>
    <div class="h-0.5 w-full my-6 bg-grey-200"></div>

    <div class="flex items-center mb-7">
      <p class="text-sm font-medium text-product-700 w-1/3">
        Enable Partition (Partition By)
      </p>
      <Switcher
        :defVal="mainStore.sourceView.jdbc.isPartitionEnabled"
        :isEnabled="isPartitionEnabled"
        @changed="mainStore.setJdbcPartitionBy"
      />
    </div>

    <div>
      <div class="flex items-center mb-5">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Column Name</p>
      <TextInput
        :placeholder="columnNamePlaceholder"
        :isEnabled="mainStore.sourceView.jdbc.isPartitionEnabled"
        :defVal="mainStore.sourceView.jdbc.partitionBy.columnName"
        :isError="mainStore.sourceView.jdbc.errors.partitionBy.columnName?.isError"
        :errorMessage="mainStore.sourceView.jdbc.errors.partitionBy.columnName?.errorRes"
        @changed="mainStore.setJdbcColumnName"
      />
      </div>
    </div>

    <div class="flex items-center mb-5">
      <p class="text-sm font-medium text-product-700 w-1/3">Partition Number</p>
      <TextInput
        :placeholder="partitionPlaceholder"
        :isEnabled="mainStore.sourceView.jdbc.isPartitionEnabled"
        :defVal="mainStore.sourceView.jdbc.partitionBy.partitionNum"
        :isError="mainStore.sourceView.jdbc.errors.partitionBy.partitionNum?.isError"
        :errorMessage="mainStore.sourceView.jdbc.errors.partitionBy.partitionNum?.errorRes"
        @changed="mainStore.setJdbcPartitionNumber"
      />
    </div>

    <div class="flex items-center mb-5">
      <p class="text-sm font-medium text-product-700 w-1/3">Where Clause</p>
      <TextInput
        :placeholder="whereClausPlaceholder"
        :isEnabled="mainStore.sourceView.jdbc.isPartitionEnabled"
        :defVal="mainStore.sourceView.jdbc.partitionBy.whereClause"
        :isError="mainStore.sourceView.jdbc.errors.partitionBy.whereClause?.isError"
        :errorMessage="mainStore.sourceView.jdbc.errors.partitionBy.whereClause?.errorRes"
        @changed="mainStore.setJdbcWhereClause"
      />
    </div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Allow Column Null</p>
      <Switcher
        :defVal="mainStore.sourceView.jdbc.partitionBy.allowColNull"
        :isEnabled="mainStore.sourceView.jdbc.isPartitionEnabled"
        @changed="mainStore.setJdbcAllowColumnNull"
      />
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Dropdown, TextInput, Textarea, Switcher } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mainStore = useMoleStore()

const databasePlaceholder = ref<string>("")
const uriPlaceholder = ref<string>("")
const userPlaceholder = ref<string>("")
const passwordPlaceholder = ref<string>("")
const queryPlaceholder = ref<string>("")
const columnNamePlaceholder = ref<string>("id")
const partitionPlaceholder = ref<string>("5")
const whereClausPlaceholder = ref<string>("id > 100")

const isTypeEnabled = ref<boolean>(true)
const isDatabaseEnabled = ref<boolean>(true)
const isUriEnabled = ref<boolean>(true)
const isUserEnabled = ref<boolean>(true)
const isPasswordEnabled = ref<boolean>(true)
const isQueryEnabled = ref<boolean>(true)
const isPartitionEnabled = ref<boolean>(true)

</script>
