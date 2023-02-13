<template>
<div class="py-7 h-[86vh] w-[90vw] mx-auto overflow-auto">
  <div id="overview" ref="overview" class="flex justify-between w-[1120px] mx-auto relative">
    <template v-for="item in beaver.overviewData">
      <template v-if="item.children && item.name === 'apps'">
        <div class="flex flex-col">
          <div
            ref="leftBlock"
            class="mb-16 border border-gray-700 py-9 px-7"
            v-for="childStep1 in item.children"
          >
            <div class="w-[15rem] flex justify-start items-center shadow-sm rounded overflow-hidden border border-gray-300 mb-8">
              <div class="text-sm font-medium text-white bg-green-500 py-5 px-3 min-w-[4rem] text-center self-start">{{ getBlockPrefix(childStep1.name) }}</div>
              <div class="inline-bolck px-4">
                <p class="text-sm font-medium text-gray-900">{{ childStep1.name }}</p>
                <!-- <p class="text-sm text-gray-500" v-for="name in (childStep1.content)">{{ name }}</p> -->
              </div>
            </div>

            <template v-if="childStep1.children">
              <div
                v-for="(childStep2, idx) in childStep1.children"
                @click="beaver.jumpToTargetPos({ name: childStep2.name, id: childStep2.full_path })"
                class="
                  w-[15rem] flex justify-start items-center shadow-sm rounded
                  overflow-hidden border border-gray-300 ml-16 cursor-pointer"
                :class="{ 'mb-5': idx === 0 }"
              >
                <div
                  class="self-start text-sm font-medium text-white bg-green-500 py-5 px-3 min-w-[4rem] text-center"
                  :class="[{ 'bg-yellow-500': idx === 0 }, { 'bg-purple-600': idx === 1 }]"
                >{{ getBlockPrefix(childStep2.name) }}</div>
                <div class="inline-bolck px-4 py-4">
                  <p class="text-sm font-medium text-gray-900">{{ childStep2.name }}</p>
                  <!-- <p class="text-sm text-gray-500" v-for="name in childStep2.content">{{ name }}</p> -->
                </div>
              </div>
            </template>
          </div>
        </div>
      </template>

      <div
        @click="beaver.jumpToTargetPos({ name: item.name, id: item.full_path })"
        v-if="item.name === 'cluster-config.yaml'"
        ref="mainBlock"
        class="
          w-[15rem] flex justify-start items-center shadow-sm
          rounded overflow-hidden border border-gray-300
          self-center cursor-pointer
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
            ref="rightBlock"
            class="mb-16 border border-gray-700 py-9 px-7"
            v-for="childStep1 in item.children"
          >
            <div class="w-[15rem] flex justify-start items-center shadow-sm rounded overflow-hidden border border-gray-300 mb-8">
              <div class="self-start text-sm font-medium text-white bg-green-500 py-5 px-3 min-w-[4rem] text-center">{{ getBlockPrefix(childStep1.name) }}</div>
              <div class="inline-bolck px-4">
                <p class="text-sm font-medium text-gray-900">{{ childStep1.name }}</p>
                <!-- <p class="text-sm text-gray-500" v-for="name in childStep1.content">{{ name }}</p> -->
              </div>
            </div>

            <template v-if="childStep1.children">
              <div
                v-for="(childStep2, idx) in childStep1.children"
                @click="beaver.jumpToTargetPos({ name: childStep2.name, id: childStep2.full_path })"
                class="w-[15rem] flex justify-start items-center shadow-sm rounded
                overflow-hidden border border-gray-300 ml-16 cursor-pointer"
                :class="{ 'mb-5': idx === 0 }"
              >
                <div
                  class="self-start text-sm font-medium text-white bg-green-500 py-5 px-3 min-w-[4rem] text-center"
                  :class="[{ 'bg-yellow-500': idx === 0 }, { 'bg-purple-600': idx === 1 }]"
                >{{ getBlockPrefix(childStep2.name) }}</div>
                <div class="inline-bolck px-4 py-4">
                  <p class="text-sm font-medium text-gray-900">{{ childStep2.name }}</p>
                  <!-- <p class="text-sm text-gray-500" v-for="name in childStep2.content">{{ name }}</p> -->
                </div>
              </div>
            </template>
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

import * as d3 from "d3"

const beaver = useBeaverStore()

const overview: any = ref<HTMLElement>()
const mainBlock: any = ref<HTMLElement>()
const leftBlock: any = ref<HTMLElement>()
const rightBlock: any = ref<HTMLElement>()

let svgWidth = ref<number>(0)
let svgHeight = ref<number>(0)
let target: any

// 取得區塊名稱
const getBlockPrefix = (val: string) => val.slice(0, 2).toUpperCase()

// 初始化Svg
const initSvg = () => {
  const getOverviewRect = overview.value.getBoundingClientRect()
  target = d3.select("#overview")
  svgWidth.value = 1120
  svgHeight.value = getOverviewRect.height
}

// 取得各個區塊的詳細資料(getBoundingClientRect)
const getBlockRectMap = (blocks: HTMLElement | undefined | null): Array<DOMRect> | [] => {
  if (blocks === undefined || blocks === null) {
    return []
  }

  let ary = []
  for (const val of Object?.values(blocks) as any) {
    const blockRect = val.getBoundingClientRect()
    ary.push(blockRect)
  }

  return ary
}

// 取得overview的詳細資料
const getOverviewRect = () => {
  const overviewRect: any = overview.value.getBoundingClientRect()
  const fixedOverviewDistanceOfY: number = 93

  return {
    overviewRect: overviewRect,
    fixedOverviewDistanceOfY: 93,
    overviewScrollDistance: Math.abs(overviewRect.y) + fixedOverviewDistanceOfY
  }
}

// 畫出由中心區塊到各個區塊的方法
const drawLines = (points: Array<{ [key: string]: number }>) => {
  const line = d3.line()

  points.forEach((item: any, idx: number) => {
    if (Object.keys(item).length === 0)
      return

    const svgTarget = target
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

    if (idx === 0 || idx === points.length - 1) {
      svgTarget
        .attr(
          "d",
          line([
            [item.point1.x, item.point1.y],
            [item.point2.x, item.point2.y],
            [item.point3.x, item.point3.y]
          ])
        )
    } else {
      svgTarget
        .attr(
          "d",
          line([
            [item.point1.x, item.point1.y],
            [item.point2.x, item.point2.y],
            [item.point3.x, item.point3.y],
            [item.point4.x, item.point4.y]
          ])
        )
    }
  })
}

// 畫出左邊區塊的線
const drawLeftBlockLine = (getLeftBlocksPos: any, getMainBlockPos: any) => {
  const { overviewRect, fixedOverviewDistanceOfY, overviewScrollDistance } = getOverviewRect()
  const getResizPosOfY = (target: any) => overviewRect.y < 0 ? target.y + overviewScrollDistance : target.y

  getLeftBlocksPos.shift()

  // 取得畫出左邊區塊線所需要的point
  const leftPoints = getLeftBlocksPos.map((item: any, idx: number) => {
    if (getLeftBlocksPos.length === 1 && idx === 0) {
      return {
        "point1": {
          x: (getMainBlockPos.x + getMainBlockPos.width) - ((item.width / 1.75) + item.x),
          y: getResizPosOfY(getMainBlockPos) - getMainBlockPos.height * 1.5
        },
        "point2": {
          x: (getMainBlockPos.x + getMainBlockPos.width) - ((item.width / 1.75) + item.x),
          y: getResizPosOfY(item) + item.height / 4.5
        },
        "point3": {
          x: item.width,
          y: getResizPosOfY(item) + item.height / 4.5
        }
      }
    }

    if (idx === 0 && getLeftBlocksPos.length !== 1) {
      return {
        "point1": {
          x: (getMainBlockPos.x + getMainBlockPos.width) - ((item.width / 1.75) + item.x),
          y: getResizPosOfY(getMainBlockPos) - getMainBlockPos.height * 1.75
        },
        "point2": {
          x: (getMainBlockPos.x + getMainBlockPos.width) - ((item.width / 1.75) + item.x),
          y: getResizPosOfY(item) + item.height / 4.5
        },
        "point3": {
          x: item.width,
          y: getResizPosOfY(item) + item.height / 4.5
        }
      }
    } else if (idx === getLeftBlocksPos.length - 1 && getLeftBlocksPos.length !== 1) {
      return {
        "point1": {
          x: (getMainBlockPos.x + getMainBlockPos.width) - ((item.width / 1.75) + item.x),
          y: getResizPosOfY(getMainBlockPos) - getMainBlockPos.height / 1.3
        },
        "point2": {
          x: (getMainBlockPos.x + getMainBlockPos.width) - ((item.width / 1.75) + item.x),
          y: getResizPosOfY(item) + item.height / 2 - fixedOverviewDistanceOfY
        },
        "point3": {
          x: item.width,
          y: getResizPosOfY(item) + item.height / 2 - fixedOverviewDistanceOfY
        }
      }
    } else {
      const extraSpaceOfX: number = idx * 10
      const extraSpaceOfY: number = idx * 6

      return {
        "point1": {
          x: (getMainBlockPos.x + getMainBlockPos.width) - (item.width / 1.52 + item.x),
          y: getResizPosOfY(getMainBlockPos) - (getMainBlockPos.height * 1.5) + extraSpaceOfY
        },
        "point2": {
          x: (getMainBlockPos.x + getMainBlockPos.width) - (item.width / 1.25 + item.x) + extraSpaceOfX,
          y: getResizPosOfY(getMainBlockPos) - (getMainBlockPos.height * 1.5) + extraSpaceOfY
        },
        "point3": {
          x: (getMainBlockPos.x + getMainBlockPos.width) - (item.width / 1.25 + item.x) + extraSpaceOfX,
          y: getResizPosOfY(item) + item.height / 4.5
        },
        "point4": {
          x: item.width,
          y: getResizPosOfY(item) + item.height / 4.5
        }
      }
    }
  })

  drawLines(leftPoints)
}

// 畫出右邊區塊的線
const drawRightBlockLine = (getRighttBlocksPos: any, getMainBlockPos: any) => {
  const { overviewRect, fixedOverviewDistanceOfY, overviewScrollDistance } = getOverviewRect()
  const getResizPosOfY = (target: any) => overviewRect.y < 0 ? target.y + overviewScrollDistance : target.y

  // 取得畫出右邊區塊線所需要的point
  const rightPoints = getRighttBlocksPos.map((item: any, idx: number) => {
    if (idx === 0) {
      return {
        "point1": {
          x: getMainBlockPos.x + getMainBlockPos.width + (overviewRect.width - (getMainBlockPos.x + getMainBlockPos.width) - item.width * 1.3),
          y: getResizPosOfY(getMainBlockPos) - getMainBlockPos.height * 1.75
        },
        "point2": {
          x: getMainBlockPos.x + getMainBlockPos.width + (overviewRect.width - (getMainBlockPos.x + getMainBlockPos.width) - item.width * 1.3),
          y: fixedOverviewDistanceOfY + item.height / 2 - fixedOverviewDistanceOfY
        },
        "point3": {
          x: item.x + item.width + (overviewRect.width - (getMainBlockPos.x + getMainBlockPos.width) - item.width * 2.215),
          y: fixedOverviewDistanceOfY + item.height / 2 - fixedOverviewDistanceOfY
        }
      }
    } else if (idx === getRighttBlocksPos.length - 1) {
      return {
        "point1": {
          x: getMainBlockPos.x + getMainBlockPos.width + (overviewRect.width - (getMainBlockPos.x + getMainBlockPos.width) - item.width * 1.3),
          y: getResizPosOfY(getMainBlockPos) - getMainBlockPos.height / 1.3
        },
        "point2": {
          x: getMainBlockPos.x + getMainBlockPos.width + (overviewRect.width - (getMainBlockPos.x + getMainBlockPos.width) - item.width * 1.3),
          y: getResizPosOfY(item) + item.height / 2 - fixedOverviewDistanceOfY
        },
        "point3": {
          x: item.x + item.width + (overviewRect.width - (getMainBlockPos.x + getMainBlockPos.width) - item.width * 2.215),
          y: getResizPosOfY(item) + item.height / 2 - fixedOverviewDistanceOfY
        }
      }
    } else {
      const extraSpaceOfX: number = idx * 10
      const extraSpaceOfY: number = idx * 6

      return {
        "point1": {
          x: getMainBlockPos.x + getMainBlockPos.width + (overviewRect.width - (getMainBlockPos.x + getMainBlockPos.width) - item.width * 1.219),
          y: getResizPosOfY(getMainBlockPos) - (getMainBlockPos.height * 1.5) + extraSpaceOfY
        },
        "point2": {
          x: getMainBlockPos.x + getMainBlockPos.width + (overviewRect.width - (getMainBlockPos.x + getMainBlockPos.width) - item.width * 1.219) + extraSpaceOfX,
          y: getResizPosOfY(getMainBlockPos) - (getMainBlockPos.height * 1.5) + extraSpaceOfY
        },
        "point3": {
          x: getMainBlockPos.x + getMainBlockPos.width + (overviewRect.width - (getMainBlockPos.x + getMainBlockPos.width) - item.width * 1.219) + extraSpaceOfX,
          y: getResizPosOfY(item) + item.height / 4.5
        },
        "point4": {
          x: item.x + item.width + (overviewRect.width - (getMainBlockPos.x + getMainBlockPos.width) - item.width * 2.215),
          y: getResizPosOfY(item) + item.height / 4.5
        }
      }
    }
  })

  drawLines(rightPoints)
}

// 更新區塊位置
const updateBlockRect = () => {
  return {
    mainBlockPos: getBlockRectMap(mainBlock.value)[0],
    leftBlocksPos: getBlockRectMap(leftBlock.value),
    rightBlocksPos: getBlockRectMap(rightBlock.value)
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
