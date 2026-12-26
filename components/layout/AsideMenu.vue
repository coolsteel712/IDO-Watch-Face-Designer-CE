<template>
  <div class="aside-menu" id="aside">
    <div class="menu" id="menu">
      <div class="menu-title">{{$t('asideMenu.zujianku')}}</div>
      <!-- 组件列表 -->
      <div class="menu-content">
        <el-menu default-active="0">
          <el-submenu :index="String(menuIndex)" v-for="(item, menuIndex) in menus" :key="menuIndex">
            <template slot="title">
              <span>{{ item.title }}</span>
            </template>
            <el-menu-item-group>
              <el-menu-item v-for="(menu, index) in item.menu" :index="menuIndex + '-' + index" :key="index" v-show="!menu.hide">
                <div @dragenter.prevent @dragover.prevent @dragend="dragend($event, menu.type)" @dblclick="selectMenu(menu.type)" class="menus"
                  :class="{ hover: menu.hover }" :draggable="true" @mouseenter="menu.hover = true" @mouseleave="menu.hover = false">
                  <img :src="require('@/assets/icon/' + menu.icon + '.svg')" alt="" width="30" />
                  <span>{{ menu.name }}</span>
                </div>
              </el-menu-item>
            </el-menu-item-group>
          </el-submenu>
        </el-menu>
      </div>
    </div>
    <!-- 图层 -->
    <div class="layer-box" id="layer">
      <div class="layer">
        <div class="move" id="move">
          <div class="line-box">
            <div class="line"></div>
            <div class="line"></div>
          </div>
          <!-- <i class="el-icon-s-operation"></i> -->
        </div>
        <div class="layer-title">
          <span>{{$t('asideMenu.bptclb')}}</span>
          <template v-if="this.$store.state.isLvgl"> 
            <span style="color:#169BD5;margin-left:20px;">{{$t('asideMenu.aoddial')}}</span>
            <el-checkbox v-model="isAodDial" @change="isAodDialChange"></el-checkbox>
          </template>
        </div>
        <div class="aodTitle" v-if="this.$store.state.isLvgl">
          <span :class="{'activeTitle':aodDialActive == 1}">{{$t('asideMenu.lpxs')}}</span>
          <span :class="{'activeTitle':aodDialActive == 2}" v-if="isAodDial">{{$t('asideMenu.xpxs')}}</span>
        </div>
        <Layer />
      </div>
    </div>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
import WatchConfig from "@/utils/WacthConfig/index.js";
import Layer from "@/components/Layer";
import ApiService from "@/service/ApiService";
export default {
  name: "AsideMenu",
  components: { Layer },
  directives: {
    focus: {
      inserted: function (el, { value }) {
        if (value) {
          el.focus();
        }
      },
    },
  },
  data() {
    return {
      // { name: "背景图", type: "background", icon: "icon_bg", hover: false },
      // menus: [
      //   {
      //     title: this.$t("asideMenu.shijian"),
      //     menu: [
      //       {
      //         name: this.$t("asideMenu.biaopankedu"),
      //         type: "scale",
      //         icon: "icon_scale",
      //         hover: false,
      //       },
      //       {
      //         name: this.$t("asideMenu.biaopanzhizhen"),
      //         type: "pointer",
      //         icon: "icon_pointer",
      //         hover: false,
      //       },
      //       {
      //         name: this.$t("asideMenu.shuzishizhong"),
      //         type: "clock",
      //         icon: "icon_clock",
      //         hover: false,
      //       },
      //       {
      //         name: this.$t("asideMenu.riqi"),
      //         type: "date",
      //         icon: "icon_date",
      //         hover: false,
      //       },
      //     ],
      //   },
      //   {
      //     title: this.$t("asideMenu.shuju"),
      //     menu: [
      //       {
      //         name: this.$t("asideMenu.shuzi"),
      //         type: "data",
      //         icon: "icon_data",
      //         hover: false,
      //       },
      //       {
      //         name: this.$t("asideMenu.tuxing"),
      //         type: "dataPointer",
      //         icon: "icon_dataPointer",
      //         hover: false,
      //       },
      //     ],
      //   },
      //   {
      //     title: this.$t("asideMenu.jindu"),
      //     menu: [
      //       {
      //         name: this.$t("asideMenu.huanxingjindu"),
      //         type: "ring",
      //         icon: "icon_ring",
      //         hover: false,
      //       },
      //       {
      //         name: this.$t("asideMenu.xianxingjindu"),
      //         type: "progressbar",
      //         icon: "icon_progressbar",
      //         hover: false,
      //       },
      //       {
      //         name: this.$t("asideMenu.zidingyijindu"),
      //         type: "customProgress",
      //         icon: "icon_customProgress",
      //         hover: false,
      //       },
      //     ],
      //   },
      //   {
      //     title: this.$t("asideMenu.yingyong"),
      //     menu: [
      //       {
      //         name: this.$t("asideMenu.donghua"),
      //         type: "anima",
      //         icon: "icon_anima",
      //         hover: false,
      //         hide: true,
      //       },
      //       {
      //         name: this.$t("asideMenu.sanhuan"),
      //         type: "ring3",
      //         icon: "icon_ring3",
      //         hover: false,
      //         hide: true,
      //       },
      //       {
      //         name: this.$t("asideMenu.biaopzhuangtai"),
      //         type: "status",
      //         icon: "icon_status",
      //         hover: false,
      //       },
      //       {
      //         name: this.$t("asideMenu.tuxiang"),
      //         type: "image",
      //         icon: "icon_img",
      //         hover: false,
      //       },
      //       {
      //         name: this.$t("asideMenu.kuaijiejian"),
      //         type: "shortcut",
      //         icon: "icon_shortcut",
      //         hover: false,
      //       },
      //       {
      //         name: this.$t("asideMenu.tianqi"),
      //         type: "weather",
      //         icon: "icon_weather",
      //         hover: false,
      //       },
      //     ],
      //   },
      // ],
      menus: [],
      isAodDial: this.$store.state.isAodDial,
    };
  },
  computed: {
    project() {
      return this.$store.state.project;
    },
    setting() {
      return this.$store.state.setting;
    },
    aodDialActive() {
      return this.$store.state.aodDialActive;
    },
    layer() {
      return this.$store.state.isAodDial && this.$store.state.aodDialActive == 2 ? this.$store.state.aodLayer : this.$store.state.layer;
    },
  },
  watch: {
    layer: function (val) {
      this.copyLayer = JSON.parse(JSON.stringify(val));
    },
    "$store.state.user.language"() {
      this.getListGroupByCategory();
    },
  },
  created() {
    this.getListGroupByCategory();
  },
  methods: {
    isAodDialChange(val){
      this.$store.dispatch("changeIsAodDial", val);
      this.$store.dispatch("changeAodDialActive", 1);
    },
    // 获取控件列表
    getListGroupByCategory() {
      ApiService.getListGroupByCategory()
        .then((res) => {
          if (res.success) {
            this.menus = res.result.map((item) => {
              return {
                title: item.key ? this.$t(item.key) : item.name,
                menu: item.controls.map((it) => {
                  return {
                    name: it.key ? this.$t(it.key) : it.name,
                    type: it.code,
                    icon: "icon_" + it.code,
                    hover: false,
                  };
                }),
              };
            });
            // 根据手表配置显示动画
            if (this.project.watchInfo.allowAnimate) {
              this.menus
                .filter((el) => el.title == this.$t("asideMenu.yingyong"))[0]
                .menu.forEach((el) => {
                  if (el.type == "anima") {
                    el.hide = false;
                  }
                });
            }
            // 根据手表配置显示应用
            // UIService.getDialFuncDataType({
            //   deviceId: this.project.watchInfo.deviceId,
            // }).then((res) => {
            //   if (res.success) {
            //     const data = res.result.map((el) => el.funcCode);
            //     if (
            //       data.includes("calorie") &&
            //       data.includes("exercise") &&
            //       data.includes("walk")
            //     ) {
            //       this.menus
            //         .filter(
            //           (el) => el.title == this.$t("asideMenu.yingyong")
            //         )[0]
            //         .menu.forEach((el) => {
            //           if (el.type == "ring3") {
            //             el.hide = false;
            //           }
            //         });
            //     }
            //   } else {
            //     UIService.uiMessageError(res);
            //   }
            // });
          } else {
            this.menus = [];
          }
        })
        .catch((err) => {});
    },

    // 拖拽组件
    dragend(e, type) {
      let x, y;
      // 获取编辑区域的宽高，获取原点坐标
      const areaWidth = document.getElementById("area").offsetWidth;
      const areaHeight = document.getElementById("area").offsetHeight;
      x =
        areaWidth / 2 +
        300 -
        this.project.watchInfo.resolutionRatioWide / 2 -
        e.screenX;
      y = areaHeight / 2 - e.screenY + 24;
      if (sessionStorage.getItem("drag_status")) {
        this.selectMenu(
          type,
          true,
          Math.round(Math.abs(x)),
          Math.round(Math.abs(y))
        );
        sessionStorage.removeItem("drag_status");
      }
    },
    // 选中组件
    selectMenu(type, drag, x, y) {
      if (this.project.watchInfo.projectType != 3 && this.copyLayer.find((el) => el.type == "anima") && type == "anima") {
        this.$message(this.$t("asideMenu.zntjygdh"));
        return;
      }
      let id = Math.random() + "";
      let config = {
        ...WatchConfig[type].getConfig(
          this.project.watchInfo.resolutionRatioWide,
          this.project.watchInfo.resolutionRatioHigh
        ),
      };
      if(config.config.x == 0){
        config.config.x = this.project.watchInfo.resolutionRatioWide / 2 - config.config.w / 2;
        config.config.y = this.project.watchInfo.resolutionRatioHigh / 2 - config.config.h / 2;
      }
      // 拖拽回弹
      if (drag) {
        config.config.x =
          config.config.w + x > this.project.watchInfo.resolutionRatioWide
            ? config.config.x
            : x;
        config.config.y =
          config.config.h + y > this.project.watchInfo.resolutionRatioHigh
            ? config.config.y
            : y;
      }
      // 特殊处理 => 汇顶项目指针只能有一个，并且指针需要上传15张图
      if (this.project.watchInfo.projectType == 2) {
        if (
          this.copyLayer.find((el) => el.type == "pointer") &&
          type == "pointer"
        ) {
          this.$message(this.$t("asideMenu.hdxmzntjygzz"));
          return;
        }
        if (type == "pointer") {
          config.custom.forEach((el) => {
            el.limit = 15;
          });
          config.default.forEach((el) => {
            el.limit = 15;
          });
        }
      }

      // // 特殊处理 => 动画图片的上传数量跟手表配置相关
      // if (type == "anima") {
      //   config.custom.forEach(el =>{
      //     el.limit = this.project.watchInfo.fpsMax
      //   })
      // }

      config.id = id;
      config.custom.forEach((el, index) => {
        el.id = id + "_" + index;
      });
      config.default.forEach((el, index) => {
        el.id = id + "_" + index;
      });
      this.$store.dispatch("setCheckedChildLayer", []);
      this.$store.dispatch("setCheckedLayer", [id]);
      this.$store.dispatch("changeEdit", config);

      // 特殊处理 进度条需要提前画位数图
      if (config.type == "ring") {
        this.drawRing(config);
      } else if (config.type == "ring3") {
        this.drawRing3(config);
      } else if (config.type == "progressbar") {
        this.drawProgressbar(config);
      } else {
        this.$store.dispatch("addLayer", config);
      }

      this.$nextTick(() => {
        this.initHeight();
      });
    },
    initHeight() {
      let asideDive = document.getElementById("aside");
      let mDiv = document.getElementById("menu");
      let oDiv = document.getElementById("layer");
      mDiv.style.height = asideDive.offsetHeight - oDiv.offsetHeight + "px";
    },
    // 环形位数图
    drawRing(control) {
      let drawRingWidgetImageToImageResult =
        UIService.getDrawRingWidgetImageToImageResult(
          Math.round(control.config.w),
          Math.round(control.config.barWidth)
        );
      let imgPromise = [drawRingWidgetImageToImageResult];
      let barColor = control.config.barColor;
      let round = control.config.round;
      if (round) {
        let drawRingWidgetDotImageToImageResult =
          UIService.getDrawRingWidgetDotImageToImageResult(
            Math.round(control.config.barWidth)
          );
        imgPromise.push(drawRingWidgetDotImageToImageResult);
      }
      if (
        barColor &&
        control.config.endangle - control.config.startangle < 360
      ) {
        let drawRingWidgetBGImageToImageResult =
          UIService.getDrawRingWidgetBGImageToImageResult(
            Math.round(control.config.w),
            Math.round(control.config.barWidth),
            round,
            control.config.startangle,
            control.config.endangle
          );
        imgPromise.push(drawRingWidgetBGImageToImageResult);
      }
      Promise.all(imgPromise).then((res) => {
        // let imgList = JSON.parse(JSON.stringify(res));
        // if(barColor && control.config.endangle - control.config.startangle >= 360){
        //   // 如果圆环大于等于360度直接复用前景图
        //   imgList.push(JSON.parse(JSON.stringify(imgList[0])));
        // };
        let fileList = res.map((el) => {
          const _key = "files" + this.$store.state.files.index;
          this.$store.dispatch("addFiles", { [_key]: el.base64 });
          delete el.base64;
          return {
            ...el,
            id: _key,
            srcKey: _key,
            name: _key,
          };
        });
        control.custom.forEach((el) => {
          el.imgs = fileList;
        });
        control.custom.forEach((el) => {
          this.$store.dispatch("setProcessFiles", {
            [el.id]: fileList,
          });
        });
        this.$store.dispatch("createProject", {
          resSize: UIService.countZipSize(this.$store.state),
        });
        this.$store.dispatch("addLayer", control);
      });
    },
    drawRing3(control) {
      let totalFileList = [];
      let chartConfig = UIService.get3RingData(
        Math.round(control.config.w),
        Math.round(control.config.barWidth),
        6
      );
      control.custom.forEach((el, index) => {
        let drawRingWidgetImageToImageResult =
          UIService.getDrawRingWidgetImageToImageResult(
            Math.round(chartConfig[index].w),
            Math.round(control.config.barWidth)
          );

        let imgPromise = [drawRingWidgetImageToImageResult];
        let barColor = el.config.barColor;
        let round = el.config.round;
        if (round) {
          let drawRingWidgetDotImageToImageResult =
            UIService.getDrawRingWidgetDotImageToImageResult(
              Math.round(control.config.barWidth)
            );
          imgPromise.push(drawRingWidgetDotImageToImageResult);
        }
        if (barColor) {
          let drawRingWidgetBGImageToImageResult =
            UIService.getDrawRingWidgetBGImageToImageResult(
              Math.round(chartConfig[index].w),
              Math.round(control.config.barWidth),
              round,
              el.config.startangle,
              el.config.endangle
            );
          imgPromise.push(drawRingWidgetBGImageToImageResult);
        }

        /*
        let drawRingWidgetDotImageToImageResult =
          UIService.getDrawRingWidgetDotImageToImageResult(
            Math.round(control.config.barWidth)
          );

        let imgPromise = el.config.round
          ? [
              drawRingWidgetImageToImageResult,
              drawRingWidgetDotImageToImageResult,
            ]
          : [drawRingWidgetImageToImageResult];
        */
        Promise.all(imgPromise).then((res) => {
          let fileList = res.map((item) => {
            const _key = "files" + this.$store.state.files.index;
            this.$store.dispatch("addFiles", { [_key]: item.base64 });
            delete item.base64;
            return {
              ...item,
              id: _key,
              srcKey: _key,
              name: _key,
            };
          });
          el.imgs = fileList;
          this.$store.dispatch("setProcessFiles", {
            [el.id]: fileList,
          });
          totalFileList = totalFileList.concat(fileList);
          this.$store.dispatch("createProject", {
            resSize: UIService.countZipSize(this.$store.state),
          });
          if (index == 2) {
            this.$store.dispatch("addLayer", control);
          }
        });
      });
    },
    // 线性位数图
    drawProgressbar(control) {
      let drawBarWidgetImageToImageResult =
        UIService.drawBarWidgetImageToImageResult(
          Math.round(control.config.w),
          Math.round(control.config.barWidth)
        );
      let drawBarWidgetWithDotImageToImageResult =
        UIService.drawBarWidgetWithDotImageToImageResult(
          Math.round(control.config.w),
          Math.round(control.config.barWidth)
        );
      let drawBarWidgetSemicircleDotImageToImageResultOne,
        drawBarWidgetSemicircleDotImageToImageResultTwo;
      // 根据当前线形图的方向绘制半圆
      if ([0, 1].includes(control.config.r)) {
        // 水平
        drawBarWidgetSemicircleDotImageToImageResultOne =
          UIService.drawBarWidgetSemicircleDotImageToImageResult(
            Math.round(control.config.barWidth),
            "horizontal",
            1
          );
        drawBarWidgetSemicircleDotImageToImageResultTwo =
          UIService.drawBarWidgetSemicircleDotImageToImageResult(
            Math.round(control.config.barWidth),
            "horizontal",
            2
          );
      } else if ([2, 3].includes(control.config.r)) {
        // 垂直
        drawBarWidgetSemicircleDotImageToImageResultOne =
          UIService.drawBarWidgetSemicircleDotImageToImageResult(
            Math.round(control.config.barWidth),
            "vertical",
            1
          );
        drawBarWidgetSemicircleDotImageToImageResultTwo =
          UIService.drawBarWidgetSemicircleDotImageToImageResult(
            Math.round(control.config.barWidth),
            "vertical",
            2
          );
      }

      let imgPromise = control.config.round
        ? [
            // drawBarWidgetImageToImageResult,
            drawBarWidgetWithDotImageToImageResult,
            drawBarWidgetSemicircleDotImageToImageResultOne,
            drawBarWidgetSemicircleDotImageToImageResultTwo,
          ]
        : [drawBarWidgetImageToImageResult];

      Promise.all(imgPromise).then((res) => {
        let fileList = res.map((el) => {
          const _key = "files" + this.$store.state.files.index;
          this.$store.dispatch("addFiles", { [_key]: el.base64 });
          delete el.base64;
          return {
            ...el,
            id: _key,
            srcKey: _key,
            name: _key,
          };
        });
        control.custom.forEach((el) => {
          el.imgs = fileList;
        });
        control.custom.forEach((el) => {
          this.$store.dispatch("setProcessFiles", {
            [el.id]: fileList,
          });
        });
        this.$store.dispatch("createProject", {
          resSize: UIService.countZipSize(this.$store.state),
        });
        this.$store.dispatch("addLayer", control);
      });
    },
  },
  mounted() {
    this.copyLayer = JSON.parse(JSON.stringify(this.$store.state.layer));
    let asideDive = document.getElementById("aside");
    let mDiv = document.getElementById("menu");
    let oDiv = document.getElementById("layer");
    let moveDiv = document.getElementById("move");
    //设置横纵坐标的空值
    let oDivY = "";
    mDiv.style.height = asideDive.offsetHeight - oDiv.offsetHeight + "px";
    //鼠标拖动事件
    moveDiv.onmousedown = function (ev) {
      //解决浏览器兼容性问题
      let oEvent = ev || event;
      //记录之前的按键横纵距离减div边框横纵距离（就是div到鼠标点击的横纵距离）
      oDivY = oEvent.clientY - oDiv.offsetTop;
      //鼠标移动时事件
      document.onmousemove = function (ev) {
        //解决浏览器兼容性问题
        let oEvent = ev || event;
        //让当前移动的位置等于移动当前位置减去之前的div到鼠标点击的横纵距离+单位px
        oDiv.style.top =
          (oEvent.clientY - oDivY < 200 ? 200 : oEvent.clientY - oDivY) + "px";
        mDiv.style.height = asideDive.offsetHeight - oDiv.offsetHeight + "px";
      };

      //鼠标脱离事件
      document.onmouseup = function () {
        //让脱离的时候全部东西为空   保证松手后不会继续跟着鼠标移动
        document.onmousemove = null;
        document.onmouseup = null;
        //阻止默认事件
        return false;
      };
    };
  },
};
</script>


<style lang="scss" scoped>
.aside-menu {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 300px;
  font-size: 12px;
  overflow: hidden;
  z-index: 1;

  .menu {
    background: #141414;
    position: relative;
    height: 100%;
    overflow: auto;
    .menu-title {
      background: #1d1d1d;
      line-height: 30px;
      color: #666666;
      padding: 0 20px;
      margin: 1px 0;
      border-top: 1px solid #454545;
    }
    .menu-content {
      position: absolute;
      top: 32px;
      bottom: 0;
      width: 100%;
      background: #242424;
      border-top: 1px solid #454545;
      overflow-y: scroll;
      overflow-x: hidden;
      padding: 10px 11px 0 11px;

      .el-menu {
        width: 100%;
        height: 36px;
        background: #404040;
        border: none;
        margin-bottom: 6px;
        border-radius: 6px;
      }
      .el-submenu {
        width: 100%;
        margin-bottom: 6px;
        border-radius: 6px;
        ::v-deep .el-menu {
          background: #242424;
        }
        ::v-deep .el-submenu__title {
          height: 36px;
          line-height: 36px;
          border-radius: 6px;
          background: #404040;
          span {
            color: #fff;
          }
        }
        ::v-deep .el-submenu__title:hover {
          background: #404040;
        }
        .el-menu-item-group {
          background: #242424;
        }
        .el-menu-item {
          height: 48px;
          line-height: 48px;
          background: #242424;
          padding: 0 !important;
          margin-bottom: 8px;
        }
        .el-menu-item:hover {
          background: #242424;
        }
        .menus {
          width: 100%;
          margin: 0 0 8px 0;
          color: #999999;
          font-weight: 500;
          padding: 0 15px;
          cursor: pointer;
          overflow: hidden;
          line-height: 48px;
          position: relative;
          background: #353535;
          border-radius: 5px;
          font-size: 14px;
          border: 1px solid transparent;
          img {
            position: absolute;
            left: 15px;
            top: 8px;
          }
          span {
            float: right;
          }
          &.hover {
            background: #404040;
            box-shadow: 0px 6px 10px 0px rgba(0, 0, 0, 0.2);
            border-radius: 6px;
            border: 1px solid #808080;
          }
        }
      }
    }
  }
  .layer-box {
    position: absolute;
    top: 500px;
    bottom: 0;
    left: 0;
    width: 300px;
    z-index: 1;
    background: #242424;
    .layer {
      position: relative;
      height: 100%;
      .move {
        border-top: 1px solid #454545;
        height: 20px;
        color: #999;
        text-align: center;
        line-height: 20px;
        cursor: ns-resize;
        .line-box {
          display: inline-block;
          position: relative;
          width: 20px;
          .line {
            height: 1px;
            background: #666666;
            margin: 2px;
          }
        }
      }
      .layer-title {
        background: #1d1d1d;
        line-height: 30px;
        color: #666666;
        padding: 0 20px;
        // margin: 1px 0 10px 0;
        border-top: 1px solid #454545;
        border-bottom: 1px solid #454545;
      }
      .aodTitle{
        line-height: 30px;
        span{
          display: inline-block;
          line-height: 30px;
          width: 49%;
          text-align: center;
          color:#555;
        }
        .activeTitle{
          color: #fff;
          background: #7f7f7f;
          border-radius: 5px;
        }
      }
    }
  }
}

.no-menu {
  width: 72px;
}
</style>



// WEBPACK FOOTER //
// src/components/layout/AsideMenu.vue