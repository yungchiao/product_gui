<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Field Converter 設定</p>
    <p class="text-sm font-normal text-product-500">用來重新命名 column(s) 的名稱</p>
  </div>

  <div class="flex flex-col items-start mb-9">
    <p class="text-sm font-medium text-product-700 w-full mb-1">
      <span class="text-red-600 mr-1 mb-1 inline-block">(必填)</span>From
      <p>指定需要被更改的 column 名稱。可以輸入多個 cloumn，需透過 “,” 做分隔</p>
    </p>
    <TextInput
      :placeholder="fromPlaceholder"
      :isEnabled="isFromEnabled"
      :defVal="from"
      :isError="errors.from?.isError"
      :errorMessage="errors.from?.errorRes"
      @changed="setFieldConverterFrom"
    />
  </div>

  <div class="flex flex-col items-start">
    <p class="text-sm font-medium text-product-700 w-full mb-1">
      <span class="text-red-600 mr-1 mb-1 inline-block">(必填)</span>To
      <p>指定修改後的 column 名稱。可以輸入多個 cloumn，需透過 “,” 做分隔</p>
    </p>
    <TextInput
      :placeholder="toPlaceholder"
      :isEnabled="isToEnabled"
      :defVal="to"
      :isError="errors.to?.isError"
      :errorMessage="errors.to?.errorRes"
      @changed="setFieldConverterTo"
    />
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformFieldConverter } from '../../store/mole'

const mainStore = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<TransformFieldConverter>,
    required: true
  }
})

const { from, to, errors } = toRefs(props.data)

const setFieldConverterFrom = (val: string) => {
  mainStore.setFieldConverterFrom(val)
  mainStore.setFieldConverterTo(to.value)
}

const setFieldConverterTo = (val: string) => {
  mainStore.setFieldConverterTo(val)
  mainStore.setFieldConverterFrom(from.value)
}

const fromPlaceholder = ref<string>("old_colname1,old_colname2,….")
const toPlaceholder = ref<string>("new_colname1,new_colname2,…")

const isFromEnabled = ref<boolean>(true)
const isToEnabled = ref<boolean>(true)

</script>
