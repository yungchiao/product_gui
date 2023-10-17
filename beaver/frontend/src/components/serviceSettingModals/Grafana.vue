<template>
<div>
  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Type</p>
      <p class="text-left text-sm text-gray-500">
        數據源類型
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesGrafana.ob.datasources[0].type"
      :isError="servicesGrafana.errors.type.isError"
      :errorMessage="servicesGrafana.errors.type.errorRes"
      @changed="updateServicesGrafanaDatasourcesType"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Access</p>
      <p class="text-left text-sm text-gray-500">
        指用戶在訪問數據源時所使用的驗<br />
        證模式
      </p>
    </div>
    <TextInput
      class="w-1/2 text-left"
      :defVal="servicesGrafana.ob.datasources[0].access"
      :isError="servicesGrafana.errors.access.isError"
      :errorMessage="servicesGrafana.errors.access.errorRes"
      @changed="updateServicesGrafanaDatasourcesAccess"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>

  <div class="flex items-center">
    <div class="flex flex-col items-start w-2/5">
      <p class="mb-6 text-sm text-black font-medium">Editable</p>
      <p class="text-left text-sm text-gray-500">
        當 editable 設置為 true 時，該資<br />
        料來源的面板和查詢可以被其他使<br />
        用者編輯和修改。如果設置為<br /> 
        false，該資料來源的面板和查詢將<br />
        被鎖定，只能由擁有管理權限的使<br />
        用者編輯
      </p>
    </div>
    <Switcher
      class="w-1/2 text-left"
      :defVal="servicesGrafana.ob.datasources[0].editable"
      :isEnabled="true"
      @changed="updateServicesGrafanaDatasourcesEditable"
    />
  </div>

  <div class="bg-gray-200 h-[1px] w-full my-5"></div>
  <p class="text-left text-sm text-gray-500 font-normal">找不到您的要的設定嗎？可以用「進階設定」編輯更細節的設定</p>
</div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { TextInput, Switcher } from '../../../../../common/frontend/src/components'
import { useBeaverStore } from '../../store'

const mainStore = useBeaverStore()
const { servicesGrafana } = storeToRefs(mainStore)
const {
  updateServicesGrafanaDatasourcesType,
  updateServicesGrafanaDatasourcesAccess,
  updateServicesGrafanaDatasourcesEditable
} = mainStore

updateServicesGrafanaDatasourcesType(
  servicesGrafana.value.ob.datasources[0].type
)
updateServicesGrafanaDatasourcesAccess(
  servicesGrafana.value.ob.datasources[0].access
)

</script>
