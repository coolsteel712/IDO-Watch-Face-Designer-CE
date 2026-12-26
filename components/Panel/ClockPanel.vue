<template>
  <div class="panel">
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.zuobiao')}}</div>
    </el-col>
    <template v-if="copySetting.select == null">
      <el-col :span="12">
        <div class="panel-content">
          <div class="items-label">
            <span>x</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.x" @change="changeStore" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-content">
          <div class="items-label">
            <span>y</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.y" @change="changeStore" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-content">
          <div class="items-label">
            <span>w</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.w" @change="changeStore" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-content">
          <div class="items-label">
            <span>h</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.h" @change="changeStore" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
    </template>
    <template v-if="copySetting.select != null">
      <el-col :span="12">
        <div class="panel-content">
          <div class="items-label">
            <span>x</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.x" @change="changeChild" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-content">
          <div class="items-label">
            <span>y</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.y" @change="changeChild" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-content">
          <div class="items-label">
            <span>w</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.w" @change="changeChild" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-content">
          <div class="items-label">
            <span>h</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.h" @change="changeChild" disabled @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
    </template>

    <!-- <template v-if="copySetting.select == null"> -->
    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.zitileixing')}}</div>
      <div class="panel-content">
        <el-select clearable v-model="copySetting.config.fontFamily" @change="chagneFontFamily" style="width: 100%">
          <el-option v-for="(item,index) in fontFamilyArr" :key="index" :label="item.label" :value="item.value"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.zitiyanse')}}</div>
      <div class="panel-content">
        <HtColor :selectValue="copySetting.config.fgcolor" @change="changeColor" />
      </div>
    </el-col>
    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.zitidaxiao')}}</div>
      <div class="panel-content">
        <div>
          <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.fontSize" @change="chagneFontSize" @focus="onInput()" @blur="onBlur()" />
          <span class="unit">px</span>
        </div>
      </div>
    </el-col>
    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.zitijianju')}}</div>
      <div class="panel-content">
        <div>
          <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.letterSpacing" @change="chagneLetterSpacing" @focus="onInput()"
            @blur="onBlur()" />
          <span class="unit">px</span>
        </div>
      </div>
    </el-col>
    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.ziticuxi')}}</div>
      <div class="panel-content">
        <el-select clearable v-model="copySetting.config.fontWeight" @change="chagneFontWeight" style="width: 100%">
          <el-option label="300" value="300"></el-option>
          <el-option label="600" value="600"></el-option>
          <el-option label="900" value="900"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.duiqifangshi')}}</div>
      <div class="panel-content">
        <el-select clearable v-model="copySetting.config.align" @change="changeType" style="width: 100%">
          <el-option :label="$t('panelFolder.zuoduiqi')" value="left"></el-option>
          <el-option :label="$t('panelFolder.youduiqi')" value="right"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.beijingyanse')}}</div>
      <div class="panel-content">
        <HtColor :selectValue="copySetting.config.fgrender" @change="changeBgColor" />
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType == 3">
      <div class="panel-title">{{$t('panelFolder.wztmd')}}</div>
      <div class="panel-content" style="height:50px;">
        <el-slider v-model="copySetting.config.fg_opa" :max="100" style="margin:0 20px;" @change="changeStore" :marks="marks"></el-slider>
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType == 3">
      <div class="panel-title">{{$t('panelFolder.bjtmd')}}</div>
      <div class="panel-content" style="height:50px;">
        <el-slider v-model="copySetting.config.bg_opa" :max="100" style="margin:0 20px;" @change="changeStore" :marks="marks"></el-slider>
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType == 3">
      <div class="panel-title">{{$t('panelFolder.shizhongleixing')}}</div>
      <div class="panel-content">
        <el-select v-model="copySetting.config.szlx" @change="changeSzlx" style="width: 100%">
          <el-option label="常规时间" value="clock"></el-option>
          <el-option label="日出" value="sunrise"></el-option>
          <el-option label="日落" value="sunset"></el-option>
          <!-- <el-option label="睡眠时间" value="sleep"></el-option> 需要的是 12h40m 这种格式，暂不支持-->
        </el-select>
      </div>
    </el-col>
    <el-col :span="24" v-if="!['sunrise','sunset'].includes(copySetting.config.szlx)">
      <div class="panel-title">{{$t('panelFolder.shujugeshi')}}</div>
      <div class="panel-content">
        <el-select v-model="copySetting.config.sjgs" @change="changeType" style="width: 100%">
          <el-option label="HH:MM:SS" value="1"></el-option>
          <el-option label="HH:MM" value="2"></el-option>
          <el-option label="HHMM" value="3"></el-option>
          <!-- <el-option label="HH:SS" value="3"></el-option> -->
          <!-- <el-option label="MM:SS" value="4"></el-option> -->
          <el-option label="HH" value="5"></el-option>
          <el-option label="MM" value="6"></el-option>
          <el-option label="SS" value="7"></el-option>
          <el-option label="-" value="8"></el-option>
        </el-select>
      </div>
    </el-col>

    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.shijiaxuanxiang')}}</div>
      <div class="panel-content">
        <el-checkbox-group v-model="copySetting.config.sjxx" @change="changeApm">
          <el-checkbox label="apm" :disabled="hasApm">AMPM</el-checkbox>
          <!-- <el-checkbox label="apm">AMPM</el-checkbox> -->
          <!-- <el-checkbox label="link">分隔符</el-checkbox> -->
        </el-checkbox-group>
      </div>
    </el-col>
    <el-col :span="12" v-if="![1,2,3,8,'1','2','3','8'].includes(copySetting.config.sjgs)">
      <div class="panel-title">{{$t('panelFolder.weixuanxiang')}}</div>
      <div class="panel-content">
        <el-checkbox-group v-model="copySetting.config.bit" @change="changeStore">
          <el-checkbox label="hi">{{$t('panelFolder.gaowei')}}</el-checkbox>
          <el-checkbox label="lo">{{$t('panelFolder.diwei')}}</el-checkbox>
        </el-checkbox-group>
      </div>
    </el-col>
    <!-- </template> -->
    <el-col :span="24" v-if="project.watchInfo.projectType != 3">
      <div class="panel-title">{{$t('panelFolder.sucaizhuanbmpgeshi')}}</div>
      <div class="panel-content">
        <el-checkbox v-model="copySetting.config.toBmp" @change="changeToBmp" label="toBmp">{{$t('panelFolder.zhuanbmpgeshi')}}</el-checkbox>
      </div>
    </el-col>

    <el-col :span="24" style="border-top: 1px solid #404040; padding-top: 20px; margin-top: 20px">
      <div class="panel-title">{{$t('panelFolder.shujuyulan')}}</div>
      <div class="panel-content">
        <!-- <el-input v-model="copySetting.config.yl" @change="changeStore">
        </el-input> -->
        <el-time-picker clearable style="width: 100%" @change="changeStore" @focus="onInput()" @blur="onBlur()" v-model="copySetting.config.yl" value-format="HH:mm:ss"
          :placeholder="$t('panelFolder.renyishijiandian')">
        </el-time-picker>
      </div>
    </el-col>
    <object id="dlgHelper" classid="clsid:3050f819-98b5-11cf-bb82-00aa00bdce0b" width="0px" height="0px">
    </object>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
import ApiService from "@/service/ApiService";
import HtColor from "@/components/common/HtColor";
export default {
  name: "ScalePanel",
  components: { HtColor },
  data() {
    return {
      copySetting: null,
      childConfig: {
        x: 0,
        y: 0,
        h: 0,
        w: 0,
      },
      fontFamilyArr: this.$store.state.fontsArr,
      marks: {
        0: {
          style: {
            color: "#fff",
          },
          label: this.$createElement("strong", "0"),
        },
        100: {
          style: {
            color: "#fff",
          },
          label: this.$createElement("strong", "100"),
        },
      },
    };
  },
  props: {
    panelSetting: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  computed: {
    hasApm() {
      let clocks = this.$store.state.layer.filter((el) => el.type == "clock");
      let status = false;
      clocks.forEach((el) => {
        if (el.id != this.copySetting.id) {
          el.custom.forEach((item) => {
            if (item.type == "apm" && item.show) {
              status = true;
            }
          });
          el.default.forEach((item) => {
            if (item.type == "apm" && item.show) {
              status = true;
            }
          });
        }
      });
      return status;
    },
    project() {
      return this.$store.state.project;
    },
    setting() {
      return this.$store.state.setting;
    },
  },
  watch: {
    panelSetting: function () {
      this.copySetting = Object.assign({}, this.panelSetting);
      this.initChildConfig();
      this.init();
    },
  },
  created() {
    this.copySetting = Object.assign({}, this.panelSetting);
    this.initChildConfig();
    this.init();
    // this.getAllFonts();
  },
  mounted() {},
  methods: {
    onInput() {
      this.$store.dispatch("setKeyboard", false);
    },
    onBlur() {
      this.$store.dispatch("setKeyboard", true);
    },
    changeChild() {
      if (this.childConfig.x > this.project.watchInfo.resolutionRatioWide) {
        this.childConfig.x =
          this.project.watchInfo.resolutionRatioWide - this.childConfig.w;
      }
      if (this.childConfig.w > this.project.watchInfo.resolutionRatioWide) {
        this.childConfig.w =
          this.project.watchInfo.resolutionRatioWide - this.childConfig.x;
      }
      if (this.childConfig.y > this.project.watchInfo.resolutionRatioHigh) {
        this.childConfig.y =
          this.project.watchInfo.resolutionRatioHigh - this.childConfig.h;
      }
      if (this.childConfig.h > this.project.watchInfo.resolutionRatioHigh) {
        this.childConfig.h =
          this.project.watchInfo.resolutionRatioHigh - this.childConfig.y;
      }
      if (this.childConfig.x > this.copySetting.config.x) {
        this.childConfig.x =
          Math.round(this.childConfig.x) -
          Math.round(this.copySetting.config.x);
      } else {
        this.childConfig.x = 0;
      }
      if (this.childConfig.y > this.copySetting.config.y) {
        this.childConfig.y =
          Math.round(this.childConfig.y) -
          Math.round(this.copySetting.config.y);
      } else {
        this.childConfig.y = 0;
      }
      this.panelSetting[this.panelSetting.active].forEach((el, index) => {
        if (index == this.panelSetting.select) {
          el.config = Object.assign({}, el, this.childConfig);
        }
      });
      this.changeStore();
    },
    adjustingWidth(configObj) {
      let textDiv = document.createElement("span");
      textDiv.innerText = "4";
      textDiv.style.cssText = `fontSize:${configObj.fontSize}px;fontFamily:${configObj.fontFamily};fontWeight:${configObj.fontWeight};`;
      document.body.appendChild(textDiv);
      let w = (textDiv.offsetWidth + 10) * (configObj.sjgs == "2" ? 5 : 2);
      let h = textDiv.offsetHeight;
      document.body.removeChild(textDiv);
      return {
        w,
        h,
      };
    },
    chagneFontSize(val) {
      this.copySetting.config.fontSize = val;
      this.changeStore();
    },
    chagneLetterSpacing(val) {
      this.copySetting.config.letterSpacing = val;
      this.changeStore();
    },
    chagneFontWeight(val) {
      // let configObj = {
      //   fontSize: this.copySetting.config.fontSize,
      //   fontFamily: this.copySetting.config.fontFamily,
      //   fontWeight: val,
      // };
      // let { w, h } = this.adjustingWidth(configObj);
      this.copySetting.config.fontWeight = val;
      this.changeStore();
    },
    chagneFontFamily(val) {
      // let configObj = {
      //   fontSize: this.copySetting.config.fontSize,
      //   fontFamily: val,
      //   fontWeight: this.copySetting.config.fontWeight,
      // };
      // let { w, h } = this.adjustingWidth(configObj);
      this.copySetting.config.fontFamily = val;
      this.changeStore();
    },
    changeColor(color) {
      this.copySetting.config.fgcolor = color;
      this.changeStore();
    },
    changeBgColor(color) {
      this.copySetting.config.fgrender = color;
      this.changeStore();
    },
    initChildConfig() {
      if (this.copySetting.select != null) {
        const parent = this.copySetting.config;
        this.panelSetting[this.panelSetting.active].forEach((el, index) => {
          if (index == this.panelSetting.select) {
            const child = el.config;
            this.childConfig = {
              x: Math.round(child.x) + Math.round(parent.x),
              y: Math.round(child.y) + Math.round(parent.y),
              w: Math.round(child.w),
              h: Math.round(child.h),
            };
          }
        });
      }
    },
    changeSzlx() {
      this.copySetting.config.sjgs = "2";//这个不能轻易改动，非常规时间时，值必须是这个
      this.changeStore();
    },
    changeType() {
      this.copySetting.custom.forEach((el) => {
        if (el.type == "hms") {
          el.show = this.copySetting.config.sjgs == 1;
        }
        if (el.type == "time") {
          el.show = this.copySetting.config.sjgs == 2;
        }
        if (el.type == "time1") {
          el.show = this.copySetting.config.sjgs == 3;
        }
        if (el.type == "hour") {
          el.show = this.copySetting.config.sjgs == 5;
        }
        if (el.type == "minute") {
          el.show = this.copySetting.config.sjgs == 6;
        }
        if (el.type == "second") {
          el.show = this.copySetting.config.sjgs == 7;
        }
        if (el.show) {
          if (el.imgs.length == 0 && this.copySetting.config.publicImgs) {
            if (this.copySetting.config.publicImgs.length > 0) {
              el.imgs = this.copySetting.config.publicImgs;
              el.imgGroup = this.copySetting.config.publicImgGroup;
            }
          }
          if (el.imgs.length > 0) {
            if (el.type == "time") {
              el.config.w =
                el.imgs[0].width * (String(el.value).length - 1) +
                el.imgs[10].width +
                2;
              el.config.h = el.imgs[0].height;
            } else {
              el.config.w = el.imgs[0].width * String(el.value).length + 2;
              el.config.h = el.imgs[0].height;
            }
          }
        }
      });
      this.copySetting.default.forEach((el) => {
        if (el.type == "hms") {
          el.show = this.copySetting.config.sjgs == 1;
        }
        if (el.type == "time") {
          el.show = this.copySetting.config.sjgs == 2;
        }
        if (el.type == "time1") {
          el.show = this.copySetting.config.sjgs == 3;
        }
        if (el.type == "hour") {
          el.show = this.copySetting.config.sjgs == 5;
        }
        if (el.type == "minute") {
          el.show = this.copySetting.config.sjgs == 6;
        }
        if (el.type == "second") {
          el.show = this.copySetting.config.sjgs == 7;
        }
      });
      this.changeStore();
    },
    changeApm() {
      // if (this.copySetting.config.sjxx.includes("apm")) {
      //   this.copySetting.config.w = 130;
      // } else {
      //   this.copySetting.config.w = 80;
      // }
      this.copySetting.custom.forEach((el) => {
        if (el.type == "apm") {
          el.show = this.copySetting.config.sjxx.includes("apm");
        }
      });
      this.copySetting.default.forEach((el) => {
        if (el.type == "apm") {
          el.show = this.copySetting.config.sjxx.includes("apm");
        }
      });
      this.changeStore();
    },
    getAllFonts() {
      // ApiService.getAllFonts().then((res) => {
      //   if (res.success) {
      //     this.fontFamilyArr = res.result.map((item) => {
      //       return {
      //         label: item,
      //         value: item,
      //       };
      //     });
      //   } else {
      //     UIService.uiMessageError(res);
      //   }
      // });
    },
    init() {
      if (!this.setting.image.length) {
        let params = {
          firmwareId: this.project.watchInfo.firmwareId,
          controlId: this.copySetting.controlId,
        };
        UIService.getDialFunction(params).then((res) => {
          if (res.success) {
            let result = res.result;
            if (result && result.items && result.items.length > 0) {
              this.$store.dispatch("setSetting", {
                image: result.items.map((el) => {
                  return {
                    label: el.funcName,
                    value: el.funcCode,
                  };
                }),
              });
            }
          } else {
            UIService.uiMessageError(res);
          }
        });
      }
    },
    changeStore() {
      // 固定位置的时候判断是否需要回弹子控件
      if (this.copySetting.config.sjxx.includes("apm")) {
        this.copySetting[this.copySetting.active].forEach((el, index) => {
          if (
            el.show &&
            index &&
            this.copySetting.config.x + el.config.x + el.config.w >
              this.project.watchInfo.resolutionRatioWide
          ) {
            el.config.x = this.copySetting.config.w - el.config.w;
          }
          if (
            el.show &&
            index &&
            this.copySetting.config.y + el.config.y >
              this.project.watchInfo.resolutionRatioHigh
          ) {
            el.config.y = this.copySetting.config.h - el.config.h;
          }
        });
      }
      // 日出和日落，需要无数据图片--
      if(['sunrise','sunset'].includes(this.copySetting.config.szlx)){
        this.copySetting[this.copySetting.active].forEach((el, _el) => {
            el.limit = 12;
        });
      }else{
        this.copySetting[this.copySetting.active].forEach((el, _el) => {
          if(["hms","time","time1"].includes(el.type)){
            el.limit = 11;
          }else if(["hour","minute","second"].includes(el.type)){
            el.limit = 10;
          }else  if(["apm"].includes(el.type)){
            el.limit = 2;
          }
        });
      }
      // 从新计算主空间的宽高
      let childArry = [];
      this.copySetting[this.copySetting.active].forEach((el, _el) => {
        if (el.show) {
          childArry.push({
            x: Math.round(el.config.x) + Math.round(this.copySetting.config.x),
            y: Math.round(el.config.y) + Math.round(this.copySetting.config.y),
            w: el.config.w,
            h: el.config.h,
          });
        }
      });
      const newCountParentXYWH = UIService.countParentXYWH(childArry);

      let statusIndex = 0;
      this.copySetting[this.copySetting.active].forEach((el, _el) => {
        if (el.show) {
          el.config = newCountParentXYWH.childs[statusIndex];
          statusIndex += 1;
        }
      });
      this.copySetting.config.x = newCountParentXYWH.x;
      this.copySetting.config.y = newCountParentXYWH.y;
      this.copySetting.config.w = newCountParentXYWH.w;
      this.copySetting.config.h = newCountParentXYWH.h;
      this.$store.dispatch("changeLayer", this.copySetting);
      this.$store.dispatch("changeEdit", this.copySetting);
    },
    changeToBmp() {
      this.$store.dispatch("changeLayer", this.copySetting);
      this.$store.dispatch("changeEdit", this.copySetting);
    },
  },
};
</script>
<style lang="scss" scoped>
.panel {
  position: relative;
  .panel-title {
    line-height: 30px;
    font-size: 14px;
    color: #cccccc;
  }
  .panel-content {
    margin-bottom: 10px;
    position: relative;
    overflow: hidden;
    .items-label {
      width: 30px;
      line-height: 30px;
      text-align: center;
      float: left;
      font-size: 14px;
    }
    .items-value {
      float: left;
      width: calc(100% - 30px);
      ::v-deep .el-input__inner {
        padding: 0 25px 0 5px;
      }
    }
    .unit {
      position: absolute;
      right: 10px;
      top: 8px;
    }
  }
}
</style>


// WEBPACK FOOTER //
// src/components/Panel/ClockPanel.vue