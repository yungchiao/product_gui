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
        :defVal="mainStore.sourceView.sftp.host"
        :isError="mainStore.sourceView.sftp.errors.host?.isError"
        :errorMessage="mainStore.sourceView.sftp.errors.host?.errorRes"
        @changed="mainStore.setSftpHost"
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
        :defVal="mainStore.sourceView.sftp.port"
        :isError="mainStore.sourceView.sftp.errors.port?.isError"
        :errorMessage="mainStore.sourceView.sftp.errors.port?.errorRes"
        @changed="mainStore.setSftpPort"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Username
      </p>
      <div class="w-2/3">
        <TextInput
          class="w-1/2 mb-2"
          :placeholder="usernamePlaceholder"
          :isEnabled="isUsernameEnabled"
          :defVal="mainStore.sourceView.sftp.username"
          :isError="mainStore.sourceView.sftp.errors.username?.isError"
          :errorMessage="mainStore.sourceView.sftp.errors.username?.errorRes"
          @changed="mainStore.setSftpUsername"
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
          :defVal="mainStore.sourceView.sftp.password"
          :isError="mainStore.sourceView.sftp.errors.password?.isError"
          :errorMessage="mainStore.sourceView.sftp.errors.password?.errorRes"
          @changed="mainStore.setSftpPassword"
        />
        <p class="text-xs text-product-500">可使用 “$變數名” 讓 Mole 執行時帶入值</p>
      </div>
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Format
      </p>
      <Dropdown
        :list="mainStore.sinkSftpFormatList"
        :selectedIndex="mainStore.sourceView.sftp.formatListActiveIndex"
        @changed="mainStore.setSftpFormat"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Infer Schema</p>
      <Switcher
        :defVal="mainStore.sourceView.sftp.inferSchema"
        :isEnabled="isInferSchemaEnabled"
        @changed="mainStore.setSftpInferSchema"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Header</p>
      <Switcher
        :defVal="mainStore.sourceView.sftp.header"
        :isEnabled="isHeaderEnabled"
        @changed="mainStore.setSftpHeader"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Sep</p>
      <TextInput
        :placeholder="sepPlaceholder"
        :isEnabled="isSepEnabled"
        :defVal="mainStore.sourceView.sftp.sep"
        :isError="mainStore.sourceView.sftp.errors.sep?.isError"
        :errorMessage="mainStore.sourceView.sftp.errors.sep?.errorRes"
        @changed="mainStore.setSftpSep"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Source Path
      </p>
      <TextInput
        :placeholder="sourcePathPlaceholder"
        :isEnabled="isSourcePathEnabled"
        :defVal="mainStore.sourceView.sftp.sourcePath"
        :isError="mainStore.sourceView.sftp.errors.sourcePath?.isError"
        :errorMessage="mainStore.sourceView.sftp.errors.sourcePath?.errorRes"
        @changed="mainStore.setSftpSourcePath"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">Local Temp Path</p>
      <TextInput
        :placeholder="localTempPathPlaceholder"
        :isEnabled="isLocalTempPathEnabled"
        :defVal="mainStore.sourceView.sftp.localTempPath"
        :isError="mainStore.sourceView.sftp.errors.localTempPath?.isError"
        :errorMessage="mainStore.sourceView.sftp.errors.localTempPath?.errorRes"
        @changed="mainStore.setSftpLocalTempPath"
      />
    </div>
    <div class="h-0.5 w-full my-5 bg-grey-200"></div>
  
    <div class="flex items-center">
      <p class="text-sm font-medium text-product-700 w-1/3">HDFS Temp Path</p>
      <TextInput
        :placeholder="hdfsTempPathPlaceholder"
        :isEnabled="isHdfsTempPathEnabled"
        :defVal="mainStore.sourceView.sftp.hdfsTempPath"
        :isError="mainStore.sourceView.sftp.errors.hdfsTempPath?.isError"
        :errorMessage="mainStore.sourceView.sftp.errors.hdfsTempPath?.errorRes"
        @changed="mainStore.setSftpHdfsTempPath"
      />
    </div>
  </div>
</div>
</template>
  
<script setup lang="ts">
import { ref } from 'vue'
import { TextInput, Switcher, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mainStore = useMoleStore()

const hostPlaceholder = ref<string>("10.10.10.10")
const portPlaceholder = ref<string>("22")
const usernamePlaceholder = ref<string>("")
const passwordPlaceholder = ref<string>("pass、${PASS}")
const sepPlaceholder = ref<string>('","(default)/"|"/"\t"')
const sourcePathPlaceholder = ref<string>('file："/sftp/test.csv"、folder："/sftp/"')
const localTempPathPlaceholder = ref<string>('"/tmp/sftp_tmp"')
const hdfsTempPathPlaceholder = ref<string>('"/tmp/sftp_tmp"')

const isHostEnabled = ref<boolean>(true)
const isPortEnabled = ref<boolean>(true)
const isUsernameEnabled = ref<boolean>(true)
const isPasswordEnabled = ref<boolean>(true)
const isInferSchemaEnabled = ref<boolean>(true)
const isHeaderEnabled = ref<boolean>(true)
const isSepEnabled = ref<boolean>(true)
const isSourcePathEnabled = ref<boolean>(true)
const isLocalTempPathEnabled = ref<boolean>(true)
const isHdfsTempPathEnabled = ref<boolean>(true)

</script>
