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
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.biaopanzhuangtai')}}</div>
      <div class="panel-content">
        <el-select clearable v-model="copySetting.config.funcCode" @change="changeStore('funcCode')" style="width: 100%">
          <template v-if="project.watchInfo.projectType == 3">
            <el-option v-for="(opt, _opt) in funcCodeListSiChe" :disabled="opt.value == 'red_point' && $store.state.project.watchInfo.deviceId.replace(/\s+/g, '').toUpperCase() !== 'GTR1'" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
          </template>
          <template v-if="project.watchInfo.projectType != 3">
            <el-option v-for="(opt, _opt) in funcCodeList" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
          </template>
        </el-select>
      </div>
    </el-col>
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.beijingyanse')}}</div>
      <div class="panel-content">
        <HtColor :selectValue="copySetting.config.bgrender" @change="changeBgColor" />
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType != 3">
      <div class="panel-title">{{$t('panelFolder.sucaizhuanbmpgeshi')}}</div>
      <div class="panel-content">
        <el-checkbox v-model="copySetting.config.toBmp" @change="changeStore()" label="toBmp">{{$t('panelFolder.zhuanbmpgeshi')}}</el-checkbox>
      </div>
    </el-col>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
import HtColor from "@/components/common/HtColor";
export default {
  name: "ImagePanel",
  components: { HtColor },
  data() {
    return {
      copySetting: null,
      funcCodeListSiChe: [
        {
          label: this.$t("panelFolder.lanyazhuangtai"),
          value: "bluetooth",
        },
        {
          label: this.$t("panelFolder.hongdian"),
          value: "red_point",
        },
      ],
      funcCodeList: [
        {
          label: this.$t("panelFolder.lanyazhuangtai"),
          value: "bluetooth",
        },
        {
          label: this.$t("panelFolder.wuraozhuangtai"),
          value: "sleep",
        },
        {
          label: this.$t("panelFolder.hongdian"),
          value: "redpoint",
        },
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
      this.init();
    },
  },
  created() {
    this.copySetting = Object.assign({}, this.panelSetting);
    this.init();
  },
  methods: {
    onInput() {
      this.$store.dispatch("setKeyboard", false);
    },
    onBlur() {
      this.$store.dispatch("setKeyboard", true);
    },
    changeColor(color) {
      this.copySetting.config.fgcolor = color;
      this.changeStore();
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
    changeBgColor(color) {
      this.copySetting.config.bgcolor = color;
      this.copySetting.config.bgrender = color;
      this.changeStore();
    },
    changeStore(type) {
      if (type == "funcCode") {
        let i = true;
        this.copySetting.custom.forEach((item, index) => {
          item.active = false;
          if (item.type == this.copySetting.config.funcCode) {
            if (i) {
              item.active = true;
              i = false;
            }
            item.show = true;
          } else {
            item.show = false;
          }
        });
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
}
</style>



// WEBPACK FOOTER //
// src/components/Panel/StatusPanel.vue