<template>
  <div class="customProgressPanel" v-if="control">
    <img v-if="img" :style="{opacity:control.config.opa / 100}" :src="$store.state.files[img]" alt="" />
  </div>
</template>

<script>
export default {
  name: "HtCustomProgress",
  data() {
    return {
      img: "",
    };
  },
  props: {
    control: {
      type: Object,
      default: null,
    },
  },
  watch: {
    control: function () {
      this.init();
    },
  },
  methods: {
    init() {
      this.control.custom.forEach((el) => {
        if(el.imgs.length){
          let index = this.calcIndex(this.control.config.yl,el.imgs.length);
          if(index != -1){
            this.img = el.imgs[index] ? el.imgs[index].srcKey : "";
          }
        }else{
          this.img = "";
        }
      });
    },
    calcIndex(yl, length) {
      const RANGE_MAP = {
        5: [
          [1, 25], [26, 49], [50, 75], [76, 99], [100, 100]
        ],
        6: [
          [0, 0], [1, 25], [26, 49], [50, 75], [76, 99], [100, 100]
        ],
        10: [
          [1, 11], [12, 22], [23, 33], [34, 44], [45, 55],
          [56, 66], [67, 77], [78, 88], [89, 99], [100, 100]
        ],
        11: [
          [0, 0], [1, 11], [12, 22], [23, 33], [34, 44], [45, 55],
          [56, 66], [67, 77], [78, 88], [89, 99], [100, 100]
        ]
      };
      const ranges = RANGE_MAP[length];
      if (!ranges) return -1;          // 传进来的 length 不在表内
      const idx = ranges.findIndex(([min, max]) => yl >= min && yl <= max);
      return idx;                      // 找不到返回 -1，可按需调整
    },
  },
  created() {
    this.init();
  },
};
</script>
<style lang="scss" scoped>
.customProgressPanel {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>


// WEBPACK FOOTER //
// src/components/watch/HtCustomProgress.vue