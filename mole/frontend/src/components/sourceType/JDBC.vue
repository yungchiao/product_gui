<template>
<div>
  <div>
    <p class="text-lg font-medium text-product-900">JDBC 連線資訊</p>
    <p class="text-sm font-normal text-product-500">Mole 支援多種 JDBC 類型的資料庫</p>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">
      <span class="text-red-600">(必填)</span>Database
    </p>
    <Dropdown
      :list="mole.sourceView.jdbc.databaseList"
      @changed="mole.setJdbcDatabase"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">
      <span class="text-red-600">(必填)</span>URI
    </p>
    <TextInput
      :config="uriConfig"
      :defVal="mole.sourceView.jdbc.uri"
      :isError="mole.sourceView.jdbc.errors.uri.isError"
      :errorMessage="mole.sourceView.jdbc.errors.uri.errorRes"
      @changed="mole.setJdbcUri"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">
      <span class="text-red-600">(必填)</span>User
    </p>
    <TextInput
      :config="userConfig"
      :defVal="mole.sourceView.jdbc.user"
      :isError="mole.sourceView.jdbc.errors.user.isError"
      :errorMessage="mole.sourceView.jdbc.errors.user.errorRes"
      @changed="mole.setJdbcUser"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">
      <span class="text-red-600">(必填)</span>Password
    </p>
    <TextInput
      :config="passwordConfig"
      :defVal="mole.sourceView.jdbc.password"
      :isError="mole.sourceView.jdbc.errors.password.isError"
      :errorMessage="mole.sourceView.jdbc.errors.password.errorRes"
      @changed="mole.setJdbcPassword"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="flex items-center">
    <p class="text-sm font-medium text-product-700 w-1/3">
      <span class="text-red-600">(必填)</span>Query
    </p>
    <Textarea
      :config="queryConfig"
      :defVal="mole.sourceView.jdbc.query"
      :isError="mole.sourceView.jdbc.errors.query.isError"
      :errorMessage="mole.sourceView.jdbc.errors.query.errorRes"
      @changed="mole.setJdbcQuery"
    />
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>
</div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { Dropdown, TextInput, Textarea } from '../../../../../common/frontend/src/components'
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

const queryConfig = reactive({
  errorText: { typeError: "" },
  placeholder: "",
  isRequired: false
})

const uriDisabled = ref<boolean>(false)
const userDisabled = ref<boolean>(false)
const passwordDisabled = ref<boolean>(false)
const queryDisabled = ref<boolean>(false)

</script>