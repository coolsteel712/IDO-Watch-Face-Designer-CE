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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.w" @change="changeStore('editWOrH')" @focus="onInput()" @blur="onBlur()" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.h" @change="changeStore('editWOrH')" @focus="onInput()" @blur="onBlur()" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.h" @change="changeChild" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
    </template>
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
        <el-slider v-model="copySetting.config.fg_opa" :max="100" @change="changeStore" style="margin:0 20px;" :marks="marks"></el-slider>
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType == 3">
      <div class="panel-title">{{$t('panelFolder.bjtmd')}}</div>
      <div class="panel-content" style="height:50px;">
        <el-slider v-model="copySetting.config.bg_opa" :max="100" @change="changeStore" style="margin:0 20px;" :marks="marks"></el-slider>
      </div>
    </el-col>
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.riqigeshi')}}</div>
      <div class="panel-content">
        <el-select v-model="copySetting.config.sjgs" @change="changeType" style="width: 100%">
          <el-option label="MM/DD" value="0"></el-option>
          <el-option label="DD/MM" value="1"></el-option>
          <el-option label="YYYY" value="2"></el-option>
          <el-option label="YY" value="7" v-if="project.watchInfo.projectType == 3"></el-option>
          <el-option label="MM" value="3"></el-option>
          <el-option label="DD" value="4"></el-option>
          <el-option v-if="$store.state.isLvgl" label="MM+DD+WEEK" value="6"></el-option>
          <el-option label="-" value="5"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType == 3 && (copySetting.config.sjgs == 0 || copySetting.config.sjgs == 1)">
      <div class="panel-title">{{$t('panelFolder.fengefu')}}</div>
      <div class="panel-content">
        <el-select v-model="copySetting.config.date_format" @change="changeType" style="width: 100%">
          <el-option label="无" value="0"></el-option>
          <el-option label="-" value="1"></el-option>
          <el-option label="/" value="2"></el-option>
        </el-select>
      </div>
    </el-col>
    <!-- 仅LVGL项目下显示 -->
    <el-col :span="24" v-if="project.watchInfo.projectType == 3 && copySetting.config.sjgs == 3">
      <div class="panel-title">{{$t('panelFolder.yuefenfengge')}}</div>
      <div class="panel-content">
        <el-select v-model="copySetting.config.dmonth" @change="changeStore" style="width: 100%">
          <el-option label="JAN" value="1"></el-option>
          <el-option label="jan" value="2"></el-option>
          <el-option label="Jan" value="3"></el-option>
          <el-option label="JANUARY" value="4"></el-option>
          <el-option label="january" value="5"></el-option>
          <el-option label="January" value="6"></el-option>
        </el-select>
      </div>
    </el-col>
    <!-- 仅LVGL项目下显示 -->
    <el-col :span="24" v-if="$store.state.isLvgl && copySetting.config.sjgs == 3">
      <div class="panel-title">{{$t('panelFolder.yuefenfengge')}}</div>
      <div class="panel-content">
        <el-select v-model="copySetting.config.dmonth" @change="changeStore" style="width: 100%">
          <el-option label="JAN" value="0"></el-option>
          <el-option label="Jan" value="1"></el-option>
          <el-option label="january" value="2"></el-option>
          <el-option label="January" value="3"></el-option>
          <el-option label="JANUARY" value="4"></el-option>
          <el-option label="jan" value="5"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col :span="24" v-if="$store.state.isLvgl && copySetting.config.sjgs == 6">
      <div class="panel-title">{{$t('panelFolder.riqijiange')}}</div>
      <div class="panel-content">
        <div>
          <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.icon_num_internal1" @change="chagneInterval1" @focus="onInput()"
            @blur="onBlur()" />
          <span class="unit">px</span>
        </div>
      </div>
    </el-col>
    <el-col :span="24" v-if="$store.state.isLvgl && copySetting.config.sjgs == 6">
      <div class="panel-title">{{$t('panelFolder.xingqijiange')}}</div>
      <div class="panel-content">
        <div>
          <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.icon_num_internal2" @change="chagneInterval2" @focus="onInput()"
            @blur="onBlur()" />
          <span class="unit">px</span>
        </div>
      </div>
    </el-col>

    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.xingqi')}}</div>
      <div class="panel-content">
        <el-checkbox-group style="height:32px;line-height:32px;" v-model="copySetting.config.week" @change="changeWeek"
          :disabled="(project.watchInfo.projectType != 3 && hasWeek) || ($store.state.isLvgl && this.copySetting.config.sjgs == 6)">
          <el-checkbox label="link">{{$t('panelFolder.xianshixingqi')}}</el-checkbox>
        </el-checkbox-group>
      </div>
    </el-col>

    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.xingqifengge')}}</div>
      <div class="panel-content">
        <el-select v-model="copySetting.config.sqxx" @change="changeStore" :disabled="!copySetting.config.week || copySetting.config.sjgs == 6" style="width: 100%">
          <el-option label="MON" value="0"></el-option>
          <el-option label="mon" value="1"></el-option>
          <el-option label="monday" value="2"></el-option>
          <el-option label="Monday" value="3"></el-option>
          <el-option label="MONDAY" value="4"></el-option>
          <el-option label="Mon" value="5"></el-option>
        </el-select>
      </div>
    </el-col>

    <!-- 仅LVGL项目下显示 -->
    <el-col :span="24" v-if="$store.state.isLvgl && (copySetting.config.sjgs == 4 || copySetting.config.week)">
      <div class="panel-title">{{$t('panelFolder.dhbpsz')}}</div>
      <div class="panel-content">
        <el-checkbox-group style="height:32px;line-height:32px;" v-model="copySetting.config.click_color" @change="changeClickColor">
          <el-checkbox label="link">{{$t('panelFolder.sfszdhbp')}}</el-checkbox>
        </el-checkbox-group>
      </div>
    </el-col>
    <!-- <el-col :span="8">
      <div class="panel-title">{{$t('panelFolder.zihaodaxiao')}}</div>
      <div class="panel-content">
        <el-input-number disabled v-model="fontSize" controls-position="right" :min="1" :max="100" @focus="onInput()" @blur="onBlur()"></el-input-number>
      </div>
    </el-col> -->
    <!-- </template> -->

    <el-col :span="24" v-if="project.watchInfo.projectType != 3">
      <div class="panel-title">{{$t('panelFolder.sucaizhuanbmpgeshi')}}</div>
      <div class="panel-content">
        <el-checkbox style="height:32px;line-height:32px;" v-model="copySetting.config.toBmp" @change="changeToBmp"
          label="toBmp">{{$t('panelFolder.zhuanbmpgeshi')}}</el-checkbox>
      </div>
    </el-col>
    <el-col :span="24" style="border-top: 1px solid #404040; padding-top: 20px; margin-top: 20px">
      <div class="panel-title">{{$t('panelFolder.shujuyulan')}}</div>
      <div class="panel-content">
        <!-- <el-input v-model="copySetting.config.yl" @change="changeStore">
        </el-input> -->
        <el-date-picker style="width: 100%" @change="changeStore" v-model="copySetting.config.yl" type="date" :placeholder="$t('panelFolder.xuanzeriqi')"
          @focus="onInput()" @blur="onBlur()">
        </el-date-picker>
      </div>
    </el-col>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
import ApiService from "@/service/ApiService";
import HtColor from "@/components/common/HtColor";
export default {
  name: "ImagePanel",
  components: { HtColor },
  data() {
    return {
      copySetting: null,
      dataTypeList: [],
      dataItemList: [],
      num: 0,
      fontSize: 24,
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
    hasWeek() {
      let clocks = this.$store.state.layer.filter((el) => el.type == "date");
      let status = false;
      clocks.forEach((el) => {
        if (el.id != this.copySetting.id) {
          el.custom.forEach((item) => {
            if (item.type == "week" && item.show) {
              status = true;
            }
          });
          el.default.forEach((item) => {
            if (item.type == "week" && item.show) {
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
  methods: {
    chagneInterval1(val) {
      this.copySetting.config.icon_num_internal1 = val;
      this.changeStore("interval");
    },
    chagneInterval2(val) {
      this.copySetting.config.icon_num_internal2 = val;
      this.changeStore("interval");
    },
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
    changeType() {
      // 如果选择MM+DD+WEEK则默认勾选星期
      if (this.copySetting.config.sjgs == 6) {
        this.copySetting.config.week = true;
      } else {
        this.copySetting.config.week = false;
      }
      this.copySetting[this.copySetting.active].forEach((el, i) => {
        if (el.type == "date" && i == 0) {
          el.show =
            this.copySetting.config.sjgs == "0" &&
            el.name == this.$t("watchConfig.yueri");
        }
        if (el.type == "date" && i == 1) {
          el.show =
            this.copySetting.config.sjgs == "1" &&
            el.name == this.$t("watchConfig.riyue");
        }
        if (el.type == "year") {
          el.show = this.copySetting.config.sjgs == 2;
        }
        if (el.type == "yy") {
          el.show = this.copySetting.config.sjgs == 7;
        }
        if (el.type == "month") {
          el.show = this.copySetting.config.sjgs == 3;
        }
        if (el.type == "day") {
          el.show = this.copySetting.config.sjgs == 4;
        }
        if (el.type == "combine_widget_yue" || el.type == "combine_widget_ri") {
          el.show = this.copySetting.config.sjgs == 6;
        }
        if (el.show) {
          if (el.imgs.length == 0 && this.copySetting.config.publicImgs) {
            if (this.copySetting.config.publicImgs.length > 0) {
              el.imgs = this.copySetting.config.publicImgs;
              el.imgGroup = this.copySetting.config.publicImgGroup;
            }
          }
          if (el.imgs.length > 0) {
            if (el.type == "date") {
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
      this.changeWeek();
    },
    changeWeek() {
      this.copySetting.custom.forEach((el) => {
        if (el.type == "week") {
          el.show = this.copySetting.config.week;
        }
      });
      this.copySetting.default.forEach((el) => {
        if (el.type == "week") {
          el.show = this.copySetting.config.week;
        }
      });

      this.changeStore("dataType");
    },
    changeClickColor(val) {
      this.copySetting.config.click_color = val;
      this.changeStore();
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
      this.copySetting.config.fontWeight = val;
      this.changeStore();
    },
    chagneFontFamily(val) {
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
    getAllFonts() {
      // ApiService.getAllFonts().then((res) => {
      //   if (res.success) {
      //     this.fontFamilyArr = res.result.map(item=>{
      //       return {
      //         label:item,
      //         value:item
      //       }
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
    changeStore(type) {
      // 固定位置的时候判断是否需要回弹子控件
      if (this.copySetting.config.week) {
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
      if (type == "editWOrH") {
        this.copySetting.config.w = Number(this.copySetting.config.w);
        this.copySetting.config.h = Number(this.copySetting.config.h);
        this.copySetting[this.copySetting.active].forEach((el, index) => {
          if (index == this.copySetting.config.sjgs - 1) {
            el.config.w = this.copySetting.config.w;
            el.config.h = this.copySetting.config.h;
          }
        });
      } else if (type == "interval") {
        if (this.copySetting.config.sjgs == 6) {
          let MM = this.copySetting[this.copySetting.active][5];
          let DD = this.copySetting[this.copySetting.active][6];
          let WEEK = this.copySetting[this.copySetting.active][7];
          DD.config.x =
            Number(MM.config.x) +
            Number(MM.config.w) +
            Number(this.copySetting.config.icon_num_internal1);
          WEEK.config.x =
            Number(DD.config.x) +
            Number(DD.config.w) +
            Number(this.copySetting.config.icon_num_internal2);
          this.copySetting.config.w =
            Number(MM.config.w) +
            Number(DD.config.w) +
            Number(WEEK.config.w) +
            Number(this.copySetting.config.icon_num_internal1) +
            Number(this.copySetting.config.icon_num_internal2);
        }
      } else {
        // 从新计算主空间的宽高
        let childArry = [];
        if (this.copySetting.config.sjgs == 6) {
          let MM = this.copySetting[this.copySetting.active][5];
          let DD = this.copySetting[this.copySetting.active][6];
          let WEEK = this.copySetting[this.copySetting.active][7];
          let mmx = Number(this.copySetting.config.x);
          let ddx =
            Number(mmx) +
            Number(MM.config.w) +
            Number(this.copySetting.config.icon_num_internal1);
          let weekx =
            Number(ddx) +
            Number(DD.config.w) +
            Number(this.copySetting.config.icon_num_internal2);
          childArry = [
            {
              x: mmx,
              y:
                Math.round(MM.config.y) + Math.round(this.copySetting.config.y),
              w: MM.config.w,
              h: MM.config.h,
            },
            {
              x: ddx,
              y:
                Math.round(DD.config.y) + Math.round(this.copySetting.config.y),
              w: DD.config.w,
              h: DD.config.h,
            },
            {
              x: weekx,
              y:
                Math.round(WEEK.config.y) +
                Math.round(this.copySetting.config.y),
              w: Math.round(WEEK.config.w),
              h: Math.round(WEEK.config.h),
            },
          ];
        } else {
          this.copySetting[this.copySetting.active].forEach((el, _el) => {
            if (el.show) {
              childArry.push({
                x:
                  Math.round(el.config.x) +
                  Math.round(this.copySetting.config.x),
                y:
                  Math.round(el.config.y) +
                  Math.round(this.copySetting.config.y),
                w: Math.round(el.config.w),
                h: Math.round(el.config.h),
              });
            }
          });
        }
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
      }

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
::v-deep .el-input-number {
  width: 120px;
}
</style>



// WEBPACK FOOTER //
// src/components/Panel/DatePanel.vue