<template>
<div class="excuteWrapper">
  <div class="pageTitle">Upload your project files</div>
  <div class="excuteContents">
    <div class="excuteUpload">
      <Upload postAction="/v1/tumblebug/code_snippet_upload"  />
    </div>
    <div class="excuteDes">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus alias voluptatem voluptas iusto quod temporibus eveniet fugiat, non tenetur delectus nostrum iure ipsum modi corporis? Quo, quod explicabo. Ea, sapiente hic ad delectus atque odio recusandae vel ratione tempore accusamus labore iusto. Perspiciatis culpa, rem assumenda consectetur iste adipisci ea molestiae pariatur? Iure earum, ullam laboriosam porro cumque recusandae maxime numquam asperiores provident consequuntur, accusamus ratione nobis mollitia perferendis voluptate eos. Consequuntur similique, sed cumque a laborum facilis minus. Doloremque ut eos ullam repellat itaque praesentium nesciunt molestias voluptas unde nihil? Vero, repudiandae a? Laudantium nihil id exercitationem eaque et?
    </div>
  </div>
</div>

</template>

<script lang="ts" setup>
import { Upload } from '../../../../../common/frontend/src/components'

const onPostFile = (event:Event) => {
  console.log(event)
}

</script>

<style scoped>
.excuteWrapper {
  /* min-width: 1540px; */
  width: 100%;
  @apply py-12 px-14;
}

.excuteContents {
  @apply flex;
}

.pageTitle {
  @apply text-2xl font-medium mb-8;
}

.excuteUpload {
  @apply mr-40;
}

.excuteDes {
  @apply w-96;
}

</style>
