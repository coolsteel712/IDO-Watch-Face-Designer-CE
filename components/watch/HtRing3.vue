<template>
  <div class="ring3" v-if="copyControl" :ref="'htBox_' + copyControl.id">
    <div :ref="'box_' + copyControl.id">
      <div v-for="(chart, index) in copyControl.custom" :key="index" :class="{
          chart_0: index == 0,
          chart_1: index == 1,
          chart_2: index == 2,
          active: copyControl.select == index && !isPreview,
        }" :style="getChartWidth(index)" @click.stop="selectChart(index)">
        <div class="chart" :id="id + '_' + index"></div>
      </div>
    </div>
  </div>
</template>
<script>
import * as echarts from "echarts";
import UIService from "@/service/UIService";

export default {
  name: "HtRing",
  data() {
    return {
      id: "ring3_" + Math.random(),
      chart_0: null,
      chart_1: null,
      chart_2: null,
      copyControl: null,
      chartConfig: [],
      activation: false,
      fileList: [],
    };
  },
  props: {
    control: {
      type: Object,
      default: () => {
        return {};
      },
    },
    isPreview: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    checkedChildLayer() {
      return this.$store.state.checkedChildLayer;
    },
    pressing() {
      return this.$store.state.pressing;
    },
    edit() {
      return this.$store.state.edit;
    },
  },
  watch: {
    edit: function (val) {
      if (this.copyControl.id != val.id) {
        this.activation = false;
        this.copyControl.select = null;
      }
    },
    control: function (val) {
      if (
        this.copyControl &&
        UIService.isObjectValueEqual(this.copyControl.config, val.config) &&
        this.childObjectValueEqual(val)
      ) {
        // val.select = null;
        if (this.edit.id != val.id) {
          val.select = null;
        }
        this.copyControl = Object.assign({}, val);
        return;
      }
      this.chart_0.resize();
      this.chart_1.resize();
      this.chart_2.resize();
      this.init();
    },
  },

  created() {
    this.init();
  },

  methods: {
    childObjectValueEqual(val) {
      let status = true;
      val.custom.forEach((el, _el) => {
        this.copyControl.custom.forEach((item, _item) => {
          if (_el == _item && status) {
            status = UIService.isObjectValueEqual(item.config, el.config);
          }
        });
      });
      return status;
    },
    getChartWidth(index) {
      const targer = Object.assign({}, this.chartConfig[index]);
      return {
        top: targer.y + "px",
        left: targer.x + "px",
        width: targer.w + "px",
        height: targer.h + "px",
      };
    },
    selectChart(index) {
      if (!this.activation) {
        this.activation = true;
        return;
      }
      this.copyControl.select = index;
      this.$store.dispatch("changeLayer", this.copyControl);
      this.$store.dispatch("changeEdit", this.copyControl);
    },
    init() {
      this.copyControl = Object.assign({}, this.control);
      this.fileList.forEach((el) => {
        this.$store.dispatch("addFiles", { [el.id]: "" });
      });
      this.chartConfig = UIService.get3RingData(
        Math.round(this.copyControl.config.w),
        Math.round(this.copyControl.config.barWidth),
        6
      );
      this.draw();
      if (this.chart_0) {
        this.chart_0.dispose();
        this.chart_1.dispose();
        this.chart_2.dispose();
      }
      this.$nextTick(() => {
        this.copyControl.custom.forEach((el, index) => {
          this["chart_" + index] = echarts.init(
            document.getElementById(this.id + "_" + index)
          );

          // 设置比例 以及默认烟你色
          let target = Object.assign({}, this.chartConfig[index]);
          el.config = Object.assign(el.config, {
            x: target.x,
            y: target.y,
            w: target.w,
            h: target.h,
          });
          let dataValue = Math.abs(el.config.endangle - el.config.startangle);
          let addDataValue = 0;
          if (index == 0) {
            addDataValue =
              dataValue - dataValue * this.copyControl.config.calorie * 0.01;
              dataValue = dataValue * this.copyControl.config.calorie * 0.01;
          }
          if (index == 1) {
            addDataValue =
              dataValue - dataValue * this.copyControl.config.exercise * 0.01;
              dataValue = dataValue * this.copyControl.config.exercise * 0.01;
          }
          if (index == 2) {
            addDataValue =
              dataValue - dataValue * this.copyControl.config.walk * 0.01;
              dataValue = dataValue * this.copyControl.config.walk * 0.01;
          }
          // 绘制图表
          let opt = {
            series: [
              {
                name: "pie",
                type: "pie",
                radius: target.cycle.map((el) => el + "%"),
                avoidLabelOverlap: false,
                hoverAnimation: false,
                silent: true,
                clockwise:
                  this.control.config.endangle -
                    this.control.config.startangle >
                  0,
                itemStyle: {
                  borderRadius: 50,
                },
                label: {
                  show: false,
                  position: "center",
                },
                labelLine: {
                  show: false,
                },
                data: [
                  {
                    value: 360,
                    name: "Search Engine",
                    itemStyle: {
                      color: "transparent",
                    },
                  },
                ],
              },
              {
                name: "pie",
                type: "pie",
                radius: target.cycle.map((el) => el + "%"),
                avoidLabelOverlap: false,
                hoverAnimation: false,
                silent: true,
                clockwise:
                  this.control.config.endangle -
                    this.control.config.startangle >
                  0,
                itemStyle: {
                  borderRadius: el.config.round ? 50 : 0,
                },
                startAngle: 90 - el.config.startangle,
                label: {
                  show: false,
                  position: "center",
                },
                labelLine: {
                  show: false,
                },
                data: [
                  {
                    value: dataValue,
                    name: "Search Engine",
                    itemStyle: {
                      color: el.config.barColor,
                      borderWidth: 15,
                    },
                  },
                  {
                    value: 360 - el.config.endangle + el.config.startangle,
                    name: "Direct",
                    itemStyle: {
                      color: "transparent",
                    },
                  },
                ],
              },
              {
                name: "pie",
                type: "pie",
                radius: target.cycle.map((el) => el + "%"),
                avoidLabelOverlap: false,
                hoverAnimation: false,
                silent: true,
                clockwise:
                  this.control.config.endangle -
                    this.control.config.startangle >
                  0,
                itemStyle: {
                  borderRadius: el.config.round ? 50 : 0,
                },
                startAngle: 90 - el.config.startangle,
                label: {
                  show: false,
                  position: "center",
                },
                labelLine: {
                  show: false,
                },
                data: [
                  {
                    value: dataValue,
                    name: "Search Engine",
                    itemStyle: {
                      color: el.config.barValueColor,
                      borderWidth: 15,
                    },
                  },
                  {
                    value:
                      360 -
                      el.config.endangle +
                      el.config.startangle +
                      addDataValue,
                    name: "Direct",
                    itemStyle: {
                      color: "transparent",
                    },
                  },
                ],
              },
            ],
          };
          this["chart_" + index].setOption(opt);
        });
        this.$forceUpdate();
      });
    },
    // 获取协议图
    draw() {
      this.fileList = [];
      this.control.custom.forEach((el, index) => {
        let drawRingWidgetImageToImageResult =
          UIService.getDrawRingWidgetImageToImageResult(
            Math.round(this.chartConfig[index].w),
            Math.round(this.control.config.barWidth)
          );

        let imgPromise = [drawRingWidgetImageToImageResult];
        let barColor = el.config.barColor;
        let round = el.config.round;
        if (round) {
          let drawRingWidgetDotImageToImageResult =
            UIService.getDrawRingWidgetDotImageToImageResult(
              Math.round(this.control.config.barWidth)
            );
          imgPromise.push(drawRingWidgetDotImageToImageResult);
        }
        if (barColor) {
          let drawRingWidgetBGImageToImageResult =
            UIService.getDrawRingWidgetBGImageToImageResult(
              Math.round(this.chartConfig[index].w),
              Math.round(this.control.config.barWidth),
              round,
              el.config.startangle,
              el.config.endangle
            );
          imgPromise.push(drawRingWidgetBGImageToImageResult);
        }
        /*
        let drawRingWidgetDotImageToImageResult =
          UIService.getDrawRingWidgetDotImageToImageResult(
            Math.round(this.control.config.barWidth)
          );

        let imgPromise = el.config.round
          ? [
              drawRingWidgetImageToImageResult,
              drawRingWidgetDotImageToImageResult,
            ]
          : [drawRingWidgetImageToImageResult];
        */
        Promise.all(imgPromise).then((res) => {
          let fileList = res.map((item) => {
            const _key = "files" + this.$store.state.files.index;
            this.$store.dispatch("addFiles", { [_key]: item.base64 });
            delete item.base64;
            return {
              ...item,
              id: _key,
              srcKey: _key,
              name: _key,
            };
          });
          el.imgs = fileList;
          this.$store.dispatch("setProcessFiles", {
            [el.id]: fileList,
          });
          this.fileList = this.fileList.concat(fileList);
          this.$store.dispatch("createProject", {
            resSize: UIService.countZipSize(this.$store.state),
          });
        });
      });
    },
    eventHandler(e) {
      if (
        Object.keys(this.edit).length &&
        this.edit.id == this.copyControl.id
      ) {
        let isSetting = document.getElementById("setting").contains(e.target);
        let isParent = this.$refs["htBox_" + this.copyControl.id].contains(
          e.target
        );
        let isChild =
          e.target._prevClass &&
          e.target._prevClass.indexOf("child-drag") != -1;
        if (isParent && !isChild && !isSetting) {
          this.activation = false;
          this.copyControl.select = null;
          this.$store.dispatch("changeEdit", this.copyControl);
        }
      }
    },
  },

  mounted() {
    document.addEventListener("click", this.eventHandler);
  },
  beforeDestroy() {
    document.removeEventListener("click", this.eventHandler);
  },
};
</script>

<style lang="scss" scoped>
.ring3 {
  position: relative;
  width: 100%;
  height: 100%;
  .chart_0 {
    position: absolute;
    border: 1px solid transparent;
  }
  .chart_1 {
    position: absolute;
    z-index: 1;
    border: 1px solid transparent;
  }
  .chart_2 {
    position: absolute;
    z-index: 2;
    border: 1px solid transparent;
  }
  .active {
    border: 1px solid #02a7f0;
  }
  .chart {
    position: relative;
    width: 100%;
    height: 100%;
  }
}
</style>



// WEBPACK FOOTER //
// src/components/watch/HtRing3.vue