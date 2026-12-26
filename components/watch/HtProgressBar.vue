<template>
  <div class="progressBar" :id="id" v-resize="resize"></div>
</template>
<script>
import * as echarts from "echarts";
import UIService from "@/service/UIService";

export default {
  name: "HtProgressBar",
  data() {
    return {
      id: "progressBar" + Math.random(),
      chart: null,
      copyControl: null,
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
  },
  computed: {
    project() {
      return this.$store.state.project;
    },
  },
  watch: {
    control: function (val) {
      this.chart.resize();
      if (
        this.copyControl &&
        UIService.isObjectValueEqual(this.copyControl.config, val.config)
      )
        return;
      this.init();
    },
  },
  directives: {
    // 使用局部注册指令的方式
    resize: {
      // 指令的名称
      bind(el, binding) {
        // el为绑定的元素，binding为绑定给指令的对象
        let width = "",
          height = "";
        function isReize() {
          const style = document.defaultView.getComputedStyle(el);
          if (width !== style.width || height !== style.height) {
            binding.value(); // 关键
          }
          width = style.width;
          height = style.height;
        }
        el.__vueSetInterval__ = setInterval(isReize, 10);
      },
      unbind(el) {
        clearInterval(el.__vueSetInterval__);
      },
    },
  },
  methods: {
    resize() {
      this.chart.resize();
    },
    init() {
      let horiArr = [0, 180, 360];
      let verArr = [90, 270];
      this.copyControl = JSON.parse(JSON.stringify(this.control));
      let r = this.copyControl.config.r ? this.copyControl.config.r : 0;
      if (this.fileList.length) {
        this.fileList.forEach((el) => {
          this.$store.dispatch("addFiles", { [el.id]: "" });
        });
      }
      this.draw(horiArr.includes(r) ? "hor" : "ver");
      if (this.chart) {
        this.chart.dispose();
      }
      this.chart = echarts.init(document.getElementById(this.id));
      // 图表配置
      let opt = {
        grid: {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        },
        xAxis: {
          show: false,
          type: horiArr.includes(r) ? "value" : "category",
          max: horiArr.includes(r) ? ([180, 270].includes(r) ? 0 : 100) : "",
        },
        yAxis: {
          type: verArr.includes(r) ? "value" : "category",
          show: false,
          max: verArr.includes(r) ? ([180, 270].includes(r) ? 0 : 100) : "",
        },
        series: [
          {
            name: "background",
            type: "bar",
            barWidth: this.control.config.barWidth,
            barGap: "-100%",
            silent: true,
            z: 1,
            data: [
              {
                value: [180, 270].includes(r) ? -100 : 100,
                itemStyle: {
                  color: this.control.config.barColor,
                  opacity:this.control.config.bg_opa / 100,
                },
              },
            ],
            itemStyle: {
              normal: {
                borderRadius:
                  this.project.watchInfo.projectType != 3
                    ? this.control.config.round
                      ? 50
                      : 0
                    : this.control.config.round
                    ? this.control.config.radius_circle
                    : 0,
              },
            },
          },
          {
            name: "data",
            type: "bar",
            barWidth: this.control.config.barWidth,
            silent: true,
            z: 2,
            data: [
              {
                value: [180, 270].includes(r)
                  ? -this.control.config.yl
                  : this.control.config.yl,
                itemStyle: {
                  color: this.control.config.barValueColor,
                  opacity:this.control.config.fg_opa / 100,
                },
              },
            ],
            itemStyle: {
              normal: {
                borderRadius: 
                  this.project.watchInfo.projectType != 3
                    ? this.control.config.round
                      ? 50
                      : 0
                    : this.control.config.round
                    ? this.control.config.radius_circle
                    : 0,
              },
            },
          },
        ],
      };
      if (
        this.project.watchInfo.projectType == 3 &&
        this.control.config.dataType == "battery"
      ) {
        let color = "";
        for (let i = 0; i < this.control.config.zone.length; i++) {
          const el = this.control.config.zone[i];
          if (this.control.config.yl <= el.end) {
            color = el.zone_color;
            break;
          }
        }
        opt.series = [
          {
            name: "background",
            type: "bar",
            barWidth: this.control.config.barWidth,
            barGap: "-100%",
            silent: true,
            data: [
              {
                value: [180, 270].includes(r) ? -100 : 100,
                itemStyle: {
                  color: this.control.config.barColor,
                  opacity:this.control.config.bg_opa / 100,
                },
              },
            ],
            itemStyle: {
              normal: {
                borderRadius: 
                this.project.watchInfo.projectType != 3
                    ? this.control.config.round
                      ? 50
                      : 0
                    : this.control.config.round
                    ? this.control.config.radius_circle
                    : 0,
              },
            },
          },
          {
            name: "data",
            type: "bar",
            barWidth: this.control.config.barWidth,
            silent: true,
            data: [
              {
                value: [180, 270].includes(r)
                  ? -this.control.config.yl
                  : this.control.config.yl,
                itemStyle: {
                  color: color,
                  opacity:this.control.config.fg_opa / 100,
                },
              },
            ],
            itemStyle: {
              normal: {
                borderRadius: 
                this.project.watchInfo.projectType != 3
                    ? this.control.config.round
                      ? 50
                      : 0
                    : this.control.config.round
                    ? this.control.config.radius_circle
                    : 0,
              },
            },
          },
        ];
      }
      // 绘制图表
      this.chart.setOption(opt);
    },
    draw(type) {
      let w, barWidth, dotImageWidth;
      if (type == "hor") {
        //20220531 条形进度生成图片的实际宽高需要减去边框
        // w = Math.round(this.control.config.w - 2);
        // barWidth = Math.round(this.control.config.barWidth - 2);
        w = Math.round(this.control.config.w);
        barWidth = Math.round(this.control.config.barWidth);
        dotImageWidth = barWidth;
      } else {
        w = Math.round(this.control.config.barWidth);
        barWidth = Math.round(this.control.config.h);
        dotImageWidth = w;
      }
      let drawBarWidgetImageToImageResult =
        UIService.drawBarWidgetImageToImageResult(w, barWidth, "", type);
      let drawBarWidgetWithDotImageToImageResult =
        UIService.drawBarWidgetWithDotImageToImageResult(w, barWidth, "", type);
      let drawBarWidgetSemicircleDotImageToImageResultOne,
        drawBarWidgetSemicircleDotImageToImageResultTwo;
      // 根据当前线形图的方向绘制半圆
      if (type == "hor") {
        // 水平
        drawBarWidgetSemicircleDotImageToImageResultOne =
          UIService.drawBarWidgetSemicircleDotImageToImageResult(
            Math.round(dotImageWidth),
            "horizontal",
            1
          );
        drawBarWidgetSemicircleDotImageToImageResultTwo =
          UIService.drawBarWidgetSemicircleDotImageToImageResult(
            Math.round(dotImageWidth),
            "horizontal",
            2
          );
      } else if (type == "ver") {
        // 垂直
        drawBarWidgetSemicircleDotImageToImageResultOne =
          UIService.drawBarWidgetSemicircleDotImageToImageResult(
            Math.round(dotImageWidth),
            "vertical",
            1
          );
        drawBarWidgetSemicircleDotImageToImageResultTwo =
          UIService.drawBarWidgetSemicircleDotImageToImageResult(
            Math.round(dotImageWidth),
            "vertical",
            2
          );
      }

      let imgPromise = this.control.config.round
        ? [
            // drawBarWidgetImageToImageResult,
            drawBarWidgetWithDotImageToImageResult,
            drawBarWidgetSemicircleDotImageToImageResultOne,
            drawBarWidgetSemicircleDotImageToImageResultTwo,
          ]
        : [drawBarWidgetImageToImageResult];

      Promise.all(imgPromise).then((res) => {
        this.fileList = res.map((el) => {
          const _key = "files" + this.$store.state.files.index;
          this.$store.dispatch("addFiles", { [_key]: el.base64 });
          delete el.base64;
          return {
            ...el,
            id: _key,
            srcKey: _key,
            name: _key,
          };
        });
        this.copyControl.custom.forEach((el) => {
          el.imgs = this.fileList;
        });
        this.control.custom.forEach((el) => {
          this.$store.dispatch("setProcessFiles", {
            [el.id]: this.fileList,
          });
        });
        this.$store.dispatch("createProject", {
          resSize: UIService.countZipSize(this.$store.state),
        });
      });
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.init();
    });
  },
};
</script>

<style lang="scss" scoped>
.progressBar {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>


// WEBPACK FOOTER //
// src/components/watch/HtProgressBar.vue