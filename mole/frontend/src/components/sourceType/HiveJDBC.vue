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

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">
      <span class="text-red-600">(必填)</span>URI
    </p>
    <TextInput
      :config="uriConfig"
      :defVal="mole.sourceView.hiveJdbc.uri"
      :isError="mole.sourceView.hiveJdbc.errors.uri.isError"
      :errorMessage="mole.sourceView.hiveJdbc.errors.uri.errorRes"
      @changed="mole.setHiveJdbcUri"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">User</p>
    <TextInput
      :config="userConfig"
      :defVal="mole.sourceView.hiveJdbc.user"
      :isError="mole.sourceView.hiveJdbc.errors.user.isError"
      :errorMessage="mole.sourceView.hiveJdbc.errors.user.errorRes"
      @changed="mole.setHiveJdbcUser"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">Password</p>
    <TextInput
      :config="passwordConfig"
      :defVal="mole.sourceView.hiveJdbc.password"
      :isError="mole.sourceView.hiveJdbc.errors.password.isError"
      :errorMessage="mole.sourceView.hiveJdbc.errors.password.errorRes"
      @changed="mole.setHiveJdbcPassword"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">Kerboeros</p>
    <Textarea
      :config="kerboerosConfig"
      :defVal="mole.sourceView.hiveJdbc.kerboeros"
      :isError="mole.sourceView.hiveJdbc.errors.kerboeros.isError"
      :errorMessage="mole.sourceView.hiveJdbc.errors.kerboeros.errorRes"
      @changed="mole.setHiveJdbcKerboeros"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">
      <span class="text-red-600">(必填)</span>Query
    </p>
    <Textarea
      :config="queryConfig"
      :defVal="mole.sourceView.hiveJdbc.query"
      :isError="mole.sourceView.hiveJdbc.errors.query.isError"
      :errorMessage="mole.sourceView.hiveJdbc.errors.query.errorRes"
      @changed="mole.setHiveJdbcQuery"
    />
  </div>
  <div class="h-0.5 w-full mt-5 mb-2 bg-grey-200"></div>

  <p class="text-sm font-medium text-product-700 w-1/3 mb-10">
    <span class="text-red-600">(必填)</span>Partition By
  </p>

  <div class="flex items-center mb-5">
    <p class="text-sm font-medium text-product-700 w-1/3">Column Name</p>
    <TextInput
      :config="columnNameConfig"
      :defVal="mole.sourceView.hiveJdbc.columnName"
      :isError="mole.sourceView.hiveJdbc.errors.columnName.isError"
      :errorMessage="mole.sourceView.hiveJdbc.errors.columnName.errorRes"
      @changed="mole.setHiveJdbcColumnName"
    />
  </div>

  <div class="flex items-center mb-5">
    <p class="text-sm font-medium text-product-700 w-1/3">Partition Number</p>
    <TextInput
      :config="partitionNumber"
      :defVal="mole.sourceView.hiveJdbc.partitionNumber"
      :isError="mole.sourceView.hiveJdbc.errors.partitionNumber.isError"
      :errorMessage="mole.sourceView.hiveJdbc.errors.partitionNumber.errorRes"
      @changed="mole.setHiveJdbcPartitionNumber"
    />
  </div>

  <div class="flex items-center mb-5">
    <p class="text-sm font-medium text-product-700 w-1/3">Where Clause</p>
    <TextInput
      :config="whereClauseConfig"
      :defVal="mole.sourceView.hiveJdbc.whereClause"
      :isError="mole.sourceView.hiveJdbc.errors.whereClause.isError"
      :errorMessage="mole.sourceView.hiveJdbc.errors.whereClause.errorRes"
      @changed="mole.setHiveJdbcWhereClause"
    />
  </div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">Allow Column Null</p>
    <Switcher
      :config="allowColumnNullConfig"
      :defVal="mole.sourceView.hiveJdbc.allowColumnNull"
      @changed="mole.setHiveJdbcAllowColumnNull"
    />
  </div>

</div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  TextInput,
  Textarea,
  Switcher
} from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

const uriConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const userConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const passwordConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const kerboerosConfig = reactive({
  errorText: { typeError: "" },
  placeholder: "",
  isRequired: false
})

const queryConfig = reactive({
  errorText: { typeError: "" },
  placeholder: "",
  isRequired: false
})

const columnNameConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const partitionNumber = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const whereClauseConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const allowColumnNullConfig = reactive({
  errorText: ""
})

const uriDisabled = ref<boolean>(false)
const userDisabled = ref<boolean>(false)
const passwordDisabled = ref<boolean>(false)
const kerboerosDisabled = ref<boolean>(false)
const queryDisabled = ref<boolean>(false)
const columnNameDisabled = ref<boolean>(false)
const partitionNumberDisabled = ref<boolean>(false)
const whereClauseDisabled = ref<boolean>(false)
const allowColumnNullDisabled = ref<boolean>(false)

</script>