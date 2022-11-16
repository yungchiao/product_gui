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
        <span class="text-red-600 mr-1">(必填)</span>Username
      </p>
      <div class="w-2/3">
        <TextInput
          class="w-1/2 mb-2"
          :placeholder="usernamePlaceholder"
          :isEnabled="isUsernameEnabled"
          :defVal="mole.sourceView.sftp.username"
          :isError="mole.sourceView.sftp.errors.username?.isError"
          :errorMessage="mole.sourceView.sftp.errors.username?.errorRes"
          @changed="mole.setSftpUsername"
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
          :defVal="mole.sourceView.sftp.password"
          :isError="mole.sourceView.sftp.errors.password?.isError"
          :errorMessage="mole.sourceView.sftp.errors.password?.errorRes"
          @changed="mole.setSftpPassword"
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
        :list="mole.sinkSftpFormatList"
        :selectedIndex="mole.sourceView.sftp.formatListActiveIndex"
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
      <p class="text-sm font-medium text-product-700 w-1/3">
        <span class="text-red-600 mr-1">(必填)</span>Source Path
      </p>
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
import { TextInput, Switcher, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'

const mole = useMoleStore()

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
