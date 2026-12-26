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
        <div class="panel-title">{{$t('panelFolder.kuandu')}}</div>
        <div class="panel-content">
          <!-- <el-input-number
            v-model="copySetting.config.barWidth"
            controls-position="right"
            @change="changeStore"
            :min="1"
            :max="Math.round((copySetting.config.w / 2 - 10) / 3)"
          ></el-input-number> -->
          <el-input-number @change="changeStore" v-model="copySetting.config.barWidth" :step="2" :max="Math.round((copySetting.config.w / 2 - 10) / 3)" step-strictly
            @focus="onInput()" @blur="onBlur()"></el-input-number>
        </div>
      </el-col>

      <el-col :span="24">
        <div class="panel-title">{{$t('panelFolder.shujuyulan')}}</div>
      </el-col>

      <el-col :span="24">
        <div class="panel-content">
          <span class="panel-label">{{$t('panelFolder.mubiaokaluli')}}</span>
          <el-input oninput="value=value.replace(/[^\d]/g,'')" :placeholder="$t('panelFolder.qingshuru')" @change="changeStore" @focus="onInput()" @blur="onBlur()"
            v-model="copySetting.config.calorie" class="input-with-select" style="width: 250px; float: right">
            <el-button slot="append">%</el-button>
          </el-input>
        </div>
      </el-col>
      <el-col :span="24">
        <div class="panel-content">
          <span class="panel-label">{{$t('panelFolder.mubiaoduanlianshichang')}}</span>
          <el-input oninput="value=value.replace(/[^\d]/g,'')" :placeholder="$t('panelFolder.qingshuru')" @change="changeStore" @focus="onInput()" @blur="onBlur()"
            v-model="copySetting.config.exercise" class="input-with-select" style="width: 250px; float: right">
            <el-button slot="append">%</el-button>
          </el-input>
        </div>
      </el-col>
      <el-col :span="24">
        <div class="panel-content">
          <span class="panel-label">{{$t('panelFolder.mubiaozoudongshichang')}}</span>
          <el-input oninput="value=value.replace(/[^\d]/g,'')" :placeholder="$t('panelFolder.qingshuru')" @change="changeStore" @focus="onInput()" @blur="onBlur()"
            v-model="copySetting.config.walk" class="input-with-select" style="width: 250px; float: right">
            <el-button slot="append">%</el-button>
          </el-input>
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.x" disabled @focus="onInput()" @blur="onBlur()" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.y" disabled @focus="onInput()" @blur="onBlur()" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.w" disabled @focus="onInput()" @blur="onBlur()" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.h" disabled @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.jindutiaoyanse')}}</div>
        <div class="panel-content">
          <HtColor :disableClear="true" :selectValue="currentConfig.barValueColor" @change="(color) => changeColor(color, 'barValueColor')" />
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.jinducaoyanse')}}</div>
        <div class="panel-content">
          <HtColor :selectValue="currentConfig.barColor" @change="(color) => changeColor(color, 'barColor')" />
        </div>
      </el-col>

      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.qishijiaodu')}}</div>
        <div class="panel-content">
          <el-input-number @change="changeStore" v-model="currentConfig.startangle" controls-position="right" :min="0" @focus="onInput()" @blur="onBlur()">
          </el-input-number>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.zhongzhijiaodu')}}</div>
        <div class="panel-content">
          <el-input-number @change="changeStore" v-model="currentConfig.endangle" controls-position="right" :min="0" @focus="onInput()" @blur="onBlur()">
          </el-input-number>
        </div>
      </el-col>

      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.duandian')}}</div>
        <div class="panel-content">
          <el-button-group style="width: 100%">
            <el-button :class="{
                primary: currentConfig.round,
              }" size="mini" @click="changeRound(true)">
              <img src="@/assets/icon/icon_roundedcorners1.svg" alt="" style="position: absolute; left: 16px; top: 7px" />
              {{$t('panelFolder.yuanjiao')}}
            </el-button>
            <el-button :class="{
                primary: !currentConfig.round,
              }" @click="changeRound(false)" size="mini">
              <img src="@/assets/icon/icon_rightangle2.svg" alt="" style="position: absolute; left: 16px; top: 7px" />
              {{$t('panelFolder.zhijiao')}}
            </el-button>
          </el-button-group>
        </div>
      </el-col>
    </template>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
import HtColor from "@/components/common/HtColor";
export default {
  name: "Ring3Panel",
  components: { HtColor },
  data() {
    return {
      copySetting: null,
      currentConfig: {
        barColor: "",
        barValueColor: "",
        barWidth: 15,
        endangle: 270,
        startangle: 0,
        round: true,
      },
      childConfig: {
        x: 0,
        y: 0,
        h: 0,
        w: 0,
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
      if (this.copySetting.config.h % 2 != 0) {
        this.copySetting.config.h = Math.round(this.copySetting.config.h) + 1;
      }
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
      if (this.currentConfig.round != status) {
        this.currentConfig.round = status;
        this.changeStore();
      }
    },
    changeColor(color, item) {
      this.currentConfig[item] = color;
      this.changeStore();
    },
    init() {
      this.currentConfig = null;
      if (this.copySetting.select != null) {
        this.currentConfig = Object.assign(
          {},
          this.copySetting.custom[this.copySetting.select].config
        );
        this.childConfig =
          this.copySetting.custom[this.copySetting.select].config;
      }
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
      this.copySetting.custom.forEach((el, index) => {
        if (index == this.copySetting.select) {
          el.config = Object.assign({}, this.currentConfig);
        }
      });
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
    overflow: hidden;
    position: relative;
    .panel-label {
      width: 120px;
      text-align: center;
      font-size: 14px;
      color: #999;
      float: left;
      line-height: 30px;
    }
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
    background: #242424;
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
// src/components/Panel/Ring3Panel.vue