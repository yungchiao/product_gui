<template>
<div class="exportWrapper">
  <div class="pageTitle mb-10">所有設定值</div>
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
      <div class="resultContent w-80 mr-8 h-1/2 overflow-auto">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptates adipisci eaque itaque accusantium. Doloremque aspernatur voluptates voluptas, cumque, odio, quibusdam dolore molestias ut minima in asperiores provident. Harum aut, eum ipsum magnam quae deserunt voluptate esse eaque libero ut, eius consequuntur cum temporibus deleniti repudiandae veritatis minima incidunt hic, reprehenderit ad facere nihil mollitia. Excepturi perferendis commodi laudantium ullam! Quisquam saepe fugit eum neque, temporibus harum cumque dolorum quam rem enim a voluptates nobis minus provident sequi atque excepturi, tempore alias iste earum est? Temporibus molestiae eveniet labore quod quidem inventore commodi? Omnis sunt id voluptates ad. Distinctio, ducimus ad.</div>
    </div>
    <div class="resultBlock">
      <div class="resultTitle">Label Table</div>
      <div class="resultContent w-80 mr-8 h-1/2 overflow-auto">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fuga accusantium soluta vero excepturi dolorem provident, quam id molestias impedit rerum? Enim voluptate saepe iure sed expedita unde, nam maxime quia, nisi eum corrupti placeat debitis aut. Blanditiis nostrum ipsa reiciendis. Sequi dolore reiciendis veritatis cum velit. At amet architecto earum corporis illo animi voluptatem. Quae repellat est expedita, fugiat iste saepe, ad eaque obcaecati nostrum aperiam non nesciunt provident officia magnam iure placeat voluptates accusantium harum optio veniam error pariatur odit? Doloribus, animi eveniet. Voluptates alias vitae nihil sunt, et voluptatem quo fuga quaerat eaque quas voluptas repellat, iure facere.</div>
    </div>
    <div class="resultBlock">
      <div class="resultTitle">Key Table</div>
      <div class="resultContent w-80 mr-8 h-1/2 overflow-auto">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Asperiores et dolorem voluptatum, similique officia distinctio nostrum? Omnis necessitatibus culpa ducimus dicta quibusdam vel eius perferendis, quia sed est tempore consequatur facilis voluptatum excepturi minima quo obcaecati repellendus molestiae? Ratione minima placeat corrupti doloribus pariatur. Perferendis, incidunt id? Voluptate, quis quibusdam ipsam illum, veniam culpa nobis cupiditate porro, similique animi minima. Consequuntur veritatis cumque dolorem culpa veniam quasi sint. Laborum vel obcaecati minima, aspernatur explicabo maiores voluptates numquam sequi iure voluptas assumenda deserunt! Voluptatum vero sequi harum natus voluptates. Cumque, tenetur! Dolor iste alias tempora vero fuga. Adipisci inventore rerum odio!</div>
    </div>
  </div>
  <div class="generateBtnGroup">
    <svg
      class="spinner"
      :class="{ 'isGenerate': isGenerate }"
      width="40px"
      height="40px"
      viewBox="0 0 66 66"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        class="path"
        fill="none"
        stroke-width="6"
        stroke-linecap="round"
        cx="33" cy="33" r="30"></circle>
    </svg>
    <button class="gererateBtn" @click="genertate">Generate Code</button>
  </div>
</div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useSourceStore, useTabsStore } from '../../store'

const source = useSourceStore()
const tabs = useTabsStore()
const isGenerate = ref<boolean>(false)

const genertate = () => {
  isGenerate.value = true
  source.getCode()

  setTimeout(() => {
    isGenerate.value = false
    tabs.changeCurTabIdx(6)
  }, 1500)
}

</script>

<style scoped>
.exportWrapper {
  min-width: 1540px;
  width: 100%;
  @apply py-12 px-14 flex flex-col;
}

.pageTitle, .resultTitle {
  @apply text-2xl font-medium;
}

.resultBlocks {
  @apply flex justify-between;
}

.generateBtnGroup {
  @apply
    flex justify-center items-center
    self-end;
}

.gererateBtn {
  @apply
    px-20 py-3 bg-white text-black
    border-2 border-black inline-block
    hover:bg-black hover:text-white
    duration-150;
}

.spinner {
  animation: rotator 1.4s linear infinite;
  @apply mr-4 opacity-0 invisible duration-300;
}

.spinner.isGenerate {
  @apply opacity-100 visible;
}

@keyframes rotator {
	0% {
		transform: rotate(0deg);
	}
	100% {
		transform: rotate(270deg);
	}
}

.path {
  @apply stroke-primary origin-center	;
  stroke-dasharray: 187;
  stroke-dashoffset: 0;
  animation: dash 1.4s ease-in-out infinite;
}

@keyframes dash {
  0% {
    stroke-dashoffset: 187;
  }
  50% {
    stroke-dashoffset: 46.75;
    transform: rotate(135deg);
  }
  100% {
    stroke-dashoffset: 187;
    transform: rotate(380deg);
  }
}

</style>