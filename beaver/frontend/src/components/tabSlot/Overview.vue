<template>
<div class="py-7 h-[86vh] w-[90vw] mx-auto overflow-auto">
  <div id="overview" ref="overview" class="flex justify-between w-[1120px] mx-auto relative">
    <template v-for="item in beaver.overviewData">
      <template v-if="item.children && item.name === 'apps'">
        <div class="flex flex-col">
          <div
            :id="childStep1.name"
            ref="leftBlocks"
            class="mb-16 border border-gray-700"
            v-for="childStep1 in item.children"
          >
            <div class="w-full flex justify-start items-center overflow-hidden border border-b-black">
              <div class="text-lg font-semibold text-black w-full py-3 text-center">
                {{
                  isFolder(childStep1.name)
                    ? `${charAtOneToUpperCase(item.name)}/${charAtOneToUpperCase(childStep1.name)}`
                    : charAtOneToUpperCase(item.name)
                }}
              </div>
            </div>

            <div class="px-7 py-9">
              <template v-if="childStep1.children">
                <div
                  v-for="(childStep2, idx) in childStep1.children"
                  @click="beaver.jumpToTargetPos({ name: childStep2.name, id: childStep2.full_path })"
                  class="
                    min-w-[15rem] flex justify-start items-center shadow-sm rounded duration-300
                    overflow-hidden border border-gray-300 cursor-pointer hover:bg-yellow-200"
                  :class="{ 'mb-5': idx !== childStep1.children.length }"
                >
                  <div class="flex justify-center self-start text-sm font-medium text-white bg-green-500 py-5 px-3 min-w-[4rem] text-center">
                    <FolderIcon class="w-5" v-if="isFolder(childStep2.name)" />
                    <p v-else>{{ getFileSuffix(childStep2.name) }}</p>
                  </div>
                  <div class="inline-bolck px-4">
                    <p class="text-sm font-medium text-gray-900">{{ childStep2.name }}</p>
                    <!-- <p class="text-sm text-gray-500" v-for="name in childStep2.content">{{ name }}</p> -->
                  </div>
                </div>
              </template>
              <template v-else>
                <div
                  @click="beaver.jumpToTargetPos({ name: childStep1.name, id: childStep1.full_path })"
                  class="
                    min-w-[15rem] flex justify-start items-center shadow-sm rounded duration-300
                    overflow-hidden border border-gray-300 cursor-pointer hover:bg-yellow-200"
                >
                  <div class="flex justify-center self-start text-sm font-medium text-white bg-green-500 py-5 px-3 min-w-[4rem] text-center">
                    <FolderIcon class="w-5" v-if="isFolder(childStep1.name)" />
                    <p v-else>{{ getFileSuffix(childStep1.name) }}</p>
                  </div>
                  <div class="inline-bolck px-4">
                    <p class="text-sm font-medium text-gray-900">{{ childStep1.name }}</p>
                    <!-- <p class="text-sm text-gray-500" v-for="name in childStep2.content">{{ name }}</p> -->
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </template>

      <div
        @click="beaver.jumpToTargetPos({ name: item.name, id: item.full_path })"
        v-if="item.name === 'cluster-config.yaml'"
        ref="mainBlock"
        class="
          w-[15rem] h-full flex justify-start items-center shadow-sm
          rounded overflow-hidden border border-gray-300
          cursor-pointer hover:bg-yellow-200 duration-300
        "
      >
        <div class="self-start text-sm font-medium text-white bg-pink-600 py-5 px-3 max-w-[4rem]">MAIN</div>
        <div class="inline-bolck px-4">
          <p class="text-sm font-medium text-gray-900">Main Cluster Config</p>
          <!-- <p class="text-sm text-gray-500" v-for="name in item.content">{{ item.name }}</p> -->
        </div>
      </div>

      <template v-if="item.children && item.name === 'services'">
        <div class="flex flex-col">
          <div
            :id="childStep1.name"
            ref="rightBlocks"
            class="mb-16 border border-gray-700"
            v-for="childStep1 in item.children"
          >
            <div class="w-full flex justify-start items-center shadow-sm rounded overflow-hidden border border-b-black">
              <div class="text-lg font-semibold text-black w-full py-3 text-center">
                {{
                  isFolder(childStep1.name)
                    ? `${charAtOneToUpperCase(item.name)}/${charAtOneToUpperCase(childStep1.name)}`
                    : charAtOneToUpperCase(item.name)
                }}
              </div>
            </div>

            <div class="px-7 py-9">
              <template v-if="childStep1.children">
                <div
                  v-for="(childStep2, idx) in childStep1.children"
                  @click="beaver.jumpToTargetPos({ name: childStep2.name, id: childStep2.full_path })"
                  class="
                    min-w-[15rem] flex justify-start items-center shadow-sm rounded duration-300
                    overflow-hidden border border-gray-300 cursor-pointer hover:bg-yellow-200"
                  :class="{ 'mb-5': idx !== childStep1.children.length }"
                >
                  <div class="flex justify-center self-start text-sm font-medium text-white bg-green-500 py-5 px-3 min-w-[4rem] text-center">
                    <FolderIcon class="w-5" v-if="isFolder(childStep2.name)" />
                    <p v-else>{{ getFileSuffix(childStep2.name) }}</p>
                  </div>
                  <div class="inline-bolck px-4">
                    <p class="text-sm font-medium text-gray-900">{{ childStep2.name }}</p>
                    <!-- <p class="text-sm text-gray-500" v-for="name in childStep2.content">{{ name }}</p> -->
                  </div>
                </div>
              </template>
              <template v-else>
                <div
                  @click="beaver.jumpToTargetPos({ name: childStep1.name, id: childStep1.full_path })"
                  class="
                    min-w-[15rem] flex justify-start items-center shadow-sm rounded duration-300
                    overflow-hidden border border-gray-300 cursor-pointer hover:bg-yellow-200"
                >
                  <div class="flex justify-center self-start text-sm font-medium text-white bg-green-500 py-5 px-3 min-w-[4rem] text-center">
                    <FolderIcon class="w-5" v-if="isFolder(childStep1.name)" />
                    <p v-else>{{ getFileSuffix(childStep1.name) }}</p>
                  </div>
                  <div class="inline-bolck px-4">
                    <p class="text-sm font-medium text-gray-900">{{ childStep1.name }}</p>
                    <!-- <p class="text-sm text-gray-500" v-for="name in childStep2.content">{{ name }}</p> -->
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </template>
    </template>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useBeaverStore } from '../../store'
import { FolderIcon } from '@heroicons/vue/24/outline'

import * as d3 from "d3"

const beaver = useBeaverStore()

const overview: any = ref<HTMLElement>()
const mainBlock: any = ref<HTMLElement>()
const leftBlocks: any = ref<HTMLElement>()
const rightBlocks: any = ref<HTMLElement>()

let svgWidth = ref<number>(0)
let svgHeight = ref<number>(0)
let d3OverviewTarget: d3.Selection<d3.BaseType, unknown, HTMLElement, any>

// 取得區塊副檔名
const getFileSuffix = (val: string) => val.split(".").pop()?.toUpperCase()

// 判斷是否為文件夾
const isFolder = (val: string) => val.split(".").length === 1

// 將字頭轉為大寫
const charAtOneToUpperCase = (val: string) => val.charAt(0).toUpperCase() + val.slice(1)

// 初始化Svg
const initSvg = () => {
  const getOverviewRect = overview.value.getBoundingClientRect()
  d3OverviewTarget = d3.select("#overview")
  svgWidth.value = getOverviewRect.width
  svgHeight.value = getOverviewRect.height
}

// 取得各個區塊的詳細資料(getBoundingClientRect)
const getBlockRectMap = (blocks: HTMLElement | undefined | null): Array<DOMRect> | [] => {
  if (blocks === undefined || blocks === null) {
    return []
  }

  let blockRects = []
  for (const val of Object?.values(blocks) as any) {
    if (val.id === "beaver-role") {
      continue
    }

    const blockRect = val.getBoundingClientRect()
    blockRects.push(blockRect)
  }

  return blockRects
}

// 取得overview的詳細資料
const getOverviewRect = () => {
  const overviewRect: DOMRect = overview.value.getBoundingClientRect()
  const fixedOverviewDistanceOfY: number = 90

  return {
    overviewRect: overviewRect,
    fixedOverviewDistanceOfY: fixedOverviewDistanceOfY
  }
}

type Point = {
  x: number,
  y: number
}

type Points = {
  point1: Point,
  point2: Point,
  point3: Point
}

// 畫出由MAIN區塊到各個區塊的方法
const drawLines = (points: Array<Points>) => {
  const line = d3.line()

  points.forEach((item: any) => {
    if (Object.keys(item).length === 0)
      return

    const svgTarget = d3OverviewTarget
      .append("svg")
      .attr('width', svgWidth.value)
      .attr('height', svgHeight.value)
      .attr("stroke-width", "1px")
      .attr("fill", "none")
      .attr("stroke", "#000")
      .style("position", "absolute")
      .style("pointer-events", "none")
      .style("left", "50%")
      .style("top", "50%")
      .style("transform", "translate(-50%, -50%)")
      .append("path")

    svgTarget
      .attr("d", line([
          [item.point1.x, item.point1.y],
          [item.point2.x, item.point2.y],
          [item.point3.x, item.point3.y]
        ])
      )
  })
}

// 畫出左邊區塊的線
const drawLeftBlockLine = (getLeftBlocksPos: Array<DOMRect>, getMainBlockPos: DOMRect) => {
  const { overviewRect, fixedOverviewDistanceOfY } = getOverviewRect()

  // 取得畫出左邊區塊線所需要的point
  const leftPoints: Array<Points> = getLeftBlocksPos.map((item: DOMRect, idx: number) => {
    return {
      "point1": {
        x: (getMainBlockPos.x - item.x + 20) + (idx * 10),
        y: getMainBlockPos.y - getMainBlockPos.height / 2
      },
      "point2": {
        x: (getMainBlockPos.x - item.x + 20) + (idx * 10),
        y: (item.height / 2 + item.y) - fixedOverviewDistanceOfY
      },
      "point3": {
        x: (item.x + item.width) - overviewRect.x,
        y: (item.height / 2 + item.y) - fixedOverviewDistanceOfY
      }
    }
  })

  drawLines(leftPoints as [])
}

// 畫出右邊區塊的線
const drawRightBlockLine = (getRighttBlocksPos: Array<DOMRect>, getMainBlockPos: DOMRect) => {
  const { overviewRect, fixedOverviewDistanceOfY } = getOverviewRect()

  // 取得畫出右邊區塊線所需要的point
  const rightPoints: Array<Points> = getRighttBlocksPos.map((item: DOMRect, idx: number) => {
    return {
      "point1": {
        x: (getMainBlockPos.x + getMainBlockPos.width) - overviewRect.x - 20 - (idx * 10),
        y: getMainBlockPos.y - getMainBlockPos.height / 2
      },
      "point2": {
        x: (getMainBlockPos.x + getMainBlockPos.width) - overviewRect.x - 20 - (idx * 10),
        y: (item.height / 2 + item.y) - fixedOverviewDistanceOfY
      },
      "point3": {
        x: item.x - overviewRect.x,
        y: (item.height / 2 + item.y) - fixedOverviewDistanceOfY
      }
    }
  })

  drawLines(rightPoints as [])
}

// 更新區塊位置
const updateBlockRect = () => {
  return {
    mainBlockPos: getBlockRectMap(mainBlock.value)[0],
    leftBlocksPos: getBlockRectMap(leftBlocks.value),
    rightBlocksPos: getBlockRectMap(rightBlocks.value)
  }
}

// 畫出所有線條
const drawAllLine = () => {
  const targets = updateBlockRect()
  drawLeftBlockLine(targets.leftBlocksPos, targets.mainBlockPos)
  drawRightBlockLine(targets.rightBlocksPos, targets.mainBlockPos)
}

onMounted(() => {
  initSvg()
  drawAllLine()
})

</script>
