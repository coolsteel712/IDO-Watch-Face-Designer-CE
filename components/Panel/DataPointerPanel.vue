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
          <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.h" @change="changeHeight" @focus="onInput()" @blur="onBlur()" />
          <span class="unit">px</span>
        </div>
      </div>
    </el-col>
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.shujuleixing')}}</div>
      <div class="panel-content">
        <el-select style="width: 100%" v-model="copySetting.config.content" @change="changeStore()">
          <el-option v-for="(opt, _opt) in setting.dataPointerDataType" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType != 3">
      <div class="panel-title">{{$t('panelFolder.xuanzhuanfangxiang')}}</div>
      <div class="panel-content">
        <el-select style="width: 100%" v-model="copySetting.config.direction" @change="changeStore">
          <el-option v-for="(opt, _opt) in directionList" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
        </el-select>
      </div>
    </el-col>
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
    <el-col :span="24" v-if="project.watchInfo.projectType != 3">
      <div class="panel-title">{{$t('panelFolder.sucaizhuanbmpgeshi')}}</div>
      <div class="panel-content">
        <el-checkbox v-model="copySetting.config.toBmp" @change="changeStore()" label="toBmp">{{$t('panelFolder.zhuanbmpgeshi')}}</el-checkbox>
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
import UIService from "@/service/UIService";
export default {
  name: "RingPanel",
  data() {
    return {
      copySetting: null,
      directionList: [
        { value: 0, label: this.$t("panelFolder.shunshizhen") },
        { value: 1, label: this.$t("panelFolder.nishizhen") },
      ],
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
      if (this.copySetting.config.h % 2 != 0) {
        this.copySetting.config.h = Math.round(this.copySetting.config.h) + 1;
      }
      this.init();
    },
  },
  created() {
    this.copySetting = Object.assign({}, this.panelSetting);
    this.init();
    this.initDataPointerDataType();
  },
  methods: {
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
      this.copySetting.config.h = this.copySetting.config.w;
      this.changeStore();
    },
    changeHeight() {
      if (this.copySetting.config.h % 2 != 0) {
        this.copySetting.config.h = Math.round(this.copySetting.config.h) + 1;
      }
      this.copySetting.config.w = this.copySetting.config.h;
      this.changeStore();
    },
    changeRound(status) {
      if (this.copySetting.config.round != status) {
        this.copySetting.config.round = status;
        this.changeStore();
      }
    },
    changeColor(color, item) {
      this.copySetting.config[item] = color;
      this.changeStore();
    },
    changeBgColor(color) {
      this.copySetting.config.bgcolor = color;
      this.copySetting.config.bgrender = color;
      this.changeStore();
    },
    //   获取数据类型
    initDataPointerDataType() {
      let params = {
        firmwareId: this.project.watchInfo.firmwareId,
        controlCode:
          this.copySetting.type == "image"
            ? this.copySetting.tag || "shortcut"
            : this.copySetting.type,
        controlId: this.copySetting.controlId || "",
      };
      if (!this.setting.dataPointerDataType.length) {
        UIService.getDialDataOption(params).then((res) => {
          if (res.success) {
            let result = res.result;
            if (result && result.items && result.items.length > 0) {
              this.$store.dispatch("setSetting", {
                dataPointerDataType: result.items.map((el) => {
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
// src/components/Panel/DataPointerPanel.vue