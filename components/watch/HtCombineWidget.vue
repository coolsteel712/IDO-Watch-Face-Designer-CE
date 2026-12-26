<template>
  <div class="ht-data" :ref="'htBox_' + copyControl.id" :style="{'background-color': control.config.bgcolor}" v-if="copyControl">
    <template>
      <div v-for="(item, index) in copyControl[copyControl.active]" :key="'_' + index" v-show="item.show && !activation" @click.stop="openDrag(index)" style="
        position:absolute;
        border:0px solid transparent;
        white-space:nowrap;
        overflow:hidden;
        text-overflow:ellipsis;
      " :style="{
        'color': control.config.fgcolor.replace('0x', '#') || '#fff',
        'left':item.config.x + 'px',
        'top':item.config.y + 'px',
        'width':item.config.w + 'px',
        'height':item.config.h + 'px',
        'line-height':item.config.h + 'px',
        'textAlign':item.type == 'number' ? control.config.align : 'left',
      }">
        <!-- 数值 -->
        <p :style="{
          'width': '100%',
          'height': '100%',
          'display':'flex',
          'justify-content': item.type == 'number' ? control.config.align == 'left'? 'flex-start':control.config.align == 'right'? 'flex-end':'center' : 'center',
          'align-items': 'center',
        }" v-if="index === 1">
          <!-- icon -->
          <template>
            <!-- 图标 -->
            <span :style="{
            'display': 'inline-block',
            'font-size': copyControl.config.fontSize + 'px',
            'font-weight':copyControl.config.fontWeight,
            'color': control.config.fgcolor.replace('0x', '#') || '#fff',
            'font-family':copyControl.config.fontFamily,
            'letter-spacing':copyControl.config.letterSpacing + 'px',
            'margin-right':copyControl.config.icon_num_internal1+'px',
          }" v-if="
                copyControl[copyControl.active][0].imgs.length !=
                copyControl[copyControl.active][0].limit
              ">{{ copyControl.config.icon }}</span>
            <!-- 图标图片 -->
            <template v-else>
              <img :style="{ 'margin-right':copyControl.config.icon_num_internal1+'px'}" v-for="(src, _src) in copyControl[copyControl.active][0].numImgs"
                :key="'b' + _src" :src="$store.state.files[src]" alt="" />
            </template>
          </template>
          <!-- 文字 -->
          <span :style="{
            'font-size': copyControl.config.fontSize + 'px',
            'font-weight':copyControl.config.fontWeight,
            'color': control.config.fgcolor.replace('0x', '#') || '#fff',
            'font-family':copyControl.config.fontFamily,
            'letter-spacing':copyControl.config.letterSpacing + 'px',
            'margin-right':copyControl.config.interval+'px',
          }" v-if="item.numImgs && item.numImgs.length == 0">{{ copyControl.config.yl }}</span>
          <!-- 数值图片 -->
          <template v-else>
            <span :style="{ 'margin-right':copyControl.config.interval+'px','display': 'inline-block','height': '100%'}">
              <img v-for="(src, _src) in item.numImgs" :src="$store.state.files[src]" :key="'a' + _src" alt="" />
            </span>
          </template>
          <!-- 思澈平台有单位，思澈以外的平台没有单位 -->
          <template v-if="project.watchInfo.projectType == 3 && copyControl.config.follow == 1">
            <!-- 单位 -->
            <span :style="{
              'font-size': copyControl.config.fontSize + 'px',
              'font-weight':copyControl.config.fontWeight,
              'color': control.config.fgcolor.replace('0x', '#') || '#fff',
              'font-family':copyControl.config.fontFamily,
              'letter-spacing':copyControl.config.letterSpacing + 'px',
            }" v-if="
              copyControl[copyControl.active][1].imgs.length !=
              copyControl[copyControl.active][1].limit
            ">{{ copyControl.config.unit }}</span>
            <!-- 单位图片 -->
            <template v-else>
              <span :style="{'display': 'inline-block','height': '100%'}">
                <img v-for="(src, _src) in copyControl[copyControl.active][2].numImgs" :key="'b' + _src" v-show="
                (copyControl.config.dataType === 0 && _src == 1) ||
                (copyControl.config.dataType !== 0 && !_src)
              " :src="$store.state.files[src]" alt="" />
              </span>
            </template>
          </template>
        </p>
        <!-- 单位 --><!-- 思澈平台有单位，思澈以外的平台没有单位 -->
        <template v-if="project.watchInfo.projectType == 3 && index == 2 && copyControl.config.follow === '0'">
          <span :style="{
                'font-size': copyControl.config.fontSize + 'px',
                'font-weight':copyControl.config.fontWeight,
                'color': control.config.fgcolor.replace('0x', '#') || '#fff',
                'font-family':copyControl.config.fontFamily,
                'letter-spacing':copyControl.config.letterSpacing + 'px',
          }" v-if="item.numImgs && item.numImgs.length == 0">{{ copyControl.config.unit }}</span>
          <template v-else>
            <span :style="{'display': 'inline-block','height': '100%'}">
              <img style="flex-shrink:0" v-for="(src, _src) in item.numImgs" v-show="!_src" :key="'g' + _src" :src="$store.state.files[src]" alt="" />
            </span>
          </template>
        </template>
      </div>
      <div :ref="'box_' + copyControl.id" style="position: relative; width: 100%; height: 100%" v-if="activation">
        <template v-for="(item, index) in copyControl[copyControl.active]">
          <customer-drag :key="item.id" :x="Math.round(item.config.x)" :y="Math.round(item.config.y)" :w="Math.round(item.config.w)" :h="Math.round(item.config.h)"
            :z="index" :parentW="copyControl.config.w" :parentH="copyControl.config.h" :minHeight="32" v-if="
            item.show &&
            (item.type == 'number' || (item.type == 'units' && copyControl.config.follow === '0'))
          " @refLineParams="getRefLineParams" @dragstop="(...params) => changeControl({ params, index })" @resizestop="(...params) => changeControl({ params, index })"
            @activated="() => selectSubcomponents(index)" :parent="false" :id="item.id" :isPreview="isPreview" :draggable="true"
            :active="checkedChildLayer.includes(item.id) && !isPreview" class="customer-drag-item child-drag" :class="{
            hover: edit.id == copyControl.id && !isPreview,
            childCheck: checkedChildLayer.includes(item.id) && !isPreview,
          }" :handles="
            checkedChildLayer.includes(item.id) && copyControl.select == index
              ? ['mr', 'br', 'bm']
              : []
          ">
            <div :style="{
              'color': control.config.fgcolor,
              'height': item.config.h + 'px',
              'line-height':item.config.h + 'px',
              'textAlign': item.type == 'number' ? control.config.align : 'left',
            }" style="
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            ">
              <!-- 数值 -->
              <p :style="{
                  'display':'flex',
                  'align-items': 'center',
                  'justify-content': item.type == 'number' ? control.config.align == 'left'? 'flex-start':control.config.align == 'right'? 'flex-end':'center' : 'center',
              }" v-if="index == 1">
                <template>
                  <!-- 图标 -->
                  <span :style="{
                  'display': 'inline-block',
                  'font-size': copyControl.config.fontSize + 'px',
                  'font-weight':copyControl.config.fontWeight,
                  'color': control.config.fgcolor.replace('0x', '#') || '#fff',
                  'font-family':copyControl.config.fontFamily,
                  'letter-spacing':copyControl.config.letterSpacing + 'px',
                  'margin-right':copyControl.config.icon_num_internal1+'px',
                }" v-if="
                    copyControl[copyControl.active][0].imgs.length !=
                    copyControl[copyControl.active][0].limit
                  ">{{ copyControl.config.icon }}</span>
                  <!-- 图标图片 -->
                  <template v-else>
                    <img :style="{ 'margin-right':copyControl.config.icon_num_internal1+'px'}" v-for="(src, _src) in copyControl[copyControl.active][0]
                      .numImgs" :key="'f' + _src" v-show="
                      (copyControl.config.dataType === 0 && _src == 1) ||
                      (copyControl.config.dataType !== 0 && !_src)
                    " :src="$store.state.files[src]" alt="" />
                  </template>
                </template>
                <!-- 文字 -->
                <span :style="{
                  'font-size': copyControl.config.fontSize + 'px',
                  'font-weight':copyControl.config.fontWeight,
                  'color': control.config.fgcolor.replace('0x', '#') || '#fff',
                  'font-family':copyControl.config.fontFamily,
                  'letter-spacing':copyControl.config.letterSpacing + 'px',
                  'margin-right':copyControl.config.interval+'px',
                }" v-if="item.numImgs && item.numImgs.length == 0">{{ copyControl.config.yl }}</span>
                <!-- 文字图片 -->
                <template v-else>
                  <span :style="{ 'margin-right':copyControl.config.interval+'px','display': 'inline-block','height': '100%','flex-shrink':0}">
                    <img v-for="(src, _src) in item.numImgs" :src="$store.state.files[src]" :key="'e' + _src" alt="" />
                  </span>
                </template>
                <template v-if="project.watchInfo.projectType == 3 && copyControl.config.follow == 1">
                  <!-- 单位 -->
                  <span :style="{
                    'font-size': copyControl.config.fontSize + 'px',
                    'font-weight':copyControl.config.fontWeight,
                    'color': control.config.fgcolor.replace('0x', '#') || '#fff',
                    'font-family':copyControl.config.fontFamily,
                    'letter-spacing':copyControl.config.letterSpacing + 'px',
                  }" v-if="
                      copyControl[copyControl.active][1].imgs.length !=
                      copyControl[copyControl.active][1].limit
                    ">{{ copyControl.config.unit }}</span>
                  <!-- 单位图片 -->
                  <template v-else>
                    <span :style="{'display': 'inline-block','height': '100%'}">
                      <img style="flex-shrink:0" v-for="(src, _src) in copyControl[copyControl.active][2]
                      .numImgs" :key="'f' + _src" v-show="
                      (copyControl.config.dataType === 0 && _src == 1) ||
                      (copyControl.config.dataType !== 0 && !_src)
                    " :src="$store.state.files[src]" alt="" />
                    </span>
                  </template>
                </template>
              </p>
            </div>
            <!-- 单位 -->
            <template v-if="project.watchInfo.projectType == 3 && index == 2 && copyControl.config.follow === '0'">
              <span :style="{
                'font-size': copyControl.config.fontSize + 'px',
                'font-weight':copyControl.config.fontWeight,
                'color': control.config.fgcolor.replace('0x', '#') || '#fff',
                'font-family':copyControl.config.fontFamily,
                'letter-spacing':copyControl.config.letterSpacing + 'px',
              }" v-if="item.numImgs && item.numImgs.length == 0">{{ copyControl.config.unit }}</span>
              <template v-else>
                <span :style="{'display': 'inline-block','height': '100%'}">
                  <img style="flex-shrink:0" v-for="(src, _src) in item.numImgs" v-show="!_src" :key="'g' + _src" :src="$store.state.files[src]" alt="" />
                </span>
              </template>
            </template>
          </customer-drag>
        </template>

        <!--辅助线-->
        <span class="ref-line v-line" v-for="(item, index) in vLine" :key="'vLine' + index" v-show="item.display" :style="{
          'left': item.position,
          'top': item.origin,
          'height': item.lineLength,
        }"></span>
        <span class="ref-line h-line" v-for="(item, index) in hLine" :key="'hLine' + index" v-show="item.display" :style="{
          'top': item.position,
          'left': item.origin,
          'width': item.lineLength,
        }" />
        <!--辅助线END-->
      </div>
    </template>

  </div>
</template>
<script>
import CustomerDrag from "@/components/common/CustomerDrag.vue";
import UIService from "@/service/UIService";
export default {
  name: "HtData",
  components: { CustomerDrag },
  data() {
    return {
      subcomponents: {},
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

      copyControl[copyControl.active].map((el, _el) => {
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
      const newCountParentXYWH = UIService.countParentXYWH(
        JSON.parse(JSON.stringify(childArry))
      );

      let statusIndex = 0;
      copyControl[copyControl.active].forEach((el, _el) => {
        if (el.show) {
          el.config = newCountParentXYWH.childs[statusIndex];
          statusIndex += 1;
        }
      });
      if (copyControl.config.dataItem === "weather") {
        let unit_y = copyControl[copyControl.active][0].config.y;
        let num_y = copyControl[copyControl.active][1].config.y;
        if (num_y === unit_y) {
          copyControl.config.layout = 0;
        } else {
          copyControl.config.layout = 1;
        }
      }
      copyControl.config.x = newCountParentXYWH.x;
      copyControl.config.y = newCountParentXYWH.y;
      copyControl.config.w = newCountParentXYWH.w;
      copyControl.config.h = newCountParentXYWH.h;
      copyControl.reload = true;
      // 拖拽和拉伸之后都重新计算宽高
      // let newCopyControl = UIService.calcWAndH(copyControl);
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
    init() {
      let copyControl = JSON.parse(JSON.stringify(this.control));
      if (copyControl.select != null) {
        this.activation = true;
      }
      copyControl.config.yl =
        copyControl.config.dataItem == "distance"
          ? parseFloat(copyControl.config.yl).toFixed(2)
          : copyControl.config.yl;
      copyControl[copyControl.active] = copyControl[copyControl.active].map(
        (el, index) => {
          return {
            ...el,
            numImgs:
              el.imgs.length == el.limit
                ? this.getImg(
                    copyControl.config.yl,
                    el.imgs,
                    el.type,
                    copyControl.config.dataType,
                    copyControl.config.dataItem
                  )
                : [],
          };
        }
      );
      this.copyControl = { ...copyControl };
    },
    getImg(val, img, type, dataType, dataItem) {
      val = val + "";
      val = val.split("");
      let imgs = [];
      if (type == "number") {
        val.forEach((el, _el) => {
          if (el == ".") {
            imgs.push(img[10].srcKey);
          } else {
            imgs.push(img[parseInt(el)].srcKey);
          }
        });
      } else {
        imgs = img.map((el) => el.srcKey);
      }
      return imgs;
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
.ht-data {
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
// src/components/watch/HtCombineWidget.vue