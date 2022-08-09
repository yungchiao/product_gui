<template>
<TransitionRoot :show="isOpen" as="template">
  <Dialog as="div" class="dailog">
    <TransitionChild
      as="template"
      enter="transitionChild-enter"
      enter-from="tns-opacity-0"
      enter-to="tns-opacity-100"
      leave="transitionChild-leave"
      leave-from="tns-opacity-100"
      leave-to="tns-opacity-0"
    >
      <div class="dailogBg" />
    </TransitionChild>

    <div class="dailogWrapper">
      <div class="dailogInner">
        <TransitionChild
          as="template"
          enter="transitionChild-enter"
          enter-from="tns-opacity-0"
          enter-to="tns-opacity-100"
          leave="transitionChild-leave"
          leave-from="tns-opacity-100"
          leave-to="tns-opacity-0"
        >
          <DialogPanel class="dailogPanel">
            <DialogTitle class="dailogTitle">{{ title }}</DialogTitle>
            <DialogDescription class="dailogDescription">
              {{ description }}
            </DialogDescription>

            <button class="dailogButton" @click="cancel">取消</button>
            <button class="dailogButton" @click="confirm">確定</button>
          </DialogPanel>
        </TransitionChild>
      </div>
    </div>
  </Dialog>
</TransitionRoot>

</template>

<script lang="ts" setup>
import { toRefs, PropType } from 'vue'
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  DialogDescription,
  TransitionRoot,
  TransitionChild
} from '@headlessui/vue'

interface AlertPopupInfo {
  title: string,
  description: string
}

const emits = defineEmits(["confirm", "cancel"])
const props = defineProps({
  config: {
    type: Object as PropType<AlertPopupInfo>,
    required: true
  },
  isOpen: {
    type: Boolean,
    default: false
  }
})

const { title, description } = toRefs(props.config)
const { isOpen } = toRefs(props)

const confirm = () => emits("confirm", "confirm")
const cancel = () => emits("cancel", "cancel")

</script>

<style scoped>
.dailog {
  @apply relative z-10;
}

.dailogWrapper {
  @apply fixed inset-0 overflow-y-auto;
}

.dailogInner {
  @apply
    flex min-h-full items-center
    justify-center text-center;
}

.transitionChild-enter {
  @apply duration-300 ease-out;
}

.tns-opacity-0 {
  @apply opacity-0;
}

.tns-opacity-100 {
  @apply opacity-100;
}

.transitionChild-leave {
  @apply duration-200 ease-in;
}

.dailogPanel {
  @apply
    w-80 max-w-md p-8 pb-4
    rounded-lg border bg-white;
}

.dailogBg {
  @apply fixed inset-0 bg-black bg-opacity-25;
}

.dailogTitle {
  @apply text-lg pb-4 font-medium;
}

.dailogDescription {
  @apply text-sm my-6;
}

.dailogButton {
  @apply hover:text-primary w-1/2 text-sm py-3 duration-300;
}

</style>