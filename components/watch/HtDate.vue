<template>
  <div class="ht-date" :ref="'htBox_' + copyControl.id" v-if="copyControl">
    <div v-for="(item, index) in copyControl[copyControl.active]" :key="'_' + index" v-show="item.show && !activation" @click.stop="openDrag(index)"
      style="position: absolute; border: 0px solid transparent" :style="{
        'color': control.config.fgcolor.replace('0x', '#') || '#fff',
        'left':Number(item.config.x) + 'px',
        'top': item.config.y + 'px',
        'width': item.config.w + 'px',
        'height': item.config.h + 'px',
        'line-height':item.config.h + 'px',
        'textAlign':copyControl.config.align,
        'background-color':copyControl.config.fgrender,
      }">
      <span v-if="item.numImgs && item.numImgs.length == 0" :style="{
        'font-size': copyControl.config.fontSize + 'px',
        'font-weight':copyControl.config.fontWeight,
        'color': control.config.fgcolor.replace('0x', '#') || '#fff',
        'font-family':copyControl.config.fontFamily,
        'letter-spacing':copyControl.config.letterSpacing + 'px',
      }">{{
          item.type == "week"
            ? changeWeek(item, item.value)
            : item.type == "month"
            ? changeMonth(item, item.value)
            :  item.type == "combine_widget_yue"
            ? changeMonth(item, item.value) 
            : item.value
        }}</span>
      <template v-else>
        <img v-for="(src, index) in item.numImgs" :src="$store.state.files[src]" alt="" :key="index" />
      </template>
    </div>
    <div :ref="'box_' + copyControl.id" style="position: relative; width: 100%; height: 100%" v-if="activation">
      <customer-drag v-for="(item, index) in copyControl[copyControl.active]" :key="item.id" :x="Math.round(Number(item.config.x))" :y="Math.round(item.config.y)"
        :w="Math.round(item.config.w)" :h="Math.round(item.config.h)" :z="index" :parentW="copyControl.config.w" :parentH="copyControl.config.h" :minHeight="32"
        v-show="item.show" @refLineParams="getRefLineParams" @dragstop="(...params) => changeControl({ params, index })"
        @resizestop="(...params) => changeControl({ params, index })" @activated="() => selectSubcomponents(index)" :isPreview="isPreview" :parent="false" :id="item.id"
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
            'color': control.config.fgcolor.replace('0x', '#') || '#fff',
            'line-height':item.config.h + 'px',
            'textAlign':copyControl.config.align,
            'background-color':copyControl.config.fgrender,
          }">
          <span v-if="item.numImgs && item.numImgs.length == 0" :style="{
            'font-size': copyControl.config.fontSize + 'px',
            'color': control.config.fgcolor.replace('0x', '#') || '#fff',
            'font-weight':copyControl.config.fontWeight,
            'font-family':copyControl.config.fontFamily,
            'letter-spacing':copyControl.config.letterSpacing + 'px',
            }">{{
              item.type == "week"
                ? changeWeek(item, item.value)
                : item.type == "month"
                ? changeMonth(item, item.value)
                :  item.type == "combine_widget_yue"
                ? changeMonth(item, item.value) 
                : item.value
            }}</span>
          <template v-else>
            <img v-for="(src, index) in item.numImgs" :src="$store.state.files[src]" alt="" :key="index" />
          </template>
        </div>
      </customer-drag>

      <!--辅助线-->
      <span class="ref-line v-line" v-for="(item, index) in vLine" :key="'vLine' + index" v-show="item.display" :style="{
          'left': item.position,
          'top': item.origin,
          'height': item.lineLength,
        }" />
      <span class="ref-line h-line" v-for="(item, index) in hLine" :key="'hLine' + index" v-show="item.display" :style="{
          'top': item.position,
          'left': item.origin,
          'width': item.lineLength,
        }" />
      <!--辅助线END-->
    </div>
  </div>
</template>
<script>
import moment from "moment";
import CustomerDrag from "@/components/common/CustomerDrag.vue";
import UIService from "@/service/UIService";
export default {
  name: "HtDate",
  components: { CustomerDrag },
  data() {
    return {
      copyControl: null,
      vLine: [],
      hLine: [],
      activation: false,
    };
  },
  watch: {
    edit: function () {
      this.activation = this.edit.id == this.control.id;
    },
    control: function (val) {
      this.init();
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
    isPreview: {
      type: Boolean,
      default: false,
    },
  },
  created() {
    this.init();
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
            show: this.getNumStatus(el.type, el.imgs, el),
            value: this.getLockValue(el.type, el.name),
            numImgs:
              el.show && el.imgs.length == el.limit
                ? this.getLockImg(this.getLockValue(el.type), el.imgs, el.type)
                : [],
          };
          return data;
        }
      );
      this.copyControl = JSON.parse(JSON.stringify(copyControl));
      this.$forceUpdate();
    },

    changeMonth(item, val) {
      if (this.$store.state.isLvgl) {
        let Val = Math.round(val);
        const JAN = [
          "JAN",
          "FEB",
          "MAR",
          "APR",
          "MAY",
          "JUN",
          "JUL",
          "AUG",
          "SEP",
          "OCT",
          "NOV",
          "DEC",
        ];
        const jan = [
          "jan",
          "feb",
          "mar",
          "apr",
          "may",
          "jun",
          "jul",
          "aug",
          "sep",
          "oct",
          "nov",
          "dec",
        ];
        const january = [
          "january",
          "february",
          "march",
          "april",
          "may",
          "june",
          "july",
          "august",
          "september",
          "october",
          "november",
          "december",
        ];
        const January = [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
          "September",
          "October",
          "November",
          "December",
        ];
        const JANUARY = [
          "JANUARY",
          "FEBRUARY",
          "MARCH",
          "APRIL",
          "MAY",
          "JUNE",
          "JULY",
          "AUGUST",
          "SEPTMEMBER",
          "OCTOBER",
          "NOVEMBER",
          "DECEMBER",
        ];
        const Jan = [
          "jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];
        switch (item.dmonth) {
          case "0":
            val = JAN[Val];
            break;
          case "1":
            val = jan[Val];
            break;
          case "2":
            val = january[Val];
            break;
          case "3":
            val = January[Val];
            break;
          case "4":
            val = JANUARY[Val];
            break;
          case "5":
            val = Jan[Val];
            break;
        }
        return val;
      } else {
        val = Math.round(val);
        const JAN = [
          "JAN",
          "FEB",
          "MAR",
          "APR",
          "MAY",
          "JUN",
          "JUL",
          "AUG",
          "SEP",
          "OCT",
          "NOV",
          "DEC",
        ];
        return JAN[val];
      }
    },
    changeWeek(item, val) {
      if (item.type == "week") {
        val = Math.round(val);
        const MON = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
        const mon = ["sun", "mon", "tue", "wed", "thu", "fri", "ast"];
        const monday = [
          "sunday",
          "monday",
          "tuesday",
          "wednesday",
          "thursday",
          "friday",
          "saturday",
        ];
        const Monday = [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ];
        const MONDAY = [
          "SUNDAY",
          "MONDAY",
          "TUESDAY",
          "WEDNESDAY",
          "THURSDAY",
          "FRIDAY",
          "SATURDAY",
        ];
        const Mon = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        switch (item.sqxx) {
          case "0":
            val = MON[val];
            break;
          case "1":
            val = mon[val];
            break;
          case "2":
            val = monday[val];
            break;
          case "3":
            val = Monday[val];
            break;
          case "4":
            val = MONDAY[val];
            break;
          case "5":
            val = Mon[val];
            break;
        }
      }
      return val;
    },
    getNumStatus(type, imgs, el) {
      let status = false;
      switch (type) {
        case "date":
          if (
            this.control.config.sjgs === "0" &&
            el.name == this.$t("watchConfig.yueri")
          ) {
            status = true;
          }
          if (
            this.control.config.sjgs == 1 &&
            el.name == this.$t("watchConfig.riyue")
          ) {
            status = true;
          }
          break;
        case "year":
          status = this.control.config.sjgs == 2;
          break;
        case "yy":
          status = this.control.config.sjgs == 7;
          break;
        case "month":
          status = this.control.config.sjgs == 3;
          break;
        case "day":
          status = this.control.config.sjgs == 4;
          break;
        case "combine_widget_yue":
          status = this.control.config.sjgs == 6;
          break;
        case "combine_widget_ri":
          status = this.control.config.sjgs == 6;
          break;
        case "week":
          status = this.control.config.week;
          break;
      }
      return status;
    },
    getLockImg(val, img, type) {
      let imgs = [];
      if (type)
        if (type == "date") {
          val = val.split("/");
          val.forEach((el, index) => {
            el = el.split("");
            el.forEach((item) => {
              imgs.push(img[Math.round(item)].srcKey);
            });
            if (!index) {
              imgs.push(img[img.length - 1].srcKey);
            }
          });
        } else if (
          type == "year" ||
          type == "yy" ||
          type == "day" ||
          type == "combine_widget_yue" ||
          type == "combine_widget_ri"
        ) {
          val = val.split("");
          val.forEach((el, index) => {
            imgs.push(img[Math.round(el)].srcKey);
          });
        } else if (type == "month") {
          imgs.push(img[Math.round(val) - 1].srcKey);
        } else {
          imgs.push(img[Math.round(val)].srcKey);
        }
      return imgs;
    },
    getLockValue(type, name) {
      let value = this.control.config.sjxx ? "-" : "";
      const date = this.control.config.yl || moment();
      switch (type) {
        case "date":
          if (this.control.config.sjgs === "0") {
            value = moment(date).format("MM/DD");
          } else {
            value = moment(date).format("DD/MM");
          }
          break;
        case "year":
          value = moment(date).format("YYYY");
          break;
        case "yy":
          value = moment(date).format("YY");
          break;
        case "month":
          value = moment(date).format("MM");
          break;
        case "day":
          value = moment(date).format("DD");
          break;
        case "combine_widget_yue":
          value = moment(date).format("MM");
          break;
        case "combine_widget_ri":
          value = moment(date).format("DD");
          break;
        case "week":
          value = this.control.config.yl ? moment(date).format("e") : 3; //默认显示周三
          break;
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
.ht-date {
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
// src/components/watch/HtDate.vue