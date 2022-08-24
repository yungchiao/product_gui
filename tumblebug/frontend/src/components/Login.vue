<template>
<div class="text-product-700 font-xl">Automatically sign you in ...</div>
</template>

<script lang="ts" setup>

import { onMounted } from 'vue';
import { viewStacks } from '../router';
import { useAuthStore, useTumblebugStore } from '../store';

const auth = useAuthStore()
const tumblebug = useTumblebugStore();

onMounted( async () => {

    try{
        await auth.login();
        // go to the first view.
        setTimeout(()=>{
            tumblebug.changeMainViewBy(viewStacks[0].displayName);
        }, 1000)

    }catch( e:Error){
        // TODO: display errors
        throw e;
    }


})



</script>