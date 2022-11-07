<template>
<div>
  <div class="mb-5">
    <p class="text-lg font-medium text-product-700">Complex Convert 設定</p>
    <p class="text-sm font-normal text-product-500">整合原資料表中的 column 變成 Hive 的 complex 型態</p>
  </div>

  <div class="flex flex-col">
    <div class="flex">
      <div class="flex flex-col w-1/2">
        <div class="flex flex-col items-start">
          <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
            <span class="text-red-600 mr-1">(必填)</span>Field Name
          </p>
          <TextInput
            class="w-full"
            :placeholder="fieldNamePlaceholder"
            :isEnabled="isFieldNameEnabled"
            :defVal="field_name"
            :isError="errors.field_name?.isError"
            :errorMessage="errors.field_name?.errorRes"
            @changed="mole.setComplexConvertFieldName"
          />
        </div>

        <div class="flex flex-col items-start my-6">
          <p class="text-sm font-medium text-product-700 w-1/3 mb-1">Drop Source</p>
          <Switcher
            :defVal="drop_source"
            :isEnabled="isDropSourceEnabled"
            @changed="mole.setComplexConvertDropSource"
          />
        </div>
      </div>

      <div class="flex flex-col items-start w-1/2">
        <p class="text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Field Type
        </p>
        <Dropdown
          :list="mole.fieldList"
          :selectedIndex="fieldListActiveIndex"
          @changed="mole.setComplexConvertFieldType"
        />
      </div>
    </div>

    <div class="flex w-full">
      <div class="flex flex-col items-start mb-4 w-1/2">
        <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>Source Column Name
        </p>
        <TextInput
          class="w-full"
          :placeholder="sourceColNamePlaceholder"
          :isEnabled="isSourceColNameEnabled"
          :defVal="source_cols[0].source_col"
          :isError="errors.source_cols.source_col?.isError"
          :errorMessage="errors.source_cols.source_col?.errorRes"
          @changed="mole.setComplexConvertSourceColumnName"
        />
      </div>

      <div class="flex flex-col items-start mb-4 w-1/2">
        <p class="whitespace-nowrap text-sm font-medium text-product-700 w-1/3 mb-1">
          <span class="text-red-600 mr-1">(必填)</span>New Column Name
        </p>
        <TextInput
          class="w-full"
          :placeholder="sourceNewColNamePlaceholder"
          :isEnabled="isSourceNewColNameEnabled"
          :defVal="source_cols[0].new_col"
          :isError="errors.source_cols.new_col?.isError"
          :errorMessage="errors.source_cols.new_col?.errorRes"
          @changed="mole.setComplexConvertSourceNewColumnName"
        />
      </div>
    </div>
  </div>

</div>
</template>

<script setup lang="ts">
import { ref, toRefs, PropType } from 'vue'
import { TextInput, Switcher, Dropdown } from '../../../../../common/frontend/src/components'
import { useMoleStore } from '../../store'
import type { TransformComplexConvert } from '../../store/mole'

const mole = useMoleStore()

const props = defineProps({
  data: {
    type: Object as PropType<TransformComplexConvert>,
    required: true
  }
})

const {
  field_name,
  source_cols,
  drop_source,
  fieldListActiveIndex,
  errors
} = toRefs(props.data)

const fieldNamePlaceholder = ref<string>("")
const sourceColNamePlaceholder = ref<string>("")
const sourceNewColNamePlaceholder = ref<string>("")

const isFieldNameEnabled = ref<boolean>(true)
const isSourceColNameEnabled = ref<boolean>(true)
const isSourceNewColNameEnabled = ref<boolean>(true)
const isDropSourceEnabled = ref<boolean>(true)

</script>
