<template>
    <div class="w-full px-0 pt-0">
        <div class="mx-auto w-full max-w-md rounded-2xl bg-white p-2">
            <Disclosure v-slot="{ open }">
                <DisclosureButton
                    class="flex w-full justify-between rounded-lg bg-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-product-200 focus:outline-none focus-visible:ring focus-visible:ring-product-500 focus-visible:ring-opacity-75">
                    <span>Beaver 的 App 資料夾代表什麼意思? </span>
                    <ChevronUpIcon :class="open ? 'rotate-180 transform' : ''" class="h-6 w-6 text-gray-700" />
                </DisclosureButton>
                <DisclosurePanel class="px-4 pt-4 pb-2 text-sm text-gray-500">
                    <p>
                        <p>部署到 K8S 上的服務和服務之間的細部設定。</p>
                        <p>包含：網路、權限等設定</p>
                    </p>
                </DisclosurePanel>
            </Disclosure>
            <Disclosure as="div" class="mt-2" v-slot="{ open }">
                <DisclosureButton
                    class="flex w-full justify-between rounded-lg bg-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-product-200 focus:outline-none focus-visible:ring focus-visible:ring-product-500 focus-visible:ring-opacity-75">
                    <span>Beaver 的 Service 資料夾代表什麼意思? </span>
                    <ChevronUpIcon :class="open ? 'rotate-180 transform' : ''" class="h-6 w-6 text-gray-700" />
                </DisclosureButton>
                <DisclosurePanel class="px-4 pt-4 pb-2 text-sm text-gray-500">
                    <p>
                        <p>代表應用程式的內部設定</p>
                        <p>例如：Spark 的 driver 應配置多少記憶體大小</p>
                    </p>
                </DisclosurePanel>
            </Disclosure>
            <Disclosure as="div" class="mt-2" v-slot="{ open }">
                <DisclosureButton
                    class="flex w-full justify-between rounded-lg bg-gray-200 px-4 py-2 text-left text-sm font-medium text-gray-900 hover:bg-product-200 focus:outline-none focus-visible:ring focus-visible:ring-product-500 focus-visible:ring-opacity-75">
                    <span>拿到設定包之後，應該如何啟動叢集 </span>
                    <ChevronUpIcon :class="open ? 'rotate-180 transform' : ''" class="h-6 w-6 text-gray-700" />
                </DisclosureButton>
                <DisclosurePanel class="px-4 pt-4 pb-2 text-sm text-gray-500">
                    <p>
                        <p>完整使用文件: <a target="_blank" href="http://beaver.cfhlab.studio/beaver2/2.0-README.html">Beaver手冊 <ArrowTopRightOnSquareIcon class="w-4 h-4"/></a></p>
                        <p>確認您可使用 oc(kubectl) 和 mcctl ，然後解壓縮設定包，在命令列輸入以下指令：</p>
                        <code class="text-black bg-product-200">
                                mcctl configure
                        </code>
                        <p>接著啟動叢集服務</p>
                        <code class="text-black bg-product-200">
                            mcctl cluster start
                        </code>
                        <p>之後，關閉叢集服務</p>
                        <code class="text-black bg-product-200">
                            mcctl cluster stop
                        </code>
                    </p>
                </DisclosurePanel>
            </Disclosure>
        </div>
    </div>
</template>
  
<script setup lang="ts">
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/vue'
import { ChevronUpIcon, ArrowTopRightOnSquareIcon } from '@heroicons/vue/20/solid'
</script>
  
