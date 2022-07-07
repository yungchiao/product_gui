<template>
<div class="exportWrapper">
  <div class="pageTitle mb-24">Summary</div>
  <div class="resultBlocks">
    <div class="resultBlock">
      <div class="resultTitle">Spark Configs</div>
      <div class="resultContent mr-8">
        <p>spark.excutor.memory = 1g</p>
        <p>spark.excutor.cores = 1</p>
        <p>spark.excutor.instances = 1</p>
        <p>spark.driver.memory = 1g</p>
        <p>spark.driver.cores = 1</p>
        <p>spark.driver.maxResultSize = 1g</p>
      </div>
    </div>
    <div class="resultBlock">
      <div class="resultTitle">Feature Table</div>
      <div class="resultContent w-80 mr-8">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptates adipisci eaque itaque accusantium. Doloremque aspernatur voluptates voluptas, cumque, odio, quibusdam dolore molestias ut minima in asperiores provident. Harum aut, eum ipsum magnam quae deserunt voluptate esse eaque libero ut, eius consequuntur cum temporibus deleniti repudiandae veritatis minima incidunt hic, reprehenderit ad facere nihil mollitia. Excepturi perferendis commodi laudantium ullam! Quisquam saepe fugit eum neque, temporibus harum cumque dolorum quam rem enim a voluptates nobis minus provident sequi atque excepturi, tempore alias iste earum est? Temporibus molestiae eveniet labore quod quidem inventore commodi? Omnis sunt id voluptates ad. Distinctio, ducimus ad.</div>
    </div>
    <div class="resultBlock">
      <div class="resultTitle">Label Table</div>
      <div class="resultContent w-80 mr-8">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fuga accusantium soluta vero excepturi dolorem provident, quam id molestias impedit rerum? Enim voluptate saepe iure sed expedita unde, nam maxime quia, nisi eum corrupti placeat debitis aut. Blanditiis nostrum ipsa reiciendis. Sequi dolore reiciendis veritatis cum velit. At amet architecto earum corporis illo animi voluptatem. Quae repellat est expedita, fugiat iste saepe, ad eaque obcaecati nostrum aperiam non nesciunt provident officia magnam iure placeat voluptates accusantium harum optio veniam error pariatur odit? Doloribus, animi eveniet. Voluptates alias vitae nihil sunt, et voluptatem quo fuga quaerat eaque quas voluptas repellat, iure facere.</div>
    </div>
    <div class="resultBlock">
      <div class="resultTitle">Key Table</div>
      <div class="resultContent w-80">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Asperiores et dolorem voluptatum, similique officia distinctio nostrum? Omnis necessitatibus culpa ducimus dicta quibusdam vel eius perferendis, quia sed est tempore consequatur facilis voluptatum excepturi minima quo obcaecati repellendus molestiae? Ratione minima placeat corrupti doloribus pariatur. Perferendis, incidunt id? Voluptate, quis quibusdam ipsam illum, veniam culpa nobis cupiditate porro, similique animi minima. Consequuntur veritatis cumque dolorem culpa veniam quasi sint. Laborum vel obcaecati minima, aspernatur explicabo maiores voluptates numquam sequi iure voluptas assumenda deserunt! Voluptatum vero sequi harum natus voluptates. Cumque, tenetur! Dolor iste alias tempora vero fuga. Adipisci inventore rerum odio!</div>
    </div>
  </div>
</div>
</template>

<script lang="ts" setup>

</script>

<style scoped>
.exportWrapper {
  min-width: 1540px;
  width: 100%;
  @apply py-12 px-14;
}

.pageTitle, .resultTitle {
  @apply text-2xl font-medium;
}

.resultBlocks {
  @apply flex
}

</style>