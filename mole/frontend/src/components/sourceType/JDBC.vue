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
        :list="mole.databaseList"
        :isEnabled="isTypeEnabled"
        :selectedIndex="mole.sourceView.jdbc.databaseListActiveIndex"
        @changed="mole.setJdbcDatabaseType"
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
        :defVal="mole.sourceView.jdbc.database"
        :isError="mole.sourceView.jdbc.errors.database?.isError"
        :errorMessage="mole.sourceView.jdbc.errors.database?.errorRes"
        @changed="mole.setJdbcDatabase"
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
        :defVal="mole.sourceView.jdbc.uri"
        :isError="mole.sourceView.jdbc.errors.uri?.isError"
        :errorMessage="mole.sourceView.jdbc.errors.uri?.errorRes"
        @changed="mole.setJdbcUri"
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
          :defVal="mole.sourceView.jdbc.user"
          :isError="mole.sourceView.jdbc.errors.user?.isError"
          :errorMessage="mole.sourceView.jdbc.errors.user?.errorRes"
          @changed="mole.setJdbcUser"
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
          :defVal="mole.sourceView.jdbc.password"
          :isError="mole.sourceView.jdbc.errors.password?.isError"
          :errorMessage="mole.sourceView.jdbc.errors.password?.errorRes"
          @changed="mole.setJdbcPassword"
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
        :defVal="mole.sourceView.jdbc.query"
        :isError="mole.sourceView.jdbc.errors.query?.isError"
        :errorMessage="mole.sourceView.jdbc.errors.query?.errorRes"
        @changed="mole.setJdbcQuery"
      />
    </div>
    <div class="h-0.5 w-full my-6 bg-grey-200"></div>

    <div class="flex items-center mb-7">
      <p class="text-sm font-medium text-product-700 w-1/3">
        Enable Partition (Partition By)
      </p>
      <Switcher
        :defVal="mole.sourceView.jdbc.isPartitionEnabled"
        :isEnabled="isPartitionEnabled"
        @changed="mole.setJdbcPartitionBy"
      />
    </div>

    <div>
      <div class="flex items-center mb-5">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Column Name</p>
      <TextInput
        :placeholder="columnNamePlaceholder"
        :isEnabled="mole.sourceView.jdbc.isPartitionEnabled"
        :defVal="mole.sourceView.jdbc.partitionBy.columnName"
        :isError="mole.sourceView.jdbc.errors.partitionBy.columnName?.isError"
        :errorMessage="mole.sourceView.jdbc.errors.partitionBy.columnName?.errorRes"
        @changed="mole.setJdbcColumnName"
      />
      </div>
    </div>

    <div class="flex items-center mb-5">
      <p class="text-sm font-medium text-product-700 w-1/3">Partition Number</p>
      <TextInput
        :placeholder="partitionPlaceholder"
        :isEnabled="mole.sourceView.jdbc.isPartitionEnabled"
        :defVal="mole.sourceView.jdbc.partitionBy.partitionNum"
        :isError="mole.sourceView.jdbc.errors.partitionBy.partitionNum?.isError"
        :errorMessage="mole.sourceView.jdbc.errors.partitionBy.partitionNum?.errorRes"
        @changed="mole.setJdbcPartitionNumber"
      />
    </div>

    <div class="flex items-center mb-5">
      <p class="text-sm font-medium text-product-700 w-1/3">Where Clause</p>
      <TextInput
        :placeholder="whereClausPlaceholder"
        :isEnabled="mole.sourceView.jdbc.isPartitionEnabled"
        :defVal="mole.sourceView.jdbc.partitionBy.whereClause"
        :isError="mole.sourceView.jdbc.errors.partitionBy.whereClause?.isError"
        :errorMessage="mole.sourceView.jdbc.errors.partitionBy.whereClause?.errorRes"
        @changed="mole.setJdbcWhereClause"
      />
    </div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Allow Column Null</p>
      <Switcher
        :defVal="mole.sourceView.jdbc.partitionBy.allowColNull"
        :isEnabled="mole.sourceView.jdbc.isPartitionEnabled"
        @changed="mole.setJdbcAllowColumnNull"
      />
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Dropdown, TextInput, Textarea, Switcher } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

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
