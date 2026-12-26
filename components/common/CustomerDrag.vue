<template>
  <vue-draggable-resizable :class="{
      currentChecked: edit.id == id && !isPreview,
      checked:
        !isPreview &&
        (checkedLayer.includes(id) || checkedChildLayer.includes(id)),
    }" :snap="true" :snapTolerance="1" :x="x" :y="y" :w="w" :h="h" :z="z" :r="r" :minWidth="0" :minHeight="0" :maxWidth="project.watchInfo.resolutionRatioWide"
    :maxHeight="project.watchInfo.resolutionRatioHigh" :active="active" :handles="handles" :lockAspectRatio="lockAspectRatio" class="vdr-item" v-bind="$attrs"
    @dragging="dragging" @dragstop="dragstop" @resizing="resizing" @resizestop="resizestop" @activated="activated" @deactivated="deactivated"
    @refLineParams="refLineParams">
    <!-- v-on="$listeners" -->
    <slot />
    <!-- <template v-if="checked && guide"> -->
    <template v-if="
        !isPreview &&
        guide &&
        (checkedLayer.includes(id) ||
          checkedChildLayer.includes(id) ||
          (checkedChildLayer.length == 1 &&
            checkedChildLayer[0].indexOf(id) != -1))
      ">
      <span class="line v-line" :style="{
          right: '100%',
          width: `${leftLineSize}px`,
          top: `${Math.round(rect.height / 2 + 2)}px`,
        }">
        <span>{{ Math.round(leftLineSize) }}</span>
      </span>
      <span class="line v-line" :style="{
          left: '100%',
          width: `${rightLineSize}px`,
          top: `${Math.round(rect.height / 2 + 2)}px`,
        }">
        <span>{{ Math.round(rightLineSize) }}</span>
      </span>
      <span class="line h-line" :style="{
          left: `${Math.round(rect.width / 2 + 2)}px`,
          height: `${topLineSize}px`,
          bottom: '100%',
        }">
        <span>{{ Math.round(topLineSize) }}</span>
      </span>
      <span class="line h-line" :style="{
          left: `${Math.round(rect.width / 2 + 2)}px`,
          height: `${bottomLineSize}px`,
          top: '100%',
        }">
        <span>{{ Math.round(bottomLineSize) }}</span>
      </span>
    </template>
    <!-- 选中2个时，显示他们之间的距离 -->
    <template v-if="!isPreview && checkedLayer.length == 2 && id == checkedLayer[0]">
      <span class="line v-line" :style="{
          right: '100%',
          width: `${leftLineToLineSize}px`,
          top: `${Math.round(rect.height / 2 + 2)}px`,
        }">
        <span>{{ Math.round(leftLineToLineSize) }}</span>
      </span>
      <span class="line v-line" :style="{
          left: '100%',
          width: `${rightLineToLineSize}px`,
          top: `${Math.round(rect.height / 2 + 2)}px`,
        }">
        <span>{{ Math.round(rightLineToLineSize) }}</span>
      </span>
      <span class="line h-line" :style="{
          left: `${Math.round(rect.width / 2 + 2)}px`,
          height: `${topLineToLineSize}px`,
          bottom: '100%',
        }">
        <span>{{ Math.round(topLineToLineSize) }}</span>
      </span>
      <span class="line h-line" :style="{
          left: `${Math.round(rect.width / 2 + 2)}px`,
          height: `${bottomLineToLineSize}px`,
          top: '100%',
        }">
        <span>{{ Math.round(bottomLineToLineSize) }}</span>
      </span>
    </template>
    <!-- 选中的控件宽高-注释掉 -->
    <!-- <template
      v-if="
        !isPreview &&
        guide &&
        (checkedLayer.includes(id) || checkedChildLayer.includes(id))
      "
    >
      <span class="size-box">{{ rect.width }}*{{ rect.height }}</span>
    </template> -->
  </vue-draggable-resizable>
</template>

<script>
// import VueDraggableResizable from "vue-draggable-resizable-gorkys";
import VueDraggableResizable from "@/components/vueDraggableResizable";
import { throttle } from "@/utils/index";
export default {
  name: "customer-drag",
  components: {
    VueDraggableResizable,
  },
  inheritAttrs: false,
  props: {
    x: {
      type: Number,
    },
    y: {
      type: Number,
    },
    w: {
      type: Number,
    },
    h: {
      type: Number,
      default: 32,
    },
    z: {
      type: Number,
    },
    r: {
      type: Number,
    },
    minHeight: {
      type: Number,
      default: 32,
    },
    minWidth: {
      type: Number,
      default: 32,
    },
    maxHeight: {
      type: Number,
    },
    maxWidth: {
      type: Number,
    },
    handles: {
      type: Array,
    },
    isPreview: {
      type: Boolean,
      default: false,
    },
    lockAspectRatio: {
      type: Boolean,
      default: false,
    },
    checked: {
      type: Boolean,
      default: false,
    },
    active: {
      type: Boolean,
      default: false,
    },
    parentW: {
      type: Number,
    },
    parentH: {
      type: Number,
    },
    data: {
      type: Object,
    },
    isChild: {
      type: Boolean,
    },
    id: {
      type: String,
    },
  },
  data() {
    return {
      isDragging: false,
      currentCenterPosition: {
        x: 0,
        y: 0,
      },
      rect: {
        width: this.w,
        height: this.h,
      },
      lineStyle: "",
      filterArr: [],
      currentObj: {},
      otherObj: {},
    };
  },
  watch: {
    w: function (value) {
      this.rect = { ...this.rect, width: value };
    },
    h: function (value) {
      this.rect = { ...this.rect, height: value };
    },
    active(value) {
      if (value) {
        this.calcCenterPosition(this.x, this.y);
      }
    },
    checkedLayer() {
      let arr = this.$store.state.checkedLayer;
      let layer = this.$store.state.layer;
      if (arr.length == 2) {
        this.filterArr = layer
          .filter((item) => arr.includes(item.id))
          .map((item) => {
            return {
              w: item.config.w,
              h: item.config.h,
              x: item.config.x,
              y: item.config.y,
              id: item.id,
            };
          });
        this.filterArr.forEach((item) => {
          if (item.id == this.id) {
            this.currentObj = item;
          } else {
            this.otherObj = item;
          }
        });
      }
    },
  },
  computed: {
    project() {
      return this.$store.state.project;
    },
    guide() {
      return this.$store.state.guide;
    },
    leftLineSize() {
      return this.isDragging
        ? this.currentCenterPosition.x - this.rect.width / 2
        : this.x;
    },
    rightLineSize() {
      return this.parentW - this.currentCenterPosition.x - this.rect.width / 2;
    },
    topLineSize() {
      return this.isDragging
        ? this.currentCenterPosition.y - this.rect.height / 2
        : this.y;
    },
    bottomLineSize() {
      return this.parentH - this.currentCenterPosition.y - this.rect.height / 2;
    },
    checkedLayer() {
      return this.$store.state.checkedLayer;
    },
    checkedChildLayer() {
      return this.$store.state.checkedChildLayer;
    },
    edit() {
      return this.$store.state.edit;
    },
    leftLineToLineSize() {
      if (this.currentObj.x < this.otherObj.x) {
        return this.x;
      } else {
        return this.x - (this.otherObj.x + this.otherObj.w);
      }
    },
    rightLineToLineSize() {
      if (this.currentObj.x + this.currentObj.w < this.otherObj.x) {
        return this.otherObj.x - (this.currentObj.x + this.currentObj.w);
      } else {
        return this.parentW - (this.currentObj.x + this.currentObj.w);
      }
    },
    topLineToLineSize() {
      if (this.currentObj.y < this.otherObj.y) {
        return this.currentObj.y;
      } else {
        return this.currentObj.y - (this.otherObj.y + this.otherObj.h);
      }
    },
    bottomLineToLineSize() {
      if (this.currentObj.y + this.currentObj.h < this.otherObj.y) {
        return this.otherObj.y - (this.currentObj.y + this.currentObj.h);
      } else {
        return this.parentH - (this.currentObj.y + this.currentObj.h);
      }
    },
  },
  created() {
    this.calcCenterPosition(this.x, this.y);
    this.$forceUpdate();
  },
  methods: {
    refLineParams(...rest) {
      this.$emit("refLineParams", ...rest);
    },
    calcCenterPosition(left, top) {
      this.currentCenterPosition = {
        x: left + this.rect.width / 2,
        y: top + this.rect.height / 2,
      };
    },
    dragging(...rest) {
      const [left, top, width, height] = rest;
      this.isDragging = true;
      this.calcCenterPosition(left, top);
      this.$emit("dragging", ...rest);
    },
    dragstop(...rest) {
      this.isDragging = false;
      this.$emit("resizestop", ...rest);
    },
    resizing(...rest) {
      const [left, top, width, height] = rest;
      this.isDragging = true;
      this.rect = { width, height };
      this.calcCenterPosition(left, top);
      this.$emit("resizing", ...rest);
    },
    resizestop(...rest) {
      this.isDragging = false;
      this.$emit("resizestop", ...rest);
    },
    activated: throttle(function (...rest) {
      this.$emit("activated", ...rest);
    }, 100),
    deactivated(...rest) {
      this.$emit("deactivated", ...rest);
    },
  },
};
</script>

<style scoped lang="scss">
.line {
  position: absolute;
  z-index: -1;
  background: #01d857;
  color: #01d857;
  display: flex;
  align-items: center;
  justify-content: center;
}
.v-line {
  height: 1px;
  span {
    transform: translateY(calc(-50% - 2px));
  }
}
.h-line {
  width: 1px;
  span {
    transform: translateX(calc(50% + 2px));
  }
}
.size-box {
  background-color: #02a7f0;
  color: #fff;
  padding: 2px 5px;
  border-radius: 3px;
  position: absolute;
  left: 50%;
  top: 100%;
  transform: translate(-50%, 50%);
}
.vdr-item {
  border: none;
  cursor: pointer;
  border-color: transparent;
  &:hover {
    border: 0px dashed #02a7f0;
  }
  &.active {
    // border: 1px solid #02a7f0;
    &::before {
      outline-color: #02a7f0;
      // display: none;
    }
  }
}

// .currentChecked {
//   border: 1px solid #02a7f0!important;
// }

.checked {
  border: 0px solid #02a7f0;
  &:hover {
    border: 0px solid #02a7f0;
  }
  ::v-deep .handle {
    display: block !important;
  }
}
</style>



// WEBPACK FOOTER //
// src/components/common/CustomerDrag.vue