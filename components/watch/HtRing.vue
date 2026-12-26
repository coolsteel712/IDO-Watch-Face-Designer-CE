<template>
  <div class="ring" :id="id" v-resize="resize"></div>
</template>
<script>
import * as echarts from "echarts";
import UIService from "@/service/UIService";
import ProtocolUtil from "@/utils/ProtocolUtil";

export default {
  name: "HtRing",
  data() {
    return {
      copyControl: null,
      id: "ring_" + Math.random(),
      chart: null,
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
      this.copyControl = JSON.parse(JSON.stringify(this.control));
      if (this.fileList.length) {
        this.fileList.forEach((el) => {
          this.$store.dispatch("addFiles", { [el.id]: "" });
        });
      }
      this.draw();
      if (this.chart) {
        this.chart.dispose();
      }
      this.chart = echarts.init(document.getElementById(this.id));
      let dataValue = Math.abs(
        this.control.config.endangle - this.control.config.startangle
      );
      let radiusBar =
        100 -
        ((this.control.config.barWidth * 2) /
          (Math.round(this.control.config.w) + 2)) *
          100;

      // 顺时针、逆时针
      let SdataValue0 = dataValue * this.control.config.yl * 0.01;
      let NdataValue1 = 360 - dataValue * this.control.config.yl * 0.01;

      let direction = this.control.config.direction;
      let clockwise =
        this.control.config.endangle - this.control.config.startangle > 0;
      // lvgl项目新增进度条方向
      if (this.$store.state.isLvgl) {
        if (direction === 0) {
          clockwise = true;
        } else if (direction === 1) {
          clockwise = false;
        }
      }

      // 绘制图表
      let opt = {
        grid: {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        },
        series: [
          {
            name: "pie",
            type: "pie",
            radius: ["100%", radiusBar + "%"],
            avoidLabelOverlap: false,
            hoverAnimation: false,
            silent: true,
            clockwise: clockwise,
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
            radius: ["100%", radiusBar + "%"],
            avoidLabelOverlap: false,
            hoverAnimation: false,
            silent: true,
            clockwise: clockwise,
            itemStyle: {
              borderRadius: this.control.config.round ? 50 : 0,
            },
            startAngle: 90 - this.control.config.startangle,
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
                  color: this.control.config.barColor,
                  opacity:this.control.config.bg_opa / 100,
                  borderWidth: 15,
                },
              },
              {
                value: 360 - dataValue,
                name: "Direct",
                itemStyle: { color: "transparent" },
              },
            ],
          },
          {
            name: "pie",
            type: "pie",
            radius: ["100%", radiusBar + "%"],
            avoidLabelOverlap: false,
            hoverAnimation: false,
            silent: true,
            clockwise: clockwise,
            itemStyle: {
              borderRadius: this.control.config.round ? 50 : 0,
            },
            startAngle: 90 - this.control.config.startangle,
            label: {
              show: false,
              position: "center",
            },
            labelLine: {
              show: false,
            },
            data: [
              {
                value: SdataValue0,
                name: "Search Engine",
                itemStyle: {
                  color: this.control.config.change_color0 && this.control.config.change_color1 ? new echarts.graphic.LinearGradient(0, 0, 1, 1, [
            { offset: 0, color: this.control.config.change_color0 },  // 渐变起始颜色
            { offset: 1, color: this.control.config.change_color1 }   // 渐变结束颜色
          ]) : this.control.config.barValueColor,
                  opacity:this.control.config.fg_opa / 100,
                  borderWidth: 15,
                },
              },
              {
                value: NdataValue1,
                name: "Direct",
                itemStyle: {
                  color: "transparent",
                },
              },
            ],
          },
        ],
      };
      if (
        this.project.watchInfo.projectType == 3 &&
        this.control.config.dataType == "battery"
      ) {
        if(!this.control.config.zone){
          this.control.config.zone = [
              {
                zone_num:1,
                start:0,
                end:100,
                zone_color:'#FF0000',
              }
            ]
        }
        let color = "";
        for (let i = 0; i < this.control.config.zone.length; i++) {
          const el = this.control.config.zone[i];
          if (this.control.config.yl < el.end) {
            color = el.zone_color;
            break;
          }
        }
        opt.series = [
          {
            name: "pie",
            type: "pie",
            radius: ["100%", radiusBar + "%"],
            avoidLabelOverlap: false,
            hoverAnimation: false,
            silent: true,
            clockwise: clockwise,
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
            radius: ["100%", radiusBar + "%"],
            avoidLabelOverlap: false,
            hoverAnimation: false,
            silent: true,
            clockwise: clockwise,
            itemStyle: {
              borderRadius: this.control.config.round ? 50 : 0,
            },
            startAngle: 90 - this.control.config.startangle,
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
                  color: this.control.config.barColor,
                  borderWidth: 15,
                  opacity:this.control.config.bg_opa / 100,
                },
              },
              {
                value: 360 - dataValue,
                name: "Direct",
                itemStyle: { color: "transparent" },
              },
            ],
          },
          {
            name: "pie",
            type: "pie",
            radius: ["100%", radiusBar + "%"],
            avoidLabelOverlap: false,
            hoverAnimation: false,
            silent: true,
            clockwise: clockwise,
            itemStyle: {
              borderRadius: this.control.config.round ? 50 : 0,
            },
            startAngle: 90 - this.control.config.startangle,
            label: {
              show: false,
              position: "center",
            },
            labelLine: {
              show: false,
            },
            data: [
              {
                value: SdataValue0,
                name: "Search Engine",
                itemStyle: {
                  color: color,
                  opacity:this.control.config.fg_opa / 100,
                  borderWidth: 15,
                },
              },
              {
                value: NdataValue1,
                name: "Direct",
                itemStyle: {
                  color: "transparent",
                },
              },
            ],
          },
        ];
      }
      this.chart.setOption(opt);
    },
    draw() {
      let drawRingWidgetImageToImageResult =
        UIService.getDrawRingWidgetImageToImageResult(
          //20220531 环形进度生成图片实际宽高需要减去边框
          Math.round(this.control.config.w - 2),
          Math.round(this.control.config.barWidth)
        );

      let imgPromise = [drawRingWidgetImageToImageResult];
      let barColor = this.control.config.barColor;
      let round = this.control.config.round;
      if (round) {
        let drawRingWidgetDotImageToImageResult =
          UIService.getDrawRingWidgetDotImageToImageResult(
            Math.round(this.control.config.barWidth)
          );
        imgPromise.push(drawRingWidgetDotImageToImageResult);
      }
      if (
        barColor &&
        this.control.config.endangle - this.control.config.startangle < 360
      ) {
        let drawRingWidgetBGImageToImageResult =
          UIService.getDrawRingWidgetBGImageToImageResult(
            //20220531 环形进度生成图片实际宽高需要减去边框
            Math.round(this.control.config.w - 2),
            Math.round(this.control.config.barWidth),
            round,
            this.control.config.startangle,
            this.control.config.endangle
          );
        imgPromise.push(drawRingWidgetBGImageToImageResult);
      }
      /*
      let drawRingWidgetDotImageToImageResult =
        UIService.getDrawRingWidgetDotImageToImageResult(
          Math.round(this.control.config.barWidth)
        );

      let imgPromise = this.control.config.round
        ? [
            drawRingWidgetImageToImageResult,
            drawRingWidgetDotImageToImageResult,
          ]
        : [drawRingWidgetImageToImageResult];
      */
      Promise.all(imgPromise).then((res) => {
        // let imgList = JSON.parse(JSON.stringify(res));
        // if(barColor && this.control.config.endangle - this.control.config.startangle >= 360){
        //   // 如果圆环大于等于360度直接复用前景图
        //   imgList.push(JSON.parse(JSON.stringify(imgList[0])));
        // };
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
.ring {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>



// WEBPACK FOOTER //
// src/components/watch/HtRing.vue