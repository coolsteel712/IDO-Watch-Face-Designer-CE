<template>
  <div class="anima">
    <img v-if="img" :style="{opacity:control.config.opa / 100}" :src="$store.state.files[img]" alt="" />
  </div>
</template>

<script>
export default {
  name: "HtAnima",
  data() {
    return {
      timer: null,
      frequency: 0,
      img: "",
      imgList: [],
      currentIndex: 0,
      replay: 1, // 重复播放发次数
      styleObj: {},
    };
  },
  props: {
    control: {
      type: Object,
      default: null,
    },
    playing: {
      type: Boolean,
      default: false,
    },
  },
  watch: {
    control: function () {
      this.init();
    },
    playing: function (val) {
      if (val) {
        this.init();
      } else {
        clearInterval(this.timer);
        this.timer = null;
      }
    },
  },
  methods: {
    init() {
      if (this.timer) {
        clearInterval(this.timer); // 清除定时器
        this.timer = null;
      }
      this.replay = 1;
      this.currentIndex = 0;
      this.control.custom.forEach((el) => {
        if (el.imgs.length) {
          this.frequency = this.control.config.time / el.imgs.length;
          if (!this.playing) {
            this.img = el.imgs[0].srcKey;
          }
        }
        this.imgList = el.imgs;
      });

      if (!this.imgList.length) {
        this.img = "";
      }

      // 有播放频率的时候才可以进行播放
      if (this.frequency && this.playing) {
        this.timer = setInterval(() => {
          this.setIntervalTimer();
        }, this.frequency);
      }
    },
    // 播放
    setIntervalTimer() {
      // this.control.config.turn 等于0的时候无限重播
      if (this.currentIndex + 1 == this.imgList.length) {
        if (this.control.config.mode == 0) {
          this.currentIndex = 0;
        } else {
          if (this.control.config.turn != this.replay) {
            this.replay += 1;
            this.currentIndex = 0;
          } else {
            clearInterval(this.timer);
            this.timer = null;
          }
        }
      } else {
        this.currentIndex += 1;
      }
      this.img = this.imgList[this.currentIndex].srcKey;
    },
  },
  created() {
    this.init();
  },
  beforeDestroy() {
    clearInterval(this.timer); // 清除定时器
    this.timer = null;
  },
};
</script>

<style lang="scss" scoped>
.anima {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>


// WEBPACK FOOTER //
// src/components/watch/HtAnima.vue