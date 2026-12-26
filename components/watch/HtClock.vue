<template>
  <div class="ht-clock" :ref="'htBox_' + copyControl.id" v-if="copyControl">
    <div v-for="(item, index) in copyControl[copyControl.active]" :key="'_' + index" v-show="item.show && !activation" @click.stop="openDrag(index)"
      style="position: absolute; border: 0px solid transparent" :style="{
        'left': item.config.x + 'px',
        'top': item.config.y + 'px',
        'width': item.config.w + 'px',
        'height': item.config.h + 'px',
        'line-height':item.config.h + 'px',
        'text-align':copyControl.config.align,
        'background-color':copyControl.config.fgrender,
      }">
      <span v-if="item.numImgs && item.numImgs.length == 0" :style="{
        'font-size': copyControl.config.fontSize + 'px',
        'font-weight':copyControl.config.fontWeight,
        'color': control.config.fgcolor.replace('0x', '#') || '#fff',
        'font-family':copyControl.config.fontFamily,
        'letter-spacing':copyControl.config.letterSpacing + 'px',
      }">{{ item.value }}</span>
      <template v-else>
        <img v-for="(src, _src) in item.numImgs" :src="$store.state.files[src]" alt="" :key="'_' + _src" />
      </template>
    </div>
    <div :ref="'box_' + copyControl.id" style="position: relative; width: 100%; height: 100%" v-if="activation">
      <customer-drag v-for="(item, index) in copyControl[copyControl.active]" :key="item.id" :x="Math.round(item.config.x)" :y="Math.round(item.config.y)"
        :w="Math.round(item.config.w)" :h="Math.round(item.config.h)" :z="index" :parentW="copyControl.config.w" :parentH="copyControl.config.h" :minHeight="32"
        v-show="item.show" @refLineParams="getRefLineParams" @dragstop="(...params) => changeControl({ params, index })"
        @resizestop="(...params) => changeControl({ params, index })" @activated="() => selectSubcomponents(index)" :parent="false" :id="item.id" :isPreview="isPreview"
        :active="checkedChildLayer.includes(item.id) && !isPreview" class="customer-drag-item child-drag" :class="{
          hover: edit.id == copyControl.id && !isPreview,
          childCheck: checkedChildLayer.includes(item.id) && !isPreview,
        }" :handles="
          checkedChildLayer.includes(item.id) && copyControl.select == index
            ? ['mr', 'br', 'bm']
            : []
        ">
        <div :style="{
            'height': item.config.h + 'px',
            'line-height':item.config.h + 'px',
            'text-align':item.config.h + 'px',
            'textAlign':copyControl.config.align,
            'background-color':copyControl.config.fgrender,
          }">
          <span v-if="item.numImgs && item.numImgs.length == 0" :style="{
            'font-size': copyControl.config.fontSize + 'px',
            'color': control.config.fgcolor.replace('0x', '#') || '#fff',
            'font-weight':copyControl.config.fontWeight,
            'font-family':copyControl.config.fontFamily,
            'letter-spacing':copyControl.config.letterSpacing + 'px',
            }">{{ item.value }}</span>
          <template v-else>
            <img v-for="(src, index) in item.numImgs" :src="$store.state.files[src]" alt="" :key="index" />
          </template>
        </div>
      </customer-drag>

      <!--辅助线-->
      <span class="ref-line v-line" v-for="(item, index) in vLine" :key="'vLine' + index" v-show="item.display" :style="{
          left: item.position,
          top: item.origin,
          height: item.lineLength,
        }">
      </span>
      <span class="ref-line h-line" v-for="(item, index) in hLine" :key="'hLine' + index" v-show="item.display" :style="{
          top: item.position,
          left: item.origin,
          width: item.lineLength,
        }">
      </span>
      <!--辅助线END-->
    </div>
  </div>
</template>
<script>
import moment from "moment";
import CustomerDrag from "@/components/common/CustomerDrag.vue";
import UIService from "@/service/UIService";
export default {
  name: "HtClock",
  components: { CustomerDrag },
  data() {
    return {
      timer: null,
      copyControl: null,
      vLine: [],
      hLine: [],
      activation: false,
    };
  },
  watch: {
    control: function (val) {
      this.init();
    },
    edit: function () {
      this.activation = this.edit.id == this.control.id;
    },
    playing: function (val) {
      if (val) {
        this.timer = setInterval(() => {
          if (!this.preview) {
            clearInterval(this.timer);
            this.timer = null;
          } else {
            this.init();
          }
        }, 1000);
      } else {
        clearInterval(this.timer);
        this.timer = null;
      }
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
    preview() {
      return this.$store.state.preview;
    },
    project() {
      return this.$store.state.project;
    },
  },
  props: {
    control: {
      type: Object,
      default: () => {
        return {};
      },
    },
    playing: {
      type: Boolean,
      default: false,
    },
    isPreview: {
      type: Boolean,
      default: false,
    },
  },
  created() {
    if (this.playing) {
      this.init();
      this.timer = setInterval(() => {
        if (!this.preview) {
          clearInterval(this.timer);
          this.timer = null;
        } else {
          this.init();
        }
      }, 1000);
    } else {
      this.init();
    }
  },
  methods: {
    openDrag(index) {
      // this.selectSubcomponents(index);
      this.activation = true;
    },
    // 辅助线回调事件
    getRefLineParams(params) {
      const { vLine, hLine } = params;
      this.vLine = vLine;
      this.hLine = hLine;
    },
    selectSubcomponents(index) {
      const subLayer = this.copyControl[this.copyControl.active][index];
      let checkedChildLayer = [...this.checkedChildLayer];
      if (this.pressing) {
        if (checkedChildLayer.length) {
          if (checkedChildLayer[0].indexOf(this.copyControl.id) != -1) {
            if (checkedChildLayer.includes(subLayer.id)) {
              checkedChildLayer = checkedChildLayer.filter(
                (el) => el != subLayer.id
              );
            } else {
              checkedChildLayer.push(subLayer.id);
            }
          } else {
            checkedChildLayer = [subLayer.id];
          }
        } else {
          checkedChildLayer.push(subLayer.id);
        }
      } else {
        checkedChildLayer = [subLayer.id];
      }
      this.$store.dispatch("setCheckedLayer", []);
      this.$store.dispatch("setCheckedChildLayer", checkedChildLayer);
      if (
        this.copyControl.select != index ||
        this.edit.id != this.copyControl.id
      ) {
        this.copyControl.select = index;
        // this.$store.dispatch("changeLayer", this.copyControl);
        this.$store.dispatch("changeEdit", this.copyControl);
      } else {
        this.copyControl.select = index;
      }
    },

    changeControl({ params, index }) {
      if (this.judeControl({ params, index })) return;
      let copyControl = JSON.parse(JSON.stringify(this.copyControl));
      const [left, top, width, height] = params;
      let childArry = [];
      copyControl[copyControl.active].forEach((el, _el) => {
        if (index == _el) {
          el.config.x = left;
          el.config.y = top;
          el.config.h = height || el.config.h;
          el.config.w = width || el.config.w;
          el.config = this.handelControl(copyControl.config, el.config);
        }
        if (el.show) {
          childArry.push({
            x: Math.round(el.config.x) + Math.round(copyControl.config.x),
            y: Math.round(el.config.y) + Math.round(copyControl.config.y),
            w: el.config.w,
            h: el.config.h,
          });
        }
      });
      const newCountParentXYWH = UIService.countParentXYWH(childArry);

      let statusIndex = 0;
      copyControl[copyControl.active].forEach((el, _el) => {
        if (el.show) {
          el.config = newCountParentXYWH.childs[statusIndex];
          statusIndex += 1;
        }
      });
      copyControl.config.x = newCountParentXYWH.x;
      copyControl.config.y = newCountParentXYWH.y;
      copyControl.config.w = newCountParentXYWH.w;
      copyControl.config.h = newCountParentXYWH.h;
      copyControl.reload = true;
      this.$store.dispatch("changeLayer", copyControl);
      this.$store.dispatch("changeEdit", copyControl);
    },

    judeControl({ params, index }) {
      const [left, top, width, height] = params;
      let status = false;
      this.copyControl[this.copyControl.active].forEach((el, _el) => {
        const config = el.config;
        if (index == _el) {
          status =
            config.x == left &&
            config.y == top &&
            config.h == (height == undefined ? config.h : height) &&
            config.w == (width == undefined ? config.w : width);
        }
      });
      return status;
    },

    // 设置子控件出框回弹
    handelControl(parentConfig, childConfig) {
      let newConfig = { ...childConfig };
      if (
        parentConfig.x + childConfig.x + childConfig.w >
        this.project.watchInfo.resolutionRatioWide
      ) {
        newConfig.x =
          this.project.watchInfo.resolutionRatioWide -
          parentConfig.x -
          childConfig.w;
      }
      if (childConfig.x < 0 && parentConfig.x - Math.abs(childConfig.x) < 0) {
        newConfig.x = 0 - parentConfig.x;
      }

      if (
        parentConfig.y + childConfig.y + childConfig.h >
        this.project.watchInfo.resolutionRatioHigh
      ) {
        newConfig.y =
          this.project.watchInfo.resolutionRatioHigh -
          parentConfig.y -
          childConfig.h;
      }
      if (childConfig.y < 0 && parentConfig.y - Math.abs(childConfig.y) < 0) {
        newConfig.y = 0 - parentConfig.y;
      }

      return newConfig;
    },

    // 获取配置项
    init() {
      let copyControl = JSON.parse(JSON.stringify(this.control));
      if (copyControl.select != null || this.edit.id == copyControl.id) {
        this.activation = true;
      }
      copyControl[copyControl.active] = copyControl[copyControl.active].map(
        (el, index) => {
          let data = {
            ...el,
            ...copyControl.config,
            show: this.getNumStatus(el.type, el.imgs),
            value: this.getLockValue(el.type),
            numImgs:
              el.imgs.length == el.limit
                ? this.getLockImg(this.getLockValue(el.type), el.imgs, el.type)
                : [],
          };
          return data;
        }
      );

      this.copyControl = JSON.parse(JSON.stringify(copyControl));
      this.$forceUpdate();
    },
    getNumStatus(type, imgs) {
      let status = false;
      // status  1=>hh:mm:ss 2=>hh:mm 3=>hh:ss 4=>mm:ss 5=>hh 6=>mm 7=>ss
      switch (type) {
        case "hms":
          status = this.control.config.sjgs == 1;
          break;
        case "time":
          status = this.control.config.sjgs == 2;
          break;
        case "time1":
          status = this.control.config.sjgs == 3;
          break;
        case "hour":
          status = this.control.config.sjgs == 5;
          break;
        case "minute":
          status = this.control.config.sjgs == 6;
          break;
        case "second":
          status = this.control.config.sjgs == 7;
          break;
        case "apm":
          status = this.control.config.sjxx.includes("apm");
          break;
      }
      return status;
    },
    getLockImg(val, img, type) {
      let imgs = [];
      if (type != "hms" && type != "time" && type != "apm") {
        val = val + "";
        val = val.split("");
      }
      if (type == "time" || type == "hms") {
        val = val.split(":");
        val.forEach((el, index) => {
          el = el.split("");
          el.forEach((item) => {
            imgs.push(img[item].srcKey);
          });
          if (!index || (index == 1 && type == "hms")) {
            imgs.push(img[img.length - 1].srcKey);
          }
        });
      } else if (type == "apm") {
        const date = this.playing
          ? moment()
          : this.control.config.yl
          ? moment().format("YYYY-MM-DD ") + this.control.config.yl
          : moment();
        imgs =
          moment(date).format("HH") > 12 ? [img[1].srcKey] : [img[0].srcKey];
      } else {
        val.forEach((el) => {
          imgs.push(img[el].srcKey);
        });
      }
      return imgs;
    },
    getLockValue(type) {
      let value = this.control.config.sjxx.includes("link") ? ":" : "";
      const date = this.playing
        ? moment()
        : this.control.config.yl
        ? moment().format("YYYY-MM-DD ") + this.control.config.yl
        : moment();
      switch (type) {
        case "hms":
          value = this.control.config.sjxx.includes("apm")
            ? moment(date).format("hh:mm:ss")
            : moment(date).format("HH:mm:ss");
          break;
        case "time":
          value = this.control.config.sjxx.includes("apm")
            ? moment(date).format("hh:mm")
            : moment(date).format("HH:mm");
          break;
        case "time1":
          value = this.control.config.sjxx.includes("apm")
            ? moment(date).format("hh mm")
            : moment(date).format("HH mm");
          break;
        case "hour":
          value = this.control.config.sjxx.includes("apm")
            ? moment(date).format("hh")
            : moment(date).format("HH");
          break;
        case "minute":
          value = moment(date).format("mm");
          break;
        case "second":
          value = moment(date).format("ss");
          break;
        case "apm":
          value = this.control.config.sjxx.includes("apm")
            ? moment(date).format("HH") > 12
              ? "PM"
              : "AM"
            : "";
          break;
      }
      if (type == "hour" || type == "minute" || type == "second") {
        if (this.control.config.bit.length != 2) {
          if (this.control.config.bit.includes("hi")) {
            value = value.substring(0, 1);
          }
          if (this.control.config.bit.includes("lo")) {
            value = value.substring(1, 2);
          }
        }
        // if (!this.control.config.bit.length) {
        //   value = "";
        // }
      }
      return value;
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
    clearInterval(this.timer); // 清除定时器
    this.timer = null;
    document.removeEventListener("click", this.eventHandler);
  },
};
</script>
<style lang="scss" scoped>
.ht-clock {
  position: relative;
  width: 100%;
  height: 100%;
  //font-family: "OPPOSans_OS_Medium_1.4";
  .hover {
    border: 0px dashed #eee;
  }
  .childCheck {
    border: 0px solid #02a7f0 !important;
  }
}
</style>



// WEBPACK FOOTER //
// src/components/watch/HtClock.vue