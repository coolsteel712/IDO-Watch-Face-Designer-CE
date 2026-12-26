<template>
  <div class="panel">
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.zuobiao')}}</div>
    </el-col>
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
          <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.w" @change="changeStore('w')" @focus="onInput()" @blur="onBlur()" />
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
          <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.h" @change="changeStore('h')" @focus="onInput()" @blur="onBlur()" />
          <span class="unit">px</span>
        </div>
      </div>
    </el-col>
    <el-col :span="12" v-if="!$store.state.isLvgl && project.watchInfo.projectType != 3 ">
      <div class="panel-content">
        <div class="items-label">
          <span>r</span>
        </div>
        <div class="items-value">
          <el-select style="width: 100%" v-model="copySetting.config.r" @change="changeStore('r')">
            <el-option v-for="(opt, _opt) in rotateList" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
          </el-select>
        </div>
      </div>
    </el-col>
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.shujuleixing')}}</div>
      <div class="panel-content">
        <el-select clearable style="width: 100%" v-model="copySetting.config.dataType" @change="changeStore()">
          <el-option v-for="(opt, _opt) in setting.progressDataType" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col :span="24" v-if="$store.state.isLvgl || project.watchInfo.projectType == 3">
      <div class="panel-title">{{$t('panelFolder.jindutiaofangxiang')}}</div>
      <div class="panel-content">
        <el-select clearable style="width: 100%" v-model="copySetting.config.style" @change="changeStoreStyle">
          <el-option v-for="(opt, _opt) in styleList" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
        </el-select>
      </div>
    </el-col>
    <template v-if="!(project.watchInfo.projectType == 3 && copySetting.config.dataType == 'battery')">
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.jindutiaoyanse')}}</div>
        <div class="panel-content">
          <HtColor :disableClear="true" :selectValue="copySetting.config.barValueColor" @change="changeBarValueColor" />
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.jinducaoyanse')}}</div>
        <div class="panel-content">
          <HtColor :selectValue="copySetting.config.barColor" @change="changeBarColor" />
        </div>
      </el-col>
      <el-col :span="24">
        <div class="panel-title">{{$t('panelFolder.beijingyanse')}}</div>
        <div class="panel-content">
          <HtColor :selectValue="copySetting.config.bgrender" @change="changeBgColor" />
        </div>
      </el-col>
    </template>
    <!-- 思澈电量 -->
    <template v-if="project.watchInfo.projectType == 3 && copySetting.config.dataType == 'battery'">
      <div class="panel-title" style="width:100%;display:flex;justify-content: space-between;align-items:center;">
        <div>{{$t('panelFolder.qjqjs')}}</div>
        <i @click="zoneAdd" style="color:#fff;font-size:20px;line-height:32px;cursor: pointer" class="el-icon-circle-plus-outline"></i>
      </div>
      <el-col :span="24" v-for="(item,i) in copySetting.config.zone" :key="i+'progressbar'">
        <div class="panel-content">
          <div class="panel-title">{{$t('panelFolder.qjdy')}}</div>
          <div class="panel-content">
            <HtColor :disableClear="true" :selectValue="item.zone_color" @change="(color) => changeZoneColor(color, i)" />
          </div>
          <el-input :disabled="i == 0" style="width:100px" oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.zone[i].start"
            @change="changeStore()" />
          <span> - </span>
          <el-input :disabled="i == copySetting.config.zone.length - 1" style="width:100px" oninput="value=value.replace(/[^\d]/g,'')"
            v-model="copySetting.config.zone[i].end" @change="changeStore()" />
          <i v-if="i != 0" @click="zoneDelete(i)" style="color:#fff;font-size:20px;margin:0 10px;line-height:32px;cursor: pointer;" class="el-icon-remove-outline"></i>
        </div>
      </el-col>

      <el-col :span="24">
        <div class="panel-title">{{$t('panelFolder.beijingyanse')}}</div>
        <div class="panel-content">
          <HtColor :selectValue="copySetting.config.barColor" @change="changeBarColor" />
        </div>
      </el-col>
    </template>

    <template v-if="project.watchInfo.projectType == 3">
      <el-col :span="24">
        <div class="panel-title">{{$t('panelFolder.qjbtmd')}}</div>
        <div class="panel-content" style="height:50px;">
          <el-slider :max="100" v-model="copySetting.config.fg_opa" @change="changeStore" style="margin:0 20px;" :marks="marks"></el-slider>
        </div>
      </el-col>
      <el-col :span="24">
        <div class="panel-title">{{$t('panelFolder.bjbtmd')}}</div>
        <div class="panel-content" style="height:50px;">
          <el-slider :max="100" v-model="copySetting.config.bg_opa" @change="changeStore" style="margin:0 20px;" :marks="marks"></el-slider>
        </div>
      </el-col>
    </template>

    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.kuandu')}}</div>
      <div class="panel-content">
        <el-input-number @change="changeStore('barWidth')" v-model="copySetting.config.barWidth" :step="2" step-strictly @focus="onInput()" @blur="onBlur()">
        </el-input-number>
      </div>
    </el-col>
    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.duandian')}}</div>
      <div class="panel-content">
        <el-button-group style="width: 100%">
          <el-button :class="{ primary: copySetting.config.round }" size="mini" @click="changeRound(true)">
            <img src="@/assets/icon/icon_roundedcorners1.svg" alt="" style="position: absolute; left: 16px; top: 7px" />
            {{$t('panelFolder.yuanjiao')}}
          </el-button>
          <el-button :class="{ primary: !copySetting.config.round }" @click="changeRound(false)" size="mini">
            <img src="@/assets/icon/icon_rightangle2.svg" alt="" style="position: absolute; left: 16px; top: 7px" />
            {{$t('panelFolder.zhijiao')}}
          </el-button>
        </el-button-group>
      </div>
    </el-col>

    <el-col :span="24" v-if="project.watchInfo.projectType == 3 && copySetting.config.round">
      <div class="panel-title">{{$t('panelFolder.yjbj')}}</div>
      <div class="panel-content">
        <el-input-number @change="changeStore('radius_circle')" v-model="copySetting.config.radius_circle" :step="1" step-strictly @focus="onInput()" @blur="onBlur()">
        </el-input-number>
      </div>
    </el-col>

    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.shujuyulan')}}</div>
      <el-input oninput="value=value.replace(/[^\d]/g,'')" :placeholder="$t('panelFolder.qingshuru')" @change="changeStore" v-model="copySetting.config.yl"
        class="input-with-select" @focus="onInput()" @blur="onBlur()">
        <el-button slot="append">%</el-button>
      </el-input>
    </el-col>
  </div>
</template>

<script>
import ProtocolUtil from "@/utils/ProtocolUtil";
import UIService from "@/service/UIService";
import HtColor from "@/components/common/HtColor";
export default {
  name: "ProgressbarPanel",
  components: { HtColor },
  data() {
    return {
      copySetting: null,
      rotateList: [
        {
          label: "0°",
          value: 0,
        },
        {
          label: "90°",
          value: 90,
        },
        {
          label: "180°",
          value: 180,
        },
        {
          label: "270°",
          value: 270,
        },
        {
          label: "360°",
          value: 360,
        },
      ],
      styleList: [
        { label: this.$t("panelFolder.style0"), value: 0 },
        { label: this.$t("panelFolder.style1"), value: 1 },
        { label: this.$t("panelFolder.style2"), value: 2 },
        { label: this.$t("panelFolder.style3"), value: 3 },
      ],
      styleObj: {
        0: 0,
        1: 180,
        2: 90,
        3: 270,
      },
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
      this.init();
    },
  },
  created() {
    this.copySetting = Object.assign({}, this.panelSetting);
    if (!this.copySetting.config.zone) {
      this.copySetting.config.zone = [
        {
          zone_num: 1,
          start: 0,
          end: 100,
          zone_color: "#FF0000",
        },
      ];
    }
    if (this.copySetting.config.style == undefined) {
      this.copySetting.config.style = 0;
    }
    
    this.changeStore();

    this.init();
    this.initProgressDataType();
  },
  mounted(){
    if(this.project.watchInfo.projectType == 3){
      this.styleList = [
        { label: this.$t("panelFolder.style0"), value: 0 },
        { label: this.$t("panelFolder.style2"), value: 2 },
      ];
    }
  },
  methods: {
    zoneDelete(i) {
      if (this.copySetting.config.zone.length > 1) {
        this.copySetting.config.zone.splice(i, 1);
      }
      this.copySetting.config.zone.forEach((item, i) => {
        if (i == 0) {
          item.start = 0;
        }
        if (i == this.copySetting.config.zone.length - 1) {
          item.end = 100;
        }
      });
      this.changeStore();
    },
    zoneAdd() {
      this.copySetting.config.zone.push({
        zone_num: this.copySetting.config.zone.length,
        start: 0,//this.copySetting.config.zone[this.copySetting.config.zone.length - 1].end
        end: 0,
        zone_color: "#00FF00",
      });
      this.copySetting.config.zone.forEach((item, i) => {
        if (i == 0) {
          item.start = 0;
        }
        if (i == this.copySetting.config.zone.length - 1) {
          item.end = 100;
        }
      });
      this.changeStore();
    },
    onInput() {
      this.$store.dispatch("setKeyboard", false);
    },
    onBlur() {
      this.$store.dispatch("setKeyboard", true);
    },
    changeStoreStyle(e) {
      this.copySetting.config.r = this.styleObj[e];
      this.changeStore("r");
    },
    changeRound(status) {
      if (this.copySetting.config.round != status) {
        this.copySetting.config.round = status;
        this.changeStore();
      }
    },
    changeBarColor(color) {
      this.copySetting.config.barColor = color;
      this.changeStore();
    },
    changeBarValueColor(color) {
      this.copySetting.config.barValueColor = color;
      this.changeStore();
    },
    changeColor(color, item) {
      this.copySetting.config[item] = color;
      this.changeStore();
    },
    changeZoneColor(color, i) {
      this.copySetting.config.zone[i].zone_color = color;
      this.changeStore();
    },
    changeBgColor(color) {
      this.copySetting.config.bgcolor = color;
      this.copySetting.config.bgrender = color;
      this.changeStore();
    },
    //   获取数据类型
    initProgressDataType() {
      if (!this.setting.progressDataType.length) {
        let params = {
          firmwareId: this.project.watchInfo.firmwareId,
          controlCode:
            this.copySetting.type == "image"
              ? this.copySetting.tag || "shortcut"
              : this.copySetting.type,
          controlId: this.copySetting.controlId || "",
        };
        UIService.getDialDataOption(params).then((res) => {
          if (res.success) {
            let result = res.result;
            if (result && result.items && result.items.length > 0) {
              this.$store.dispatch("setSetting", {
                progressDataType: result.items.map((el) => {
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
    init() {
      // if (!this.setting.image.length) {
      //   UIService.getDialFunction(this.project.watchInfo.deviceId).then(
      //     (res) => {
      //       if (res.success) {
      //         let result = res.result;
      //         if (result && result.items && result.items.length > 0) {
      //           this.$store.dispatch("setSetting", {
      //             image: result.items.map((el) => {
      //               return {
      //                 label: el.funcName,
      //                 value: el.funcCode,
      //               };
      //             }),
      //           });
      //         }
      //       } else {
      //         UIService.uiMessageError(res);
      //       }
      //     }
      //   );
      // }
    },
    changeStore(type) {
      if (type == "r") {
        // 水平方向时，w > h
        // 垂直方向时，h > w
        let flag =
          (this.copySetting.config.r % 180 > 0 &&
            this.copySetting.config.w > this.copySetting.config.h) ||
          (this.copySetting.config.r % 180 == 0 &&
            this.copySetting.config.h > this.copySetting.config.w);
        if (flag) {
          [
            this.copySetting.config.x,
            this.copySetting.config.y,
            this.copySetting.config.w,
            this.copySetting.config.h,
          ] = [
            this.copySetting.config.y,
            this.copySetting.config.x,
            this.copySetting.config.h,
            this.copySetting.config.w,
          ];
        }
        if ([0, 180, 360].includes(this.copySetting.config.r)) {
          this.copySetting.config.h = this.copySetting.config.barWidth;
        } else {
          this.copySetting.config.w = this.copySetting.config.barWidth;
        }
      }
      if (type == "barWidth") {
        if ([0, 180, 360].includes(this.copySetting.config.r)) {
          this.copySetting.config.h = this.copySetting.config.barWidth;
        } else {
          this.copySetting.config.w = this.copySetting.config.barWidth;
        }
      }
      if (type == "radius_circle") {
        this.copySetting.config.radius_circle = this.copySetting.config.radius_circle;
      }
      if (type == "w" && [90, 270].includes(this.copySetting.config.r)) {
        this.copySetting.config.barWidth = this.copySetting.config.w;
      }
      if (type == "h" && [0, 180, 360].includes(this.copySetting.config.r)) {
        this.copySetting.config.barWidth = this.copySetting.config.h;
      }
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
    line-height: 40px;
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
  ::v-deep .el-input-group__append,
  ::v-deep .el-input-group__prepend {
    background: #404040;
    border: 1px solid #4f4f4f;
    border-left: none;
  }
  ::v-deep .el-button-group > .el-button {
    width: 50%;
    background: transparent;
    color: #cccccc;
    border: 1px solid #4f4f4f;
    padding: 8.5px;
  }
  .primary {
    background: #418af3 !important;
    color: #fff !important;
  }
}
</style>


// WEBPACK FOOTER //
// src/components/Panel/ProgressbarPanel.vue