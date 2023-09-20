<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">SFTP Sink 設定</p>
    <p class="text-sm font-normal text-product-500">將資料寫入 SFTP 站台</p>
  </div>

  <div class="flex flex-col h-[26rem] overflow-auto">
    <div class="flex mb-4">
      <div class="w-1/2">
        <div class="flex flex-col items-start mb-6">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>Host
          </p>
          <TextInput
            class="w-full"
            :placeholder="hostPlaceholder"
            :isEnabled="isHostEnabled"
            :defVal="host"
            :isError="errors.host?.isError"
            :errorMessage="errors.host?.errorRes"
            @changed="mainStore.setSinkSftpHost"
          />
        </div>

        <div class="flex flex-col items-start mb-6">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>Operation
          </p>
          <Dropdown
            :list="mainStore.sinkOperatorList"
            :selectedIndex="operatorListActiveIndex"
            :isDisabled="true"
            @changed="mainStore.setSinkSftpOperation"
          />
        </div>

        <div class="flex flex-col items-start">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>Format
          </p>
          <Dropdown
            :list="mainStore.sinkSftpFormatList"
            :selectedIndex="formatListActiveIndex"
            @changed="mainStore.setSinkSftpFormat"
          />
        </div>
      </div>

      <div class="w-1/2">
        <div class="flex flex-col items-start mb-4">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>Port Number
          </p>
          <TextInput
            class="w-full"
            :placeholder="portNumberPlaceholder"
            :isEnabled="isPortNumberEnabled"
            :defVal="portNumber"
            :isError="errors.portNumber?.isError"
            :errorMessage="errors.portNumber?.errorRes"
            @changed="mainStore.setSinkSftpPortNumber"
          />
        </div>

        <div class="flex flex-col items-start mb-4">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>Path
          </p>
          <TextInput
            class="w-full"
            :placeholder="pathPlaceholder"
            :isEnabled="isPathEnabled"
            :defVal="path"
            :isError="errors.path?.isError"
            :errorMessage="errors.path?.errorRes"
            @changed="mainStore.setSinkSftpPath"
          />
        </div>

        <div class="flex flex-col items-start mb-4">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>Username
          </p>
          <div class="w-full">
            <TextInput
              class="w-full mb-2"
              :placeholder="userPlaceholder"
              :isEnabled="isUserEnabled"
              :defVal="username"
              :isError="errors.username?.isError"
              :errorMessage="errors.username?.errorRes"
              @changed="mainStore.setSinkSftpUsername"
            />
            <p class="text-xs text-product-500">可使用 “$變數名” 讓 Mole 執行時帶入值</p>
          </div>
        </div>

        <div class="flex flex-col items-start mb-4">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>Password
          </p>
          <div class="w-full">
            <TextInput
              class="w-full mb-2"
              :placeholder="passwordPlaceholder"
              :isEnabled="isPasswordEnabled"
              :defVal="password"
              :isError="errors.password?.isError"
              :errorMessage="errors.password?.errorRes"
              @changed="mainStore.setSinkSftpPassword"
            />
            <p class="text-xs text-product-500">可使用 “$變數名” 讓 Mole 執行時帶入值</p>
          </div>
        </div>
      </div>
    </div>

    <div class="flex">
      <div class="w-1/2">
        <div class="flex flex-col items-start mb-4">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">Sep</p>
          <TextInput
            class="w-full"
            :placeholder="sepPlaceholder"
            :isEnabled="isSepEnabled"
            :defVal="sep"
            :isError="errors.sep?.isError"
            :errorMessage="errors.sep?.errorRes"
            @changed="mainStore.setSinkSftpSep"
          />
        </div>

        <div class="flex flex-col items-start mb-4">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">Local Temp Path</p>
          <TextInput
            class="w-full"
            :placeholder="localTempPathPlaceholder"
            :isEnabled="isLocalTempPathEnabled"
            :defVal="localTempPath"
            :isError="errors.localTempPath?.isError"
            :errorMessage="errors.localTempPath?.errorRes"
            @changed="mainStore.setSinkSftpLocalTempPath"
          />
        </div>

        <div class="flex flex-col items-start mb-4">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">HDFS Temp Path</p>
          <TextInput
            class="w-full"
            :placeholder="hdfsTempPathPlaceholder"
            :isEnabled="isHdfsTempPathEnabled"
            :defVal="hdfsTempPath"
            :isError="errors.hdfsTempPath?.isError"
            :errorMessage="errors.hdfsTempPath?.errorRes"
            @changed="mainStore.setSinkSftpHdfsTempPath"
          />
        </div>
      </div>

      <div class="w-1/2">
        <div class="flex flex-col items-start">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Header</p>
          <Switcher
            :defVal="header"
            :isEnabled="isHeaderEnabled"
            @changed="mainStore.setSinkSftpHeader"
          />
        </div>
      </div>
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Dropdown, Switcher } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { SinkSftp } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<SinkSftp>,
    required: true
  }
})

const {
  host,
  sep,
  localTempPath,
  hdfsTempPath,
  portNumber,
  path,
  username,
  password,
  header,
  errors,
  operatorListActiveIndex,
  formatListActiveIndex
} = toRefs(props.data)

const hostPlaceholder = ref<string>("")
const sepPlaceholder = ref<string>("")
const localTempPathPlaceholder = ref<string>("")
const hdfsTempPathPlaceholder = ref<string>("")
const portNumberPlaceholder = ref<string>("")
const pathPlaceholder = ref<string>("")
const userPlaceholder = ref<string>("")
const passwordPlaceholder = ref<string>("")

const isHostEnabled = ref<boolean>(true)
const isSepEnabled = ref<boolean>(true)
const isLocalTempPathEnabled = ref<boolean>(true)
const isHdfsTempPathEnabled = ref<boolean>(true)
const isPortNumberEnabled = ref<boolean>(true)
const isPathEnabled = ref<boolean>(true)
const isUserEnabled = ref<boolean>(true)
const isPasswordEnabled = ref<boolean>(true)
const isHeaderEnabled = ref<boolean>(true)

</script>
