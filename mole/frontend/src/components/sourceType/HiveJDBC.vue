<template>
<div>
  <div>
    <p class="text-lg font-medium text-product-900">Hive JDBC 連線資訊</p>
    <p class="text-sm font-normal text-product-500">
      透過 Hive JDBC 接口讀取 Hive 資料。
      可解決因為 Sentry 的權限設定，導致 Spark 無法直接讀取 Hive 資料表的問題目前僅支持在spark2.4.0.cloudera上運行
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
      <p class="text-sm font-medium text-product-700 w-1/3">User</p>
      <TextInput
        :placeholder="userPlaceholder"
        :isEnabled="isUserEnabled"
        :defVal="mole.sourceView.hiveJdbc.user"
        :isError="mole.sourceView.hiveJdbc.errors.user?.isError"
        :errorMessage="mole.sourceView.hiveJdbc.errors.user?.errorRes"
        @changed="mole.setHiveJdbcUser"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Password</p>
      <TextInput
        :placeholder="passwordPlaceholder"
        :isEnabled="isPasswordEnabled"
        :defVal="mole.sourceView.hiveJdbc.password"
        :isError="mole.sourceView.hiveJdbc.errors.password?.isError"
        :errorMessage="mole.sourceView.hiveJdbc.errors.password?.errorRes"
        @changed="mole.setHiveJdbcPassword"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>

    <div class="flex items-start">
      <p class="text-sm font-medium text-product-700 w-1/3">Kerboeros</p>
      <Textarea
        :placeholder="kerboerosPlaceholder"
        :isEnabled="isKerboerosEnabled"
        :defVal="mole.sourceView.hiveJdbc.kerboeros"
        :isError="mole.sourceView.hiveJdbc.errors.kerboeros?.isError"
        :errorMessage="mole.sourceView.hiveJdbc.errors.kerboeros?.errorRes"
        @changed="mole.setHiveJdbcKerboeros"
      />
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
const userPlaceholder = ref<string>("")
const passwordPlaceholder = ref<string>("")
const kerboerosPlaceholder = ref<string>("")
const queryPlaceholder = ref<string>("")
const columnNamePlaceholder = ref<string>("")
const partitionPlaceholder = ref<string>("")
const whereClausPlaceholder = ref<string>("")

const isUriEnabled = ref<boolean>(true)
const isUserEnabled = ref<boolean>(true)
const isPasswordEnabled = ref<boolean>(true)
const isKerboerosEnabled = ref<boolean>(true)
const isQueryEnabled = ref<boolean>(true)
const isColumnNameEnabled = ref<boolean>(true)
const isPartitionNumberEnabled = ref<boolean>(true)
const isWhereClauseEnabled = ref<boolean>(true)
const isAllowColumnNullEnabled = ref<boolean>(true)

</script>
