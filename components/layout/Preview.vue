<template>
  <div class="preview">
    <div class="layout">
      <div class="preview-title">
        {{$t('preview.biaopanyulan')}} <i class="el-icon-close" @click="colse"></i>
      </div>
      <div class="content" :style="{ backgroundImage: `url(${watchBg})` }">
        <div class="scale-box">
          <div class="contorl-box">
            <img @click="changePlaying" :src="
                require(`@/assets/icon/${
                  !playing ? 'icon_play' : 'icon_stop'
                }.svg`)
              " />
            <img @click="changeControl" :src="require('@/assets/icon/icon_watch_setup.svg')" />
          </div>
          <div class="swiper-box" v-show="control">
            <div class="swiper-button-prev">
              <i class="el-icon-caret-top"></i>
            </div>
            <div class="mySwiper">
              <swiper ref="mySwiper" v-if="scaleList.length > 0" :options="swiperOptions" @slideChangeTransitionEnd="slideChangeTransitionEnd">
                <swiper-slide class="swiper-slide" v-for="(item, index) in scaleList" :key="index">
                  <img :src="item.url" :alt="item.fileName" />
                </swiper-slide>
                <div class="swiper-pagination" slot="pagination"></div>
              </swiper>
            </div>
            <div class="swiper-button-next">
              <i class="el-icon-caret-bottom"></i>
            </div>
          </div>
        </div>
        <div class="preview-center" :style="{
            ...borderRadian,
          }">
          <div class="preview-box" :style="{
              ...borderRadian,
              ...projectStyle,
              ...getProjectBg,
              transform: 'translateX(0) scale(' + scaleIndex + ')',
            }">
            <HtDrag :isPreview="true" :playing="playing" />
            <div class="mask"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import HtDrag from "@/components/common/HtDrag";
import UIService from "@/service/UIService";
export default {
  name: "preview",
  components: { HtDrag },
  data() {
    return {
      scaleList: [],
      activeIndex: 0,
      playing: false,
      control: false,
    };
  },
  computed: {
    scaleIndex() {
      return this.$store.state.project.watchInfo.previewScale
        ? this.$store.state.project.watchInfo.previewScale / 100
        : 1;
    },
    watchBg() {
      return (
        this.scaleList[this.activeIndex] && this.scaleList[this.activeIndex].url
      );
    },
    swiperOptions() {
      return {
        direction: "vertical",
        allowTouchMove: false,
        updateOnWindowResize: false,
        width: 420,
        height: 267,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
          dynamicBullets: this.scaleList.length > 3,
          renderBullet: (current, className) => {
            const itemIndex = this.scaleList.findIndex((_, index) => {
              return index === current;
            });
            const item = this.scaleList[itemIndex] || {};

            return `<div class="${className} swiper-pagination-item${
              itemIndex === current ? " swiper-pagination-active" : ""
            }"><img src="${item.url}" alt="${item.fileName}" /></div>`;
          },
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
      };
    },
    borderRadian() {
      return {
        borderRadius:
          this.project.watchInfo.dialShape == 2
            ? this.project.watchInfo.borderRadian + "px" || "50px"
            : "50%",
      };
    },
    getProjectBg() {
      let backgroundColor = "";
      let backgroundImage = "";
      if (this.$store.state.project.bkg && this.$store.state.project.bkg.show) {
        backgroundColor = this.$store.state.project.bkg.bgcolor;
        if (this.$store.state.project.bkg.bgType == 1) {
          if (this.$store.state.project.bkg.imgs.length > 0) {
            this.$store.state.project.bkg.imgs.forEach((el) => {
              backgroundImage = this.$store.state.files[el.srcKey];
            });
          }
        }
        if (this.$store.state.project.bkg.bgType == 2) {
          if (
            this.$store.state.project.bkg.sunswitchImgs &&
            this.$store.state.project.bkg.sunswitchImgs.length > 0
          ) {
            this.$store.state.project.bkg.sunswitch.forEach((item, index) => {
              if (item.active) {
                if (this.$store.state.project.bkg.sunswitchImgs[index]) {
                  backgroundImage =
                    this.$store.state.files[
                      this.$store.state.project.bkg.sunswitchImgs[index].srcKey
                    ];
                }
              }
            });
            if (
              this.$store.state.project.bkg.sunswitch.every(
                (item) => !item.active
              )
            ) {
              backgroundImage =
                this.$store.state.files[
                  this.$store.state.project.bkg.sunswitchImgs[0].srcKey
                ];
            }
          }
        }
      }
      return {
        backgroundColor: backgroundColor,
        backgroundImage: "url(" + backgroundImage + ")",
        backgroundRepeat: "no-repeat",
      };
    },
    projectStyle() {
      return {
        width: this.project.watchInfo.resolutionRatioWide + "px",
        height: this.project.watchInfo.resolutionRatioHigh + "px",
      };
    },
    layer() {
      return JSON.parse(JSON.stringify(this.$store.state.isAodDial && this.$store.state.aodDialActive == 2 ? this.$store.state.aodLayer : this.$store.state.layer));
    },
    project() {
      return this.$store.state.project;
    },
  },
  methods: {
    colse() {
      this.$emit("change");
    },
    getLayerIndex(index) {
      return 1000 - index;
    },
    slideChangeTransitionEnd() {
      this.activeIndex = this.$refs.mySwiper.$swiper.activeIndex;
    },
    changePlaying() {
      this.playing = !this.playing;
    },
    changeControl() {
      this.control = !this.control;
    },
  },
  created() {
    this.playing = this.playing;
    UIService.getDialWatchband(this.project.watchInfo.deviceId).then((res) => {
      this.scaleList = res.result;
    });
  },
};
</script>

<style lang="scss" scoped>
.preview {
  // position: absolute;
  // top: 80px;
  // right: 340px;
  width: 630px;
  height: 720px;
  background-color: #2d2d2d;
  // z-index: 100000;
  border-radius: 10px;
  .layout {
    width: 100%;
    height: 100%;
    display: -webkit-flex;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;
    position: relative;
    flex-direction: column;
    .preview-title {
      border-top-left-radius: 10px;
      border-top-right-radius: 10px;
      width: 100%;
      height: 34px;
      text-align: center;
      line-height: 34px;
      background: #1a1a1a;
      color: #999;
      font-size: 12px;
      flex-shrink: 0;
      .el-icon-close {
        float: right;
        padding: 10px;
        cursor: pointer;
        font-size: 16px;
      }
      .el-icon-close:hover {
        color: #409eff;
      }
    }
    .content {
      flex-grow: 1;
      width: 100%;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      //background-size: 100%;
      background-position: center;
      background-repeat: no-repeat;
    }
    .scale-box {
      position: absolute;
      left: 0;
      margin: 0 14px;
      padding: 10px 0;
      width: 68px;
      height: 100%;
      z-index: 100001;
      display: flex;
      flex-direction: column;
    }
    .contorl-box {
      flex-shrink: 0;
      margin-bottom: 5px;
      cursor: pointer;
      > img {
        margin-top: 12px;
        &:first-of-type {
          margin-top: 8px;
        }
        &:hover {
          opacity: 0.8;
        }
      }
    }
    .swiper-box {
      height: 0;
      flex-grow: 1;
      display: flex;
      flex-direction: column;
    }
    .preview-center {
      transform: scale(1);
      display: inline-block;
      //border: 12px solid #242424;
      // background: #000;
      position: relative;
      transition: all 0.5s;
      transform-origin: left top 50%;
      z-index: 1;
      .preview-box {
        width: 100%;
        height: 100%;
        overflow: hidden;
      }
    }
    .square {
      border-radius: 50px;
    }
    .round {
      border-radius: 50%;
    }
    .mask {
      position: absolute;
      width: 100%;
      top: 0;
      bottom: 0;
      z-index: 100000;
    }
  }
  .mySwiper {
    overflow: hidden;
    width: 100%;
    flex-grow: 1;
    height: 0;
    :global(.swiper-container) {
      height: 100%;
    }
  }
  .swiper-slide {
    width: 0;
    overflow: hidden;
  }
  .swiper-pagination {
    left: 0;
    right: 0;
    width: auto !important;

    > :global(.swiper-pagination-bullet) {
      border-radius: 10px;
      border: 2px solid #404040;
      display: block;
      width: 68px;
      height: 82px;
      transform: scale(1);
      margin: 4px 0;
      &:global(.swiper-pagination-bullet-active) {
        border-color: #418af3;
        background-color: transparent;
      }
      :global(img) {
        width: 64px;
        height: 78px;
      }
    }
  }
  .swiper-button-prev,
  .swiper-button-next {
    position: initial;
    left: auto;
    right: auto;
    bottom: auto;
    top: auto;
    height: 24px;
    overflow: hidden;
    flex-shrink: 0;
    margin-top: 0;
    border: 2px solid #404040;
    background-color: #242424;
    color: #c0c1c5;
    border-radius: 8px;
    width: 100%;
    &::after {
      content: "";
    }
  }
  .swiper-button-prev {
    margin-bottom: 4px;
  }
  .swiper-button-next {
    margin-top: 4px;
  }
}
</style>



// WEBPACK FOOTER //
// src/components/layout/Preview.vue