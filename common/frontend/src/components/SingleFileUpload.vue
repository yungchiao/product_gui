<template>
    <FileUpload :name="name" :post-action="postAction" :extensions="extensions" :drop-directory="false" :drop="true"
        :accept="acceptFileFormat" :multiple="false" :size="1024 * 1024 * 10" v-model="files"
        @input-filter="onInputFilter" @input-file="onInputFile" :custom-action="onTriggerUpload" ref="uploaderInstance">
        <i :class="classes"></i>
        {{ formLabel }}
    </FileUpload>
</template>

<script lang="ts" setup>

import { ref } from '@vue/reactivity';
import FileUpload from 'vue-upload-component'

interface UploadProps {
    name?: string;
    formLabel: string;
    postAction?: string;
    acceptFileFormat?: string;
    extensions?: string;
    classes?: Array<string> | undefined;
    onInputFile: ((...args: any[]) => any);
    onInputFilter: ((...args: any[]) => any);
    onTriggerUpload?: (files:any, instance:any) => any 
}

const props = withDefaults(defineProps<UploadProps>(), {
    name: "userFile",
    formLabel: "選擇檔案",
    acceptFileFormat: "plain/text",
    extensions: "python",
});

const uploaderInstance = ref(null);

const files = ref([]);


</script>