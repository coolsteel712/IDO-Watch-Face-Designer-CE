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
          <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.w" @change="changeWidth" @focus="onInput()" @blur="onBlur()" />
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
          <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.w" @change="changeHeight" @focus="onInput()" @blur="onBlur()" />
          <span class="unit">px</span>
        </div>
      </div>
    </el-col>
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.shujuleixing')}}</div>
      <div class="panel-content">
        <el-select style="width: 100%" v-model="copySetting.config.dataType" @change="changeStore()">
          <el-option v-for="(opt, _opt) in setting.ringDataType" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col :span="24" v-if="$store.state.isLvgl && project.watchInfo.projectType != 3">
      <div class="panel-title">{{$t('panelFolder.jindutiaofangxiang')}}</div>
      <div class="panel-content">
        <el-select style="width: 100%" v-model="copySetting.config.direction" @change="changeStore()">
          <el-option v-for="(opt, _opt) in directionList" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
        </el-select>
      </div>
    </el-col>
    <template v-if="!(project.watchInfo.projectType == 3 && copySetting.config.dataType == 'battery')">
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.qjjdts')}}</div>
        <div class="panel-content">
          <HtColor :disableClear="true" :selectValue="copySetting.config.barValueColor" @change="changeBarValueColor" />
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.bjjdts')}}</div>
        <div class="panel-content">
          <HtColor :selectValue="copySetting.config.barColor" @change="changeBarColor" />
        </div>
      </el-col>
      <el-col :span="24">
        <div class="panel-title">{{$t('panelFolder.bjds')}}</div>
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
      <div class="panel-title">{{$t('panelFolder.qishijiaodu')}}</div>
      <div class="panel-content">
        <el-input-number @change="changeStore" v-model="copySetting.config.startangle" controls-position="right" @focus="onInput()" @blur="onBlur()" :min="0">
        </el-input-number>
      </div>
    </el-col>
    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.zhongzhijiaodu')}}</div>
      <div class="panel-content">
        <el-input-number @change="changeStore" v-model="copySetting.config.endangle" controls-position="right" @focus="onInput()" @blur="onBlur()" :min="0">
        </el-input-number>
      </div>
    </el-col>

    <el-col :span="12" v-if="$store.state.isLvgl">
      <div class="panel-title">{{$t('panelFolder.jianbianqishiyanse')}}</div>
      <div class="panel-content">
        <HtColor :disableClear="true" :selectValue="copySetting.config.change_color0" @change="(color) => changeColor(color, 'change_color0')" />
      </div>
    </el-col>
    <el-col :span="12" v-if="$store.state.isLvgl">
      <div class="panel-title">{{$t('panelFolder.jianbianzhongzhiyanse')}}</div>
      <div class="panel-content">
        <HtColor :selectValue="copySetting.config.change_color1" @change="(color) => changeColor(color, 'change_color1')" />
      </div>
    </el-col>

    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.kuandu')}}</div>
      <div class="panel-content">
        <el-input-number @change="changeStore" v-model="copySetting.config.barWidth" :step="2" step-strictly @focus="onInput()" @blur="onBlur()"></el-input-number>
      </div>
    </el-col>
    <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.duandian')}}</div>
      <div class="panel-content">
        <el-button-group style="width: 100%">
          <el-button :class="{ primary: copySetting.config.round }" size="mini" @click="changeRound(1)">
            <img src="@/assets/icon/icon_roundedcorners1.svg" alt="" style="position: absolute; left: 16px; top: 7px" />
            {{$t('panelFolder.yuanjiao')}}
          </el-button>
          <el-button :class="{ primary: !copySetting.config.round }" @click="changeRound(0)" size="mini">
            <img src="@/assets/icon/icon_rightangle2.svg" alt="" style="position: absolute; left: 16px; top: 7px" />
            {{$t('panelFolder.zhijiao')}}
          </el-button>
        </el-button-group>
      </div>
    </el-col>

    <el-col :span="24" style="padding-bottom: 40px;">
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
  name: "RingPanel",
  components: { HtColor },
  data() {
    return {
      copySetting: null,
      directionList: [
        { value: 1, label: this.$t("panelFolder.nishizhen") },
        { value: 0, label: this.$t("panelFolder.shunshizhen") },
      ],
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
      if (this.copySetting.config.w % 2 != 0) {
        this.copySetting.config.w = Math.round(this.copySetting.config.w) + 1;
      }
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
      this.changeStore();
    }
    this.init();
    this.initProgressDataType();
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
    },
    zoneAdd() {
      this.copySetting.config.zone.push({
        zone_num: this.copySetting.config.zone.length,
        start: 0, //this.copySetting.config.zone[this.copySetting.config.zone.length - 1].end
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
    },
    onInput() {
      this.$store.dispatch("setKeyboard", false);
    },
    onBlur() {
      this.$store.dispatch("setKeyboard", true);
    },
    changeWidth() {
      if (this.copySetting.config.w % 2 != 0) {
        this.copySetting.config.w = Math.round(this.copySetting.config.w) + 1;
      }
      this.changeStore();
    },
    changeHeight() {
      if (this.copySetting.config.w % 2 != 0) {
        this.copySetting.config.w = Math.round(this.copySetting.config.w) + 1;
      }
      this.changeStore();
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
      this.copySetting.config.bgrender = color;
      this.changeStore();
    },
    //   获取数据类型
    initProgressDataType() {
      let params = {
        firmwareId: this.project.watchInfo.firmwareId,
        controlCode:
          this.copySetting.type == "image"
            ? this.copySetting.tag || "shortcut"
            : this.copySetting.type,
        controlId: this.copySetting.controlId || "",
      };
      if (!this.setting.ringDataType.length) {
        UIService.getDialDataOption(params).then((res) => {
          if (res.success) {
            let result = res.result;
            if (result && result.items && result.items.length > 0) {
              this.$store.dispatch("setSetting", {
                ringDataType: result.items.map((el) => {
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
      width: 50px;
      line-height: 30px;
      text-align: center;
      float: left;
      font-size: 14px;
    }
    .items-value {
      float: left;
      width: calc(100% - 50px);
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
// src/components/Panel/RingPanel.vue