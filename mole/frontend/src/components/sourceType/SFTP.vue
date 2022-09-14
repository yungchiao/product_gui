<template>
  <div>
    <div>
      <p class="text-lg font-medium text-product-900">SFTP 連線資訊</p>
      <p class="text-sm font-normal text-product-500">透過 SFTP 機制從 File server 存取檔案並將其轉換成 DataFrame，支援以下檔案格式：</p>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600">(必填)</span>Host
      </p>
      <TextInput
        :config="hostConfig"
        :defVal="mole.sourceView.sftp.host"
        :isError="mole.sourceView.sftp.errors.host.isError"
        :errorMessage="mole.sourceView.sftp.errors.host.errorRes"
        @changed="mole.setSftpHost"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600">(必填)</span>Port
      </p>
      <TextInput
        :config="portConfig"
        :defVal="mole.sourceView.sftp.port"
        :isError="mole.sourceView.sftp.errors.port.isError"
        :errorMessage="mole.sourceView.sftp.errors.port.errorRes"
        @changed="mole.setSftpPort"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600">(必填)</span>User
      </p>
      <TextInput
        :config="userConfig"
        :defVal="mole.sourceView.sftp.user"
        :isError="mole.sourceView.sftp.errors.user.isError"
        :errorMessage="mole.sourceView.sftp.errors.user.errorRes"
        @changed="mole.setSftpUser"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600">(必填)</span>Password
      </p>
      <TextInput
        :config="passwordConfig"
        :defVal="mole.sourceView.sftp.password"
        :isError="mole.sourceView.sftp.errors.password.isError"
        :errorMessage="mole.sourceView.sftp.errors.password.errorRes"
        @changed="mole.setSftpPassword"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600">(必填)</span>Format
      </p>
      <TextInput
        :config="formatConfig"
        :defVal="mole.sourceView.sftp.format"
        :isError="mole.sourceView.sftp.errors.format.isError"
        :errorMessage="mole.sourceView.sftp.errors.format.errorRes"
        @changed="mole.setSftpFormat"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Infer Schema</p>
      <Switcher
        :config="inferSchemaConfig"
        :defVal="mole.sourceView.sftp.inferSchema"
        @changed="mole.setSftpInferSchema"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Header</p>
      <Switcher
        :config="headerConfig"
        :defVal="mole.sourceView.sftp.header"
        @changed="mole.setSftpHeader"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Sep</p>
      <TextInput
        :config="sepConfig"
        :defVal="mole.sourceView.sftp.sep"
        :isError="mole.sourceView.sftp.errors.sep.isError"
        :errorMessage="mole.sourceView.sftp.errors.sep.errorRes"
        @changed="mole.setSftpSep"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Source Path</p>
      <TextInput
        :config="sourcePathConfig"
        :defVal="mole.sourceView.sftp.sep"
        :isError="mole.sourceView.sftp.errors.sep.isError"
        :errorMessage="mole.sourceView.sftp.errors.sep.errorRes"
        @changed="mole.setSftpSourcePath"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Local Temp Path</p>
      <TextInput
        :config="localTempPathConfig"
        :defVal="mole.sourceView.sftp.localTempPath"
        :isError="mole.sourceView.sftp.errors.localTempPath.isError"
        :errorMessage="mole.sourceView.sftp.errors.localTempPath.errorRes"
        @changed="mole.setSftpLocalTempPath"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">HDFS Temp Path</p>
      <TextInput
        :config="hdfsTempPathConfig"
        :defVal="mole.sourceView.sftp.hdfsTempPath"
        :isError="mole.sourceView.sftp.errors.hdfsTempPath.isError"
        :errorMessage="mole.sourceView.sftp.errors.hdfsTempPath.errorRes"
        @changed="mole.setSftpHdfsTempPath"
      />
    </div>
  </div>
  
  </template>
  
<script setup lang="ts">
import { reactive, ref } from 'vue'
import { TextInput, Switcher } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

const hostConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const portConfig = reactive({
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

const formatConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const inferSchemaConfig = reactive({
  errorText: ""
})

const headerConfig = reactive({
  errorText: ""
})

const sepConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const sourcePathConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const localTempPathConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const hdfsTempPathConfig = reactive({
  errorText: "",
  placeholder: "",
  isRequired: false
})

const hostDisabled = ref<boolean>(false)
const portDisabled = ref<boolean>(false)
const userDisabled = ref<boolean>(false)
const passwordDisabled = ref<boolean>(false)
const formatDisabled = ref<boolean>(false)
const inferSchemaDisabled = ref<boolean>(false)
const headerDisabled = ref<boolean>(false)
const sepDisabled = ref<boolean>(false)
const sourcePathDisabled = ref<boolean>(false)
const localTempPathDisabled = ref<boolean>(false)
const hdfsTempPathDisabled = ref<boolean>(false)

</script>
