<template>
  <div class="design" @dragenter.prevent @dragover.prevent @dragenter="dragenter" @drapleave="drapleave">
    <AsideMenu />
    <SettingsPanel />
    <Keyboard />
    <Feedback />
    <ShortcutDesc @change="closeShort" :show="showShortcutDesc" />

    <!-- <div class="area" @click.stop="handelClick"> -->
    <div class="area" id="area">
      <div class="align">
        <div class="align-item" :key="index" v-for="(item, index) in alignList" @click.stop="changeLayout(item.type)">
          <img :src="require('@/assets/icon/' + item.icon + '.svg')" alt="" />
        </div>
      </div>
      <div class="shortcut-icon" :class="{'longer':$store.state.user.language == 'cn'}" @click="showShortcutDesc = true">
        <i class="el-icon-info"></i>
      </div>
      <div class="zoom">
        <div style="font-size: 20px" class="enlarge" @click="changeScale('enlarge')">
          +
        </div>
        <div class="scale">{{ $store.state.scale }}%</div>
        <div style="font-size: 20px" class="narrow" @click="changeScale('narrow')">
          -
        </div>
      </div>

      <div class="switch" style="top: 15px">
        {{$t('designPage.fuzhukuang')}}
        <el-switch v-model="borderLine" active-color="#66b1ff" inactive-color="#404040">
        </el-switch>
      </div>
      <div class="switch" style="top: 50px">
        {{$t('designPage.shizixian')}}
        <el-switch v-model="centerLine" active-color="#66b1ff" inactive-color="#404040">
        </el-switch>
      </div>

      <!-- 非aod表盘 -->
      <div v-if="!isAodDial" id="design" class="design-center" :style="{
          ...borderRadian,
          ...projectStyle,
          ...getProjectBg,
          transform: 'translateX(0) scale(' + scaleIndex + ')',
          overflow:'hidden',
        }">
        <div class="x-center-line" v-if="centerLine"></div>
        <div class="y-center-line" v-if="centerLine"></div>
        <div @click.stop="handelClick" class="border-line" :style="{ border: !borderLine ? 'none' : '1px solid red' }"></div>
        <div class="design-box">
          <HtDrag />
        </div>
      </div>
      <!-- aod表盘 -->
      <div v-if="isAodDial" :style="{...projectStyle}">
        <div class="swiper-button-prev" style="color:#666;"></div>
        <swiper ref="designMySwiper" v-if="swiperList.length" :options="swiperOptions" @slideChangeTransitionEnd="slideChangeTransitionEnd">
          <swiper-slide class="swiper-slide" v-for="(item, index) in swiperList" :key="index">
            <div :id="'design' + index" class="design-center" :style="{
            ...borderRadian,
            ...projectStyle,
            ...getProjectBg,
            transform: 'translateX(0) scale(' + scaleIndex + ')',
            overflow:'hidden',
          }">
              <div class="x-center-line" v-if="centerLine"></div>
              <div class="y-center-line" v-if="centerLine"></div>
              <div @click.stop="handelClick" class="border-line" :style="{ border: !borderLine ? 'none' : '1px solid red' }"></div>
              <div class="design-box">
                <HtDrag />
              </div>
            </div>
          </swiper-slide>
          <!-- <div class="swiper-pagination" slot="pagination"></div> -->
        </swiper>
        <div class="swiper-button-next" style="color:#666;"></div>
      </div>

    </div>
  </div>
</template>

<script>
import AsideMenu from "@/components/layout/AsideMenu";
import SettingsPanel from "@/components/layout/SettingsPanel";
import HtDrag from "@/components/common/HtDrag";
import Keyboard from "@/components/Keyboard";
import Feedback from "@/components/Feedback";
import ShortcutDesc from "@/components/ShortcutDesc";
import UIService from "@/service/UIService";
import "../config";
export default {
  name: "design",
  components: {
    AsideMenu,
    SettingsPanel,
    HtDrag,
    Keyboard,
    Feedback,
    ShortcutDesc,
  },
  // components: { AsideMenu, SettingsPanel, HtDrag, Keyboard },
  data() {
    return {
      showShortcutDesc: false,
      alignList: [
        { icon: "icon_align_left", type: "1" },
        { icon: "icon_align_x_center", type: "2" },
        { icon: "icon_align_right", type: "3" },
        { icon: "icon_align_top", type: "4" },
        { icon: "icon_align_y_center", type: "5" },
        { icon: "icon_align_bottom", type: "6" },
        { icon: "icon_align_center", type: "7" },
      ],
      scale: 100,
      borderLine: false,
      centerLine: false,
      swiperList: [],
    };
  },
  watch: {
    isAodDial(val) {
      if (val) {
        this.swiperList = [this.$store.state.layer, this.$store.state.aodLayer];
      } else {
        this.swiperList = [];
      }
    },
  },
  beforeRouteLeave(to, from, next) {
    this.$confirm(this.$t("navigation.sfbc"), this.$t("navigation.ts"), {
      confirmButtonText: this.$t("navigation.save"),
      cancelButtonText: this.$t("navigation.quxiao"),
      type: "warning",
    })
      .then(() => {
        // 退出当前页面时，清空API缓存
        global.constants.apicache = {};
        const loading = this.$loading({
          lock: true,
          text: this.$t("navigation.zzbcwj"),
          spinner: "el-icon-loading",
          background: "rgba(0, 0, 0, 0.7)",
        });
        UIService.updateProject(this.$store.state).then((res) => {
          if (res.success) {
            this.$message(this.$t("navigation.baocunchengong"));
          } else {
            UIService.uiMessageError(res);
          }
          loading.close();
          setTimeout(() => {
            next();
          }, 1000);
        });
      })
      .catch(() => {
        // 退出当前页面时，清空API缓存
        global.constants.apicache = {};
        next();
      });
  },
  computed: {
    swiperOptions() {
      return {
        direction: "horizontal",
        allowTouchMove: false,
        updateOnWindowResize: false,
        width: this.project.watchInfo.resolutionRatioWide + 24,
        height: this.project.watchInfo.resolutionRatioHigh + 24,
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
            ? this.project.watchInfo.borderRadian + 12 + "px" || "50px"
            : "50%",
      };
    },
    isAodDial() {
      // 获取一次初始值
      if (this.$store.state.isAodDial) {
        this.swiperList = [this.$store.state.layer, this.$store.state.aodLayer];
      } else {
        this.swiperList = [];
      }
      return this.$store.state.isAodDial;
    },
    checkedLayer() {
      return this.$store.state.checkedLayer;
    },
    checkedChildLayer() {
      return this.$store.state.checkedChildLayer;
    },
    getProjectBg() {
      let backgroundColor = "";
      let backgroundImage = "";
      let backgroundPosition = "0px 0px";
      let backgroundSize = "100%";
      let opacity = 1;
      if (this.$store.state.project.bkg && this.$store.state.project.bkg.show) {
        // 背景色，又或者纯色背景
        if (this.$store.state.project.bkg.bgType == 0) {
          backgroundColor = this.$store.state.project.bkg.bgcolor;
        }

        // 贴图背景
        if (this.$store.state.project.bkg.bgType == 1) {
          if (this.$store.state.project.bkg.imgs.length > 0) {
            this.$store.state.project.bkg.imgs.forEach((el) => {
              backgroundImage = this.$store.state.files[el.srcKey];
            });
          }
        }
        // 日出日落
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

        // 思澈下选择帧序背景
        if (this.$store.state.project.bkg.bgType == 3) {
          if (this.$store.state.project.bkg.imgs.length > 0) {
            this.$store.state.project.bkg.imgs.forEach((el, i) => {
              if (i == 0) {
                backgroundImage = this.$store.state.files[el.srcKey];
              }
            });
          }
        }

        // 思澈下选择帧gif背景
        if (this.$store.state.project.bkg.bgType == 4) {
          if (this.$store.state.project.bkg.imgs.length > 0) {
            this.$store.state.project.bkg.imgs.forEach((el, i) => {
              if (i == 0) {
                backgroundImage = this.$store.state.files[el.srcKey];
              }
            });
          }
        }
        // 设置思澈的宽高xy
        if (this.project.watchInfo.projectType == 3) {
          if (this.$store.state.project.bkg.x != 0) {
            backgroundPosition =
              this.$store.state.project.bkg.x +
              "px " +
              this.$store.state.project.bkg.y +
              "px";
          }
          if (this.$store.state.project.bkg.w != 0) {
            backgroundSize =
              this.$store.state.project.bkg.w +
              "px " +
              this.$store.state.project.bkg.h +
              "px";
          } else {
            let w = this.$store.state.project.watchInfo.resolutionRatioWide;
            let h = this.$store.state.project.watchInfo.resolutionRatioHigh;
            backgroundSize = w + "px " + h + "px ";
          }
          opacity = this.$store.state.project.bkg.opa / 100;
        }
      }
      return {
        // backgroundColor: backgroundColor,
        // backgroundImage: "url(" + backgroundImage + ")",
        // backgroundRepeat: "no-repeat",
        // backgroundPosition,
        // backgroundSize,
        // opacity,
        "--background-color": backgroundColor,
        "--background-image": "url(" + backgroundImage + ")",
        "--background-repeat": "no-repeat",
        "--background-position": backgroundPosition,
        "--background-size": backgroundSize,
        "--opacity-value": opacity,
      };
    },
    projectStyle() {
      return {
        width: this.project.watchInfo.resolutionRatioWide + 24 + "px",
        height: this.project.watchInfo.resolutionRatioHigh + 24 + "px",
      };
    },
    edit() {
      return this.$store.state.edit;
    },
    layer() {
      return this.$store.state.isAodDial && this.$store.state.aodDialActive == 2
        ? this.$store.state.aodLayer
        : this.$store.state.layer;
    },
    scaleIndex() {
      return this.$store.state.scale / 100;
    },
    project() {
      return this.$store.state.project;
    },
    dragging() {
      return this.$store.state.dragging;
    },
  },
  methods: {
    slideChangeTransitionEnd() {
      let activeIndex = this.$refs.designMySwiper.$swiper.activeIndex + 1;
      this.$store.dispatch("changeAodDialActive", activeIndex);
      // this.$store.dispatch("setCheckedLayer", []);
      // this.$store.dispatch("setCheckedChildLayer", []);
    },
    closeShort() {
      this.showShortcutDesc = false;
    },
    handelClick() {
      if (this.dragging) return;
      this.$store.dispatch("setCheckedLayer", []);
      this.$store.dispatch("setCheckedChildLayer", []);
      this.$store.dispatch("changeEdit", {});
    },
    changeSingleLayout(type) {
      let currentLayer = JSON.parse(JSON.stringify(this.edit));
      switch (type) {
        case "1":
          currentLayer.config.x = 0;
          break;
        case "2":
          currentLayer.config.x =
            this.project.watchInfo.resolutionRatioWide / 2 -
            currentLayer.config.w / 2;
          break;
        case "3":
          currentLayer.config.x =
            this.project.watchInfo.resolutionRatioWide - currentLayer.config.w;
          break;
        case "4":
          currentLayer.config.y = 0;
          break;
        case "5":
          currentLayer.config.y =
            this.project.watchInfo.resolutionRatioHigh / 2 -
            currentLayer.config.h / 2;
          break;
        case "6":
          currentLayer.config.y =
            this.project.watchInfo.resolutionRatioHigh - currentLayer.config.h;
          break;
        case "7":
          currentLayer.config.x =
            this.project.watchInfo.resolutionRatioWide / 2 -
            currentLayer.config.w / 2;
          currentLayer.config.y =
            this.project.watchInfo.resolutionRatioHigh / 2 -
            currentLayer.config.h / 2;
          break;
      }
      currentLayer.config.x = Math.round(currentLayer.config.x);
      currentLayer.config.y = Math.round(currentLayer.config.y);
      this.$store.dispatch("changeEdit", currentLayer);
      this.$store.dispatch("changeLayer", currentLayer);
    },
    // 对齐方式
    changeLayout(type) {
      if (this.checkedLayer.length == 1) {
        this.changeSingleLayout(type);
      }
      if (this.checkedLayer.length <= 1 && this.checkedChildLayer.length <= 1)
        return;
      let layer = [...this.layer];
      let target = "";
      if (this.checkedLayer.length) {
        target = layer.find((el) => el.id == this.checkedLayer[0]);
      } else {
        layer.forEach((el) => {
          el[el.active].forEach((item) => {
            if (item.id == this.checkedChildLayer[0]) {
              target = item;
            }
          });
        });
      }
      switch (type) {
        case "0":
          layer.forEach((el) => {
            if (this.checkedLayer.includes(el.id) && layer.id != target.id) {
              el.config.x =
                target.config.x + target.config.w / 2 - el.config.w / 2;
            }
            el[el.active].forEach((item) => {
              if (this.checkedChildLayer.includes(item.id)) {
                item.config.x =
                  target.config.x + target.config.w / 2 - item.config.w / 2;
              }
            });
          });
          break;
        case "1":
          layer.forEach((el) => {
            if (this.checkedLayer.includes(el.id) && layer.id != target.id) {
              el.config.x = target.config.x;
            }
            el[el.active].forEach((item) => {
              if (this.checkedChildLayer.includes(item.id)) {
                item.config.x = target.config.x;
              }
            });
          });
          break;
        case "2":
          layer.forEach((el) => {
            if (this.checkedLayer.includes(el.id) && layer.id != target.id) {
              el.config.x =
                target.config.x + target.config.w / 2 - el.config.w / 2;
            }
            el[el.active].forEach((item) => {
              if (this.checkedChildLayer.includes(item.id)) {
                item.config.x =
                  target.config.x + target.config.w / 2 - item.config.w / 2;
              }
            });
          });
          break;
        case "3":
          layer.forEach((el) => {
            if (this.checkedLayer.includes(el.id) && layer.id != target.id) {
              el.config.x = target.config.x + target.config.w - el.config.w;
            }
            el[el.active].forEach((item) => {
              if (this.checkedChildLayer.includes(item.id)) {
                item.config.x =
                  target.config.x + target.config.w - item.config.w;
              }
            });
          });
          break;
        case "4":
          layer.forEach((el) => {
            if (this.checkedLayer.includes(el.id) && layer.id != target.id) {
              el.config.y = target.config.y;
            }
            el[el.active].forEach((item) => {
              if (this.checkedChildLayer.includes(item.id)) {
                item.config.y = target.config.y;
              }
            });
          });
          break;
        case "5":
          layer.forEach((el) => {
            if (this.checkedLayer.includes(el.id) && layer.id != target.id) {
              el.config.y =
                target.config.y + target.config.h / 2 - el.config.h / 2;
            }
            el[el.active].forEach((item) => {
              if (this.checkedChildLayer.includes(item.id)) {
                item.config.y =
                  target.config.y + target.config.h / 2 - item.config.h / 2;
              }
            });
          });
          break;
        case "6":
          layer.forEach((el) => {
            if (this.checkedLayer.includes(el.id) && layer.id != target.id) {
              el.config.y = target.config.y + target.config.h - el.config.h;
            }
            el[el.active].forEach((item) => {
              if (this.checkedChildLayer.includes(item.id)) {
                item.config.y =
                  target.config.y + target.config.h - item.config.h;
              }
            });
          });
          break;
        case "7":
          layer.forEach((el) => {
            if (this.checkedLayer.includes(el.id) && layer.id != target.id) {
              el.config.x =
                target.config.x + target.config.w / 2 - el.config.w / 2;
              el.config.y =
                target.config.y + target.config.h / 2 - el.config.h / 2;
            }
            el[el.active].forEach((item) => {
              if (this.checkedChildLayer.includes(item.id)) {
                item.config.x =
                  target.config.x + target.config.w / 2 - item.config.w / 2;
                item.config.y =
                  target.config.y + target.config.h / 2 - item.config.h / 2;
              }
            });
          });
          break;
      }

      let obj = {
        files: JSON.parse(JSON.stringify(this.$store.state.files)),
        project: JSON.parse(JSON.stringify(this.$store.state.project)),
      };
      if (this.$store.state.isAodDial && this.$store.state.aodDialActive == 2) {
        obj.aodLayer = JSON.parse(JSON.stringify(layer));
      } else {
        obj.layer = JSON.parse(JSON.stringify(layer));
      }
      this.$store.dispatch("resetStore", obj);
    },
    drapleave() {
      sessionStorage.removeItem("drag_status");
    },
    dragenter(e) {
      if (e.clientX >= 300 && document.body.clientWidth - e.clientX >= 420) {
        sessionStorage.setItem("drag_status", true);
      } else {
        sessionStorage.removeItem("drag_status");
      }
    },
    changeScale(type) {
      if (type == "enlarge") {
        this.$store.dispatch(
          "setScale",
          this.$store.state.scale == 400 ? 400 : this.$store.state.scale + 25
        );
      } else {
        this.$store.dispatch(
          "setScale",
          this.$store.state.scale == 25 ? 25 : this.$store.state.scale - 25
        );
      }
    },
    eventHandler(e) {
      this.$nextTick(() => {
        let areaDiv = document.getElementById("area").contains(e.target);
        let layer_item_boxDiv = document
          .getElementById("layer_item_box")
          .contains(e.target);
        let designDiv = !this.isAodDial
          ? document.getElementById("design").contains(e.target)
          : document.getElementById("design0").contains(e.target) ||
            document.getElementById("design1").contains(e.target);
        if ((areaDiv && !designDiv) || layer_item_boxDiv) {
          this.$store.dispatch("setCheckedLayer", []);
          this.$store.dispatch("setCheckedChildLayer", []);
          this.$store.dispatch("changeEdit", {});
        }
      });
    },
  },
  mounted() {
    this.$store.dispatch("createProject", {
      resSize: UIService.countZipSize(this.$store.state),
    });
    window.addEventListener("click", this.eventHandler);
  },
  beforeDestroy() {
    window.removeEventListener("click", this.eventHandler);
  },
};
</script>

<style lang="scss" scoped>
.design {
  width: 100%;
  height: 100%;
  //font-family: "OPPOSans_OS_Medium_1.4";
  font-size: 12px;
  .area {
    background: #141414;
    display: -webkit-flex;
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    left: 300px;
    right: 420px;
    top: 0;
    bottom: 0;
    .design-center {
      display: inline-block;
      border: 12px solid #242424;
      background: #000;
      position: relative;
      transition: all 0.5s;
      transform-origin: left top 50%;
      z-index: 1;
      position: relative;
      &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: var(--background-color);
        background-image: var(--background-image);
        background-repeat: var(--background-repeat);
        background-position: var(--background-position);
        background-size: var(--background-size);
        opacity: var(--opacity-value);
        z-index: -1;
      }
      .x-center-line {
        width: 100%;
        height: 1px;
        position: absolute;
        top: calc(50% - 0.5px);
        background: red;
        z-index: 10000;
      }
      .y-center-line {
        width: 1px;
        height: 100%;
        position: absolute;
        left: calc(50% - 0.5px);
        background: red;
        z-index: 10000;
      }
      .border-line {
        // border: 1px solid #e34d59;
        position: absolute;
        width: 100%;
        height: 100%;
        z-index: 1;
        top: -1px;
        left: -1px;
        width: calc(100% + 2px);
        height: calc(100% + 2px);
      }
      .design-box {
        width: 100%;
        height: 100%;
      }
    }
    .square {
      border-radius: 50px;
    }
    .round {
      border-radius: 50%;
    }
    .align {
      position: absolute;
      top: 0;
      width: 100%;
      text-align: center;
      // z-index: 10000;
      .align-item {
        display: inline-block;
        margin: 10px;
        cursor: pointer;
      }
    }
    .shortcut-icon {
      color: #fff;
      position: absolute;
      top: 15px;
      left: 140px;
      font-size: 22px;
      cursor: pointer;
    }
    .longer {
      left: 110px;
    }
    .switch {
      color: #fff;
      position: absolute;
      left: 10px;
    }
    .zoom {
      position: absolute;
      top: 10px;
      right: 10px;
      color: #fff;
      // z-index: 10000;
      div {
        padding: 5px 10px;
        display: inline-block;
        cursor: pointer;
        font-size: 14px;
      }
      .scale {
        font-size: 12px;
        cursor: text;
        width: 50px;
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid #979797;
        border-radius: 4px;
      }
    }
  }
}
</style>



// WEBPACK FOOTER //
// src/views/Design.vue