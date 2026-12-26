<template>
  <!-- :z="control.lock ? 0 : (control.id == edit.id ? 10001 : 1000 - index)" -->
  <div class="box">
    <!-- 中线辅助线 -->
    <customer-drag style="opacity: 0" :active="false" :x="0" :y="0" :w="project.watchInfo.resolutionRatioWide" :h="project.watchInfo.resolutionRatioHigh" :z="0" :r="0"
      :parentW="project.watchInfo.resolutionRatioWide" :parentH="project.watchInfo.resolutionRatioHigh" :draggable="false" :isRotatable="false" :parent="true"
      :drag-cancel="'.customer-drag-item'" :handles="[]" />
    <!-- :z="control.id == edit.id ? 1001 : 1000 - index" -->
    <template v-for="(control, index) in copyLayer">
      <customer-drag class="parent-drag" :class="{
          hover:
            edit.id == control.id && checkedChildLayer.length && !isPreview,
        }" :key="control.id" v-if="
          control.show &&
          ((control.type != 'clock' &&
            control.type != 'data' &&
            control.type != 'combine_widget' &&
            control.type != 'date') ||
            ((control.type == 'clock' ||
              control.type == 'data' ||
              control.type == 'combine_widget' ||
              control.type == 'date') &&
              !control.reload))
        " @activated="() => activated(control)" :x="Math.round(control.config.x)" :y="Math.round(control.config.y)" :w="Math.round(control.config.w)"
        :h="control.type == 'ring' ? Math.round(control.config.w) : Math.round(control.config.h || 0)" :z="1000 - index" :r="control.config.r" :isPreview="isPreview"
        :checked="
          checkedLayer.includes(control.id) &&
          !isPreview &&
          !playing &&
          !control.lock
        " :parentW="Math.round(project.watchInfo.resolutionRatioWide)" :parentH="Math.round(project.watchInfo.resolutionRatioHigh)"
        @dragstop="(...params) => onDragStop({ params, control })" @resizestop="(...params) => onResizeStop({ params, control })" :draggable="!control.lock"
        :isRotatable="false" :parent="true" :lockAspectRatio="control.type == 'ring' || control.type == 'ring3'" @refLineParams="getRefLineParams"
        :drag-cancel="'.customer-drag-item'" :handles="getHandles(control.type)" :id="control.id" :active="
          edit.id == control.id &&
          !checkedChildLayer.length &&
          !isPreview &&
          !playing
        ">
        <HtPointer style="position: relative" v-if="control.type == 'pointer'" :control="control" :playing="playing" :isPreview="isPreview" />
        <div class="center-red-point" v-if="control.type == 'pointer' && !isPreview"></div>

        <HtScale v-if="control.type == 'scale'" :control="control" />

        <HtClock v-if="control.type == 'clock'" :control="control" :playing="playing" :isPreview="isPreview" />

        <HtImge v-if="control.type == 'image'" :control="control" />

        <HtWeather v-if="control.type == 'weather'" :control="control" />

        <HtDate v-if="control.type == 'date'" :control="control" :isPreview="isPreview" />

        <HtCombineWidget v-if="control.type == 'combine_widget'" :control="control" :isPreview="isPreview" />

        <HtData v-if="control.type == 'data'" :control="control" :isPreview="isPreview" />

        <HtDataPointer v-if="control.type == 'dataPointer'" :control="control" :isPreview="isPreview" />

        <HtCustomProgress v-if="control.type == 'customProgress'" :control="control" />

        <HtAnima v-if="control.type == 'anima'" :control="control" :playing="playing" :isPreview="isPreview" />

        <HtRing v-if="control.type == 'ring'" :control="control" />

        <HtMeter v-if="control.type == 'meter'" :control="control" />

        <HtRing3 v-if="control.type == 'ring3'" :control="control" :isPreview="isPreview" />

        <HtProgressBar v-if="control.type == 'progressbar'" :control="control" />
        <HtStatus v-if="control.type == 'status'" :control="control" />
      </customer-drag>
    </template>

    <!--辅助线-->
    <span class="ref-line v-line" v-for="(item, index) in vLine" :key="'vLine' + index" v-show="item.display" :style="{
        'left': item.position,
        'top': item.origin,
        'height': item.lineLength,
      }" />
    <span class="ref-line h-line" v-for="(item, index) in hLine" :key="'hLine' + index" v-show="item.display"
      :style="{ 'top': item.position, 'left': item.origin, 'width': item.lineLength }" />
    <!--辅助线END-->
  </div>
</template>
<script>
import HtPointer from "@/components/watch/HtPointer.vue";
import HtScale from "@/components/watch/HtScale.vue";
import HtClock from "@/components/watch/HtClock.vue";
import HtImge from "@/components/watch/HtImge.vue";
import HtWeather from "@/components/watch/HtWeather.vue";
import HtDate from "@/components/watch/HtDate.vue";
import HtData from "@/components/watch/HtData.vue";
import HtCombineWidget from "@/components/watch/HtCombineWidget.vue";
import HtDataPointer from "@/components/watch/HtDataPointer.vue";
import CustomerDrag from "@/components/common/CustomerDrag.vue";
import HtCustomProgress from "@/components/watch/HtCustomProgress.vue";
import HtAnima from "@/components/watch/HtAnima.vue";
import HtRing from "@/components/watch/HtRing.vue";
import HtMeter from "@/components/watch/HtMeter.vue";
import HtRing3 from "@/components/watch/HtRing3.vue";
import HtProgressBar from "@/components/watch/HtProgressBar.vue";
import HtStatus from "@/components/watch/HtStatus.vue";
import UIService from "@/service/UIService";

export default {
  name: "HtDrag",
  components: {
    CustomerDrag,
    HtPointer,
    HtDataPointer,
    HtScale,
    HtClock,
    HtImge,
    HtDate,
    HtData,
    HtCombineWidget,
    HtCustomProgress,
    HtAnima,
    HtRing,
    HtMeter,
    HtRing3,
    HtProgressBar,
    HtStatus,
    HtWeather,
  },
  props: {
    isPreview: {
      type: Boolean,
      default: false,
    },
    playing: {
      type: Boolean,
      default: false,
    },
  },

  computed: {
    checkedChildLayer() {
      return this.$store.state.checkedChildLayer;
    },
    checkedLayer() {
      return this.$store.state.checkedLayer;
    },
    pressing() {
      return this.$store.state.pressing;
    },
    edit() {
      return this.$store.state.edit;
    },
    layer() {
      return this.$store.state.isAodDial && this.$store.state.aodDialActive == 2 ? this.$store.state.aodLayer : this.$store.state.layer;
    },
    project() {
      return this.$store.state.project;
    },
  },

  data() {
    return {
      copyLayer: [],
      vLine: [],
      hLine: [],
    };
  },

  watch: {
    layer: function (val) {
      this.copyLayer = JSON.parse(JSON.stringify(val));
      setTimeout(() => {
        this.copyLayer.forEach((el) => {
          if (el.reload) {
            el.reload = false;
          }
        });
      }, 0);
    },
  },

  created() {
    this.copyLayer = JSON.parse(
      JSON.stringify(
        this.layer.map((el) => {
          return {
            ...el,
            reload: false,
          };
        })
      )
    );
  },

  methods: {
    getHandles(type) {
      // return ["tl", "tm", "tr", "mr", "br", "bm", "bl", "ml"]
      let handles = [];
      switch (type) {
        case "pointer":
          handles =
            this.project.watchInfo.projectType == 2
              ? []
              : ["tl", "tm", "tr", "mr", "br", "bm", "bl", "ml"];
          break;
        case "progressbar":
          handles = ["ml", "mr"];
          break;
        case "ring":
          handles = ["tl", "tr", "bl", "br"];
          break;
        case "ring3":
          handles = ["tl", "tr", "bl", "br"];
          break;
        case "clock":
          handles = [];
          break;
        case "date":
          handles = [];
          break;
        case "data":
          handles = [];
          break;
        default:
          handles = ["tl", "tm", "tr", "mr", "br", "bm", "bl", "ml"];
          break;
      }
      return handles;
    },
    // 辅助线回调事件
    getRefLineParams(params) {
      const { vLine, hLine } = params;
      this.vLine = vLine;
      this.hLine = hLine;
    },
    onDragStop({ params, control }) {
      const [left, top] = params;
      const { x, y, w, h } = control.config;
      if (x !== left || y !== top) {
        this.changeControl({ left, top, width: w, height: h, control });
      }
    },
    onResizeStop({ params, control }) {
      const [left, top, width, height] = params;
      const { x, y, w, h } = control.config;
      if (x !== left || y !== top || w !== width || h !== height) {
        this.changeControl({
          left,
          top,
          width: width || w,
          height: height || h,
          control,
        });
      }
    },
    changeControl({ left, top, width, height, control }) {
      const newControl = JSON.parse(JSON.stringify(control));
      if (
        newControl.config.x == left &&
        newControl.config.y == top &&
        newControl.config.w == width &&
        newControl.config.h == height
      )
        return;
      newControl.config.x = Math.round(left < 0 ? 0 : left);
      newControl.config.y = Math.round(top < 0 ? 0 : top);
      newControl.config.w = Math.round(width || 32);
      newControl.config.h = Math.round(height || 32);

      // 指针特殊处理 坐标必须为偶数
      if (newControl.type == "pointer") {
        newControl.config.w =
          newControl.config.w % 2 != 0
            ? Math.round(newControl.config.w) + 1
            : newControl.config.w;
        newControl.config.h =
          newControl.config.h % 2 != 0
            ? Math.round(newControl.config.h) + 1
            : newControl.config.h;
        newControl[newControl.active].forEach((el) => {
          el.config.rx = Math.round(newControl.config.w / 2);
          el.config.ry = Math.round(newControl.config.h / 2);
        });
      }
      // 特殊处理 线形 三环必须是偶数
      if (newControl.type == "ring3" || newControl.type == "progressbar") {
        newControl.config.w =
          newControl.config.w % 2 != 0
            ? newControl.config.w + 1
            : newControl.config.w;
        newControl.config.h =
          newControl.config.h % 2 != 0
            ? newControl.config.h + 1
            : newControl.config.h;
      }
      // 特殊处理 圆环 必须是偶数
      if (newControl.type == "ring") {
        newControl.config.w =
          newControl.config.w % 2 != 0
            ? newControl.config.w + 1
            : newControl.config.w;
      }

      // 拖拽和拉伸之后都重新计算宽高
      let calcAfterNewControl = UIService.calcWAndH(
        JSON.parse(JSON.stringify(newControl))
      );
      this.$store.dispatch("changeLayer", calcAfterNewControl);
      this.$store.dispatch("changeEdit", calcAfterNewControl);
    },
    // 切换选中的控件
    activated(control) {
      if (control.lock) return;
      if (!this.pressing && control.id == this.edit.id) {
        control.select = null;
        this.$store.dispatch("setCheckedLayer", [control.id]);
        this.$store.dispatch("setCheckedChildLayer", []);
        return;
      }
      if (this.pressing) {
        let checkedLayer = [...this.checkedLayer];
        if (this.checkedLayer.includes(control.id)) {
          checkedLayer = checkedLayer.filter((el) => el != control.id);
        } else {
          checkedLayer.push(control.id);
        }
        this.$store.dispatch("setCheckedLayer", checkedLayer);
        if (!this.edit.id) {
          this.$store.dispatch("changeEdit", control);
        }
      } else {
        control.select = null;
        this.$store.dispatch("setCheckedLayer", [control.id]);
        this.$store.dispatch("changeEdit", control);
      }
      this.$store.dispatch("setCheckedChildLayer", []);
    },
  },
};
</script>

<style lang="scss" scoped>
.box {
  height: 100%;
}
.center-red-point {
  background: #ff0000;
  width: 2px;
  height: 2px;
  position: absolute;
  top: calc(50% - 1px);
  left: calc(50% - 1px);
  border-radius: 50%;
}
.stock {
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: 1;
  top: 0;
}
.hover {
  border: 0px dashed #02a7f0 !important;
}
</style>



// WEBPACK FOOTER //
// src/components/common/HtDrag.vue