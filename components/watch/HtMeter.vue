<template>
  <div class="meter" :id="id" v-resize="resize"></div>
</template>
<script>
import * as echarts from "echarts";
import UIService from "@/service/UIService";

export default {
  name: "HtMeter",
  data() {
    return {
      copyControl: null,
      id: "meter_" + Math.random(),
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
      // this.chart.resize();
    },
    init() {
      this.copyControl = JSON.parse(JSON.stringify(this.control));
      if (this.fileList.length) {
        this.fileList.forEach((el) => {
          this.$store.dispatch("addFiles", { [el.id]: "" });
        });
      }
      // this.draw();
      if (this.chart) {
        this.chart.dispose();
      }
      this.chart = echarts.init(document.getElementById(this.id));
      let {yl, barColor, barValueColor, round, cnt, arc_width, arc_length, endangle, startangle} = this.control.config

      let dataValue = Math.abs(
        endangle - startangle
      );
      // 顺时针、逆时针
      let SdataValue0 = Math.ceil(cnt * yl * 0.01)
      let NdataValue0 = startangle + Math.round(dataValue * yl * 0.01)

      let direction = this.control.config.direction || 0

      console.log(startangle, NdataValue0, endangle, !direction)
      // 绘制图表
      // let opt = {
      //   grid: {
      //     top: 0,
      //     left: 0,
      //     right: 0,
      //     bottom: 0,
      //   },
      //   series: [
      //     {
      //       name: "pie",
      //       type: "pie",
      //       radius: ["100%", radiusBar + "%"],
      //       avoidLabelOverlap: false,
      //       hoverAnimation: false,
      //       silent: true,
      //       clockwise:
      //         this.control.config.endangle - this.control.config.startangle > 0,
      //       itemStyle: {
      //         borderRadius: 50,
      //       },
      //       label: {
      //         show: false,
      //         position: "center",
      //       },
      //       labelLine: {
      //         show: false,
      //       },
      //       data: [
      //         {
      //           value: 360,
      //           name: "Search Engine",
      //           itemStyle: {
      //             color: "transparent",
      //           },
      //         },
      //       ],
      //     },
      //     {
      //       name: "pie",
      //       type: "pie",
      //       radius: ["100%", radiusBar + "%"],
      //       avoidLabelOverlap: false,
      //       hoverAnimation: false,
      //       silent: true,
      //       clockwise:
      //         this.control.config.endangle - this.control.config.startangle > 0,
      //       itemStyle: {
      //         borderRadius: this.control.config.round ? 50 : 0,
      //       },
      //       startAngle: 90 - this.control.config.startangle,
      //       label: {
      //         show: false,
      //         position: "center",
      //       },
      //       labelLine: {
      //         show: false,
      //       },
      //       data: [
      //         {
      //           value: dataValue,
      //           name: "Search Engine",
      //           itemStyle: {
      //             color: this.control.config.barColor,
      //             borderWidth: 15,
      //           },
      //         },
      //         {
      //           value: 360 - dataValue,
      //           name: "Direct",
      //           itemStyle: { color: "transparent" },
      //         },
      //       ],
      //     },
      //     {
      //       name: "pie",
      //       type: "pie",
      //       radius: ["100%", radiusBar + "%"],
      //       avoidLabelOverlap: false,
      //       hoverAnimation: false,
      //       silent: true,
      //       clockwise:
      //         this.control.config.endangle - this.control.config.startangle > 0,
      //       itemStyle: {
      //         borderRadius: this.control.config.round ? 50 : 0,
      //       },
      //       startAngle: 90 - this.control.config.startangle,
      //       label: {
      //         show: false,
      //         position: "center",
      //       },
      //       labelLine: {
      //         show: false,
      //       },
      //       data:  [
      //         {
      //           value:direction==0? SdataValue0 :NdataValue1,
      //           name: "Search Engine",
      //           itemStyle: {
      //             color: direction==0?this.control.config.barValueColor: 'transparent',
      //             borderWidth: 15,
      //           },
      //         },
      //         {
      //           value: direction==0? NdataValue1 :SdataValue0,
      //           name: "Direct",
      //           itemStyle: { color:direction==0?"transparent":this.control.config.barValueColor },
      //         },
      //       ],
      //     },
      //   ],
      // };

      let opt= {
        grid: {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        },
        series: [
          {
            name: 'minute',
            type: 'gauge',
            center: ['50%', '50%'],
            radius: '100%',
            startAngle: startangle,
            endAngle: NdataValue0,
            z: 2,
            splitNumber: SdataValue0,
            min: 0,
            max: 1,
            clockwise: !direction,
            axisLine: {
              show: false,
              lineStyle:{
                width: 0
              }
            },
            splitLine: {
              show: false
            },
            axisTick: {
              show: true,
              splitNumber:1,
              length: arc_length,
              lineStyle:{
                color: barValueColor,
                width: arc_width,
                cap:round > 0? 'round': 'butt'
              }
            },
            axisLabel: {
              show: false
            },
            pointer: {
              show: false
            },
            anchor: {
              show: false
            },
            detail: {
              show: false
            },
            title: {
              show: false
            },
            data: [{ value: 0 }]
          },
          {
            name: 'minute',
            type: 'gauge',
            center: ['50%', '50%'],
            radius: '100%',
            z: 1,
            startAngle: startangle,
            endAngle: endangle,
            min: 0,
            max: 1,
            splitNumber: cnt,
            clockwise: !direction,
            axisLine: {
              show: false,
              lineStyle:{
                width: 0
              }
            },
            splitLine: {
              show: false
            },
            axisTick: {
              show: true,
              splitNumber:1,
              length: arc_length,
              lineStyle:{
                color: barColor,
                width: arc_width,
                cap:round > 0? 'round': 'butt'
              }
            },
            axisLabel: {
              show: false
            },
            pointer: {
              show: false
            },
            anchor: {
              show: false
            },
            detail: {
              show: false
            },
            title: {
              show: false
            },
            data: [{ value: 0 }]
          }
        ]
      };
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
.meter {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>



// WEBPACK FOOTER //
// src/components/watch/HtMeter.vue