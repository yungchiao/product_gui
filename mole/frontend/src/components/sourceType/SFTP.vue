<template>
<div>
  <div>
    <p class="text-lg font-medium text-product-900">SFTP 連線資訊</p>
    <p class="text-sm font-normal text-product-500">透過 SFTP 機制從 File server 存取檔案並將其轉換成 DataFrame，支援以下檔案格式：</p>
  </div>
  <div class="h-0.5 w-full my-5 bg-grey-200"></div>

  <div class="h-[26rem] overflow-auto">
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Host
      </p>
      <TextInput
        :placeholder="hostPlaceholder"
        :isEnabled="isHostEnabled"
        :defVal="mole.sourceView.sftp.host"
        :isError="mole.sourceView.sftp.errors.host?.isError"
        :errorMessage="mole.sourceView.sftp.errors.host?.errorRes"
        @changed="mole.setSftpHost"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Port
      </p>
      <TextInput
        :placeholder="portPlaceholder"
        :isEnabled="isPortEnabled"
        :defVal="mole.sourceView.sftp.port"
        :isError="mole.sourceView.sftp.errors.port?.isError"
        :errorMessage="mole.sourceView.sftp.errors.port?.errorRes"
        @changed="mole.setSftpPort"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>User
      </p>
      <TextInput
        :placeholder="userPlaceholder"
        :isEnabled="isUserEnabled"
        :defVal="mole.sourceView.sftp.user"
        :isError="mole.sourceView.sftp.errors.user?.isError"
        :errorMessage="mole.sourceView.sftp.errors.user?.errorRes"
        @changed="mole.setSftpUser"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Password
      </p>
      <TextInput
        :placeholder="passwordPlaceholder"
        :isEnabled="isPasswordEnabled"
        :defVal="mole.sourceView.sftp.password"
        :isError="mole.sourceView.sftp.errors.password?.isError"
        :errorMessage="mole.sourceView.sftp.errors.password?.errorRes"
        @changed="mole.setSftpPassword"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Format
      </p>
      <TextInput
        :placeholder="formatPlaceholder"
        :isEnabled="isFormatEnabled"
        :defVal="mole.sourceView.sftp.format"
        :isError="mole.sourceView.sftp.errors.format?.isError"
        :errorMessage="mole.sourceView.sftp.errors.format?.errorRes"
        @changed="mole.setSftpFormat"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Infer Schema</p>
      <Switcher
        :defVal="mole.sourceView.sftp.inferSchema"
        :isEnabled="isInferSchemaEnabled"
        @changed="mole.setSftpInferSchema"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Header</p>
      <Switcher
        :defVal="mole.sourceView.sftp.header"
        :isEnabled="isHeaderEnabled"
        @changed="mole.setSftpHeader"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Sep</p>
      <TextInput
        :placeholder="sepPlaceholder"
        :isEnabled="isSepEnabled"
        :defVal="mole.sourceView.sftp.sep"
        :isError="mole.sourceView.sftp.errors.sep?.isError"
        :errorMessage="mole.sourceView.sftp.errors.sep?.errorRes"
        @changed="mole.setSftpSep"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Source Path</p>
      <TextInput
        :placeholder="sourcePathPlaceholder"
        :isEnabled="isSourcePathEnabled"
        :defVal="mole.sourceView.sftp.sourcePath"
        :isError="mole.sourceView.sftp.errors.sourcePath?.isError"
        :errorMessage="mole.sourceView.sftp.errors.sourcePath?.errorRes"
        @changed="mole.setSftpSourcePath"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Local Temp Path</p>
      <TextInput
        :placeholder="localTempPathPlaceholder"
        :isEnabled="isLocalTempPathEnabled"
        :defVal="mole.sourceView.sftp.localTempPath"
        :isError="mole.sourceView.sftp.errors.localTempPath?.isError"
        :errorMessage="mole.sourceView.sftp.errors.localTempPath?.errorRes"
        @changed="mole.setSftpLocalTempPath"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">HDFS Temp Path</p>
      <TextInput
        :placeholder="hdfsTempPathPlaceholder"
        :isEnabled="isHdfsTempPathEnabled"
        :defVal="mole.sourceView.sftp.hdfsTempPath"
        :isError="mole.sourceView.sftp.errors.hdfsTempPath?.isError"
        :errorMessage="mole.sourceView.sftp.errors.hdfsTempPath?.errorRes"
        @changed="mole.setSftpHdfsTempPath"
      />
    </div>
  </div>
</div>
</template>
  
<script setup lang="ts">
import { ref } from 'vue'
import { TextInput, Switcher } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

const hostPlaceholder = ref<string>("")
const portPlaceholder = ref<string>("")
const userPlaceholder = ref<string>("")
const passwordPlaceholder = ref<string>("")
const formatPlaceholder = ref<string>("")
const sepPlaceholder = ref<string>("")
const sourcePathPlaceholder = ref<string>("")
const localTempPathPlaceholder = ref<string>("")
const hdfsTempPathPlaceholder = ref<string>("")

const isHostEnabled = ref<boolean>(true)
const isPortEnabled = ref<boolean>(true)
const isUserEnabled = ref<boolean>(true)
const isPasswordEnabled = ref<boolean>(true)
const isFormatEnabled = ref<boolean>(true)
const isInferSchemaEnabled = ref<boolean>(true)
const isHeaderEnabled = ref<boolean>(true)
const isSepEnabled = ref<boolean>(true)
const isSourcePathEnabled = ref<boolean>(true)
const isLocalTempPathEnabled = ref<boolean>(true)
const isHdfsTempPathEnabled = ref<boolean>(true)

</script>
