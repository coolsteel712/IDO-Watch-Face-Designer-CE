<template>
  <div class="dataPointer" :ref="'htBox_' + copyControl.id" v-if="copyControl">
    <template v-for="(item, index) in copyControl[copyControl.active]">
      <template v-if="item.type == 'image'">
        <img
          class="bgImg"
          v-for="(item, index) in item.imgs"
          :src="$store.state.files[item.srcKey]"
          :key="index"
          :style="{
            width: copyControl.config.w + 'px',
            height: copyControl.config.h + 'px',
          }"
          alt=""
        />
      </template>
      <vdr
        v-if="item.type == 'multimeter'"
        class="box child-drag"
        :key="copyControl.active + item.id"
        :x="Math.round(copyControl.config.w / 2 - item.imgWidth / 2)"
        :y="0"
        :w="Math.round(item.imgWidth || 0)"
        :h="Math.round(copyControl.config.h)"
        :minw="0"
        :minh="0"
        :isDraggable="false"
        :isResizable="false"
        :isActive="true"
        :preventActiveBehavior="true"
        :style="{
          transform: 'rotate(' + item.rotate + 'deg)',
        }"
      >
        <!-- :isDraggable="project.watchInfo.projectType != 2" -->
        <vdr
          class="box-item child-drag"
          :key="copyControl.active + '_' + item.id"
          :x="0"
          :y="item.config.y"
          :w="Math.round(item.imgWidth || 0)"
          :h="Math.round(copyControl.config.h / 2)"
          :minw="0"
          :minh="0"
          axis="y"
          :isResizable="false"
          @dragstop="(pos) => changeControl(pos, index)"
          @dragging="componentDragging"
          :isActive="
            edit.id == copyControl.id &&
            !copyControl.lock &&
            subcomponents.id == item.id &&
            item.imgSrc != '' &&
            !isPreview
          "
          @clicked="selectSubcomponents(item, index)"
        >
          <img :src="$store.state.files[item.imgSrc]" alt="" />
        </vdr>
      </vdr>
    </template>
  </div>
</template>

<script>
import vdr from "vue-drag-resize";
import moment from "moment";
export default {
  name: "HtDataPointer",
  components: { vdr },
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
    edit() {
      return this.$store.state.edit;
    },
    preview() {
      return this.$store.state.preview;
    },
    project() {
      return this.$store.state.project;
    },
    dragging() {
      return this.$store.state.dragging;
    },
  },
  data() {
    return {
      copyControl: null,
      timer: null,
      subcomponents: {},
    };
  },
  watch: {
    edit(val) {
      this.subcomponents = {};
    },
    control() {
      this.init();
    },
  },
  created() {
    this.init();
  },
  methods: {
    componentDragging() {
      if (!this.dragging) {
        this.$store.dispatch("setDragging", true);
      }
    },
    selectSubcomponents(data, index) {
      // if (this.project.watchInfo.projectType == 2) return;
      this.subcomponents = JSON.parse(JSON.stringify(data));
      this.copyControl.select = index;
      const checkedChildLayer = [data.id];
      this.$store.dispatch("setCheckedLayer", []);
      this.$store.dispatch("setCheckedChildLayer", checkedChildLayer);
      this.$store.dispatch("changeLayer", this.copyControl);
      this.$store.dispatch("changeEdit", this.copyControl);
    },
    changeControl(pos, index) {
      this.copyControl[this.copyControl.active].forEach((el, _el) => {
        if (index == _el) {
          el.config.y = pos.top;
          el.config.panchorx = Math.round(this.copyControl.config.w / 2);
          el.config.panchory = Math.round(this.copyControl.config.h / 2);
          el.config.pcenterx = el.imgWidth && Math.round(el.imgWidth / 2);
          el.config.pcentery =
            el.imgHeight && Math.round(el.imgHeight - pos.top);
        }
      });
      this.$store.dispatch("changeLayer", this.copyControl);
      this.$store.dispatch("changeEdit", this.copyControl);
    },
    // 获取配置项
    init() {
      this.copyControl = null;
      let copyControl = JSON.parse(JSON.stringify(this.control));
      copyControl[copyControl.active].forEach((el, index) => {
        if (el.type == "multimeter") {
          el.config.panchorx = Math.round(copyControl.config.w / 2);
          el.config.panchory = Math.round(copyControl.config.h / 2);
          el.config.pcenterx =
            el.imgs.length && Math.round(el.imgs[0].width / 2);
          el.config.pcentery =
            el.imgs.length && Math.round(el.imgs[0].height - el.config.y);
          el = Object.assign(el, {
            rotate: copyControl.config.yl
              ? this.changeContentToRoate(copyControl, copyControl.config.yl)
              : 0,
            imgWidth: el.imgs.length && el.imgs[0].width,
            imgHeight: el.imgs.length && el.imgs[0].height,
            imgSrc: el.imgs.length && el.imgs[0].srcKey,
          });
        }
      });

      if (copyControl.select != null) {
        this.subcomponents =
          copyControl[copyControl.active][copyControl.select];
      }
      this.copyControl = JSON.parse(JSON.stringify(copyControl));
      this.$forceUpdate();
    },
    changeContentToRoate(copyControl, yl) {
      let rotate =
        Math.floor(Number(copyControl.config.startangle) +
        (Number(copyControl.config.endangle) -
          Number(copyControl.config.startangle)) *
          yl *
          0.01);
      return rotate;
    },
    eventHandler(e) {
      if (this.dragging) {
        this.$store.dispatch("setDragging", false);
        return;
      }
      if (
        Object.keys(this.edit).length &&
        this.copyControl &&
        this.edit.id == this.copyControl.id
      ) {
        let isSetting = document.getElementById("setting").contains(e.target);
        let isParent =
          e.target._prevClass &&
          e.target._prevClass.indexOf("parent-drag") != -1;
        let isChild =
          e.target.localName == "img" ||
          (e.target._prevClass &&
            e.target._prevClass.indexOf("child-drag") != -1);
        if (isParent && !isChild && !isSetting) {
          this.subcomponents = {};
          this.copyControl.select = null;
          this.$store.dispatch("changeEdit", this.copyControl);
        } else if (!isChild) {
          this.subcomponents = {};
          this.copyControl.select = null;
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
.dataPointer {
  position: relative;
  .bgImg {
    position: absolute;
    top: 0;
    left: 0;
  }
  img {
    position: absolute;
    bottom: 0;
  }

  .vdr {
    border: none;
  }

  .vdr.active:before {
    outline: none;
  }
  ::v-deep .vdr-stick {
    width: 0;
    height: 0;
    display: none;
  }
  .box {
    .vdr.active:before {
      outline: 1px dashed #d6d6d6;
    }
  }
}
</style>


// WEBPACK FOOTER //
// src/components/watch/HtDataPointer.vue