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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.x" @change="changeStore" @focus="onInput()" @blur="onBlur()"
              :disabled="project.watchInfo.projectType == 2" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.y" @change="changeStore" @focus="onInput()" @blur="onBlur()"
              :disabled="project.watchInfo.projectType == 2" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.w" @change="changeStore" @focus="onInput()" @blur="onBlur()"
              :disabled="project.watchInfo.projectType == 2" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.h" @change="changeStore" @focus="onInput()" @blur="onBlur()"
              :disabled="project.watchInfo.projectType == 2" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
    </template>
    <template v-if="copySetting.select != null">
      <el-col :span="12" v-if="project.watchInfo.projectType != 2">
        <div class="panel-content">
          <div class="items-label">
            <span>{{$t('panelFolder.zhouxinx')}}</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.cx" @change="changeChild" disabled />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12" v-if="project.watchInfo.projectType != 2">
        <div class="panel-content">
          <div class="items-label">
            <span>{{$t('panelFolder.zhouxiny')}}</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.cy" @change="changeChild" disabled />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-content">
          <div class="items-label">
            <span>{{$t('panelFolder.pianyix')}}</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.rx" @change="changeChild" disabled />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-content">
          <div class="items-label">
            <span>{{$t('panelFolder.pianyiy')}}</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.ry" @change="changeChild" disabled />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
    </template>
    <!-- <el-col :span="24" v-if="copySetting.select == null">
      <div class="panel-title">指针颜色</div>
      <div class="panel-content">
        <HtColor
          :selectValue="copySetting.config.fgcolor"
          @change="changeColor"
        />
      </div>
    </el-col> -->
    <el-col :span="24" v-if="project.watchInfo.projectType != 3">
      <div class="panel-title">{{$t('panelFolder.sucaizhuanbmpgeshi')}}</div>
      <div class="panel-content">
        <el-checkbox v-model="copySetting.config.toBmp" @change="changeToBmp" label="toBmp">{{$t('panelFolder.zhuanbmpgeshi')}}</el-checkbox>
      </div>
    </el-col>
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.xuanzhuanfangshi')}}</div>
      <div class="panel-content">
        <el-select style="width: 100%" v-model="copySetting.config.stepless_rotation" @change="changeStore">
          <el-option v-for="(opt, _opt) in directionList" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col v-if="project.watchInfo.projectType != 2" :span="24" style="border-top: 1px solid #404040; padding-top: 20px; margin-top: 20px">
      <div class="panel-title">{{$t('panelFolder.yulanshijian')}}</div>
      <div class="panel-content">
        <el-time-picker style="width: 100%" @change="changeStore" @focus="onInput()" @blur="onBlur()" v-model="copySetting.config.yl" value-format="HH:mm:ss"
          :placeholder="$t('panelFolder.renyishijiandian')">
        </el-time-picker>
      </div>
    </el-col>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
import HtColor from "@/components/common/HtColor";
export default {
  name: "BackgroundPanel",
  components: { HtColor },
  data() {
    return {
      copySetting: null,
      childConfig: {
        cx: 0,
        cy: 0,
        rx: 0,
        ry: 0,
      },
      directionList: [
        { value: 1, label: this.$t("panelFolder.wujixuanzhuan") },
        { value: 0, label: this.$t("panelFolder.keduxuanzhuan") },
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
      this.initChildConfig();
      this.init();
    },
  },
  created() {
    this.copySetting = Object.assign({}, this.panelSetting);
    this.initChildConfig();
    this.init();
  },
  methods: {
    onInput() {
      this.$store.dispatch("setKeyboard", false);
    },
    onBlur() {
      this.$store.dispatch("setKeyboard", true);
    },
    initChildConfig() {
      if (this.copySetting.select != null) {
        this.copySetting[this.copySetting.active].forEach((el, index) => {
          if (index == this.copySetting.select) {
            const child = el.config;
            this.childConfig = child;
          }
        });
      }
    },
    changeChild() {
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
    changeStore() {
      this.copySetting.config.h =
        this.copySetting.config.h % 2 != 0
          ? Math.round(this.copySetting.config.h) + 1
          : this.copySetting.config.h;
      this.copySetting.config.w =
        this.copySetting.config.w % 2 != 0
          ? Math.round(this.copySetting.config.w) + 1
          : this.copySetting.config.w;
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
}
</style>


// WEBPACK FOOTER //
// src/components/Panel/PointerPanel.vue