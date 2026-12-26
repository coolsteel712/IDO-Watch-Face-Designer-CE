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
      <div class="panel-title">{{$t('panelFolder.yanse')}}</div>
      <div class="panel-content">
        <HtColor :selectValue="copySetting.config.fgcolor" @change="changeColor" />
      </div>
    </el-col>
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.beijingyanse')}}</div>
      <div class="panel-content">
        <HtColor :selectValue="copySetting.config.bgrender" @change="changeBgColor" />
      </div>
    </el-col>
    <el-col :span="24" v-if="copySetting.tag == 'shortcut'">
      <div class="panel-title">{{$t('panelFolder.shifoutouming')}}</div>
      <div class="panel-content">
        <el-select clearable v-model="copySetting.config.opacity" @change="changeStore('opacity')" style="width: 100%">
          <el-option :label="$t('panelFolder.shi')" :value="0"></el-option>
          <el-option :label="$t('panelFolder.fou')" :value="1"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col :span="24" v-if="copySetting.tag != 'image'">
      <div class="panel-title">{{$t('panelFolder.tubiaoleixing')}}</div>
      <div class="panel-content">
        <el-select clearable v-model="copySetting.config.funcCode" @change="changeStore('change')" style="width: 100%">
          <el-option v-for="(opt, _opt) in setting.image" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType != 3">
      <div class="panel-title">{{$t('panelFolder.sucaizhuanbmpgeshi')}}</div>
      <div class="panel-content">
        <el-checkbox v-model="copySetting.config.toBmp" @change="changeStore()" label="toBmp">{{$t('panelFolder.zhuanbmpgeshi')}}</el-checkbox>
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType == 3">
      <div class="panel-title">{{$t('panelFolder.btmd')}}</div>
      <div class="panel-content" style="height:50px;">
        <el-slider :max="100" v-model="copySetting.config.opa" @change="changeStore" style="margin:0 20px;" :marks="marks"></el-slider>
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
    this.init();
  },
  methods: {
    // imageTypeChange(val) {
    //   this.copySetting[this.copySetting.active].forEach((el, index) => {
    //     if (val == "icon") {
    //       el.limit = 1;
    //     } else if (val == "frame") {
    //       el.limit = 999;
    //     } else if (val == "gif") {
    //       el.limit = 1;
    //     }
    //     el.imgs = [];
    //   });
    //   this.changeStore();
    // },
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
    changeBgColor(color) {
      this.copySetting.config.bgcolor = color;
      this.copySetting.config.bgrender = color;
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
    changeStore(type) {
      if (type == "opacity") {
        if (this.copySetting.config.opacity === 0) {
          this.copySetting.config.funcCode = "";
          this.funcCodeDisable = true;
          // 生成透明图片
          UIService.getDrawIconOpacityToImageResult(
            Math.round(this.copySetting.config.w),
            Math.round(this.copySetting.config.h)
          )
            .then((res) => {
              const _key = "files" + this.$store.state.files.index;
              this.$store.dispatch("addFiles", { [_key]: res.base64 });
              delete res.base64;
              let fileList = [
                {
                  ...res,
                  id: _key,
                  srcKey: _key,
                  name: _key,
                },
              ];

              this.copySetting[this.copySetting.active][0].imgs = fileList;
              this.$store.dispatch("changeLayer", this.copySetting);
              this.$store.dispatch("changeEdit", this.copySetting);
            })
            .catch((err) => {
              console.log(err);
            });
        } else {
          this.copySetting[this.copySetting.active][0].imgs = [];
          this.$store.dispatch("changeLayer", this.copySetting);
          this.$store.dispatch("changeEdit", this.copySetting);
        }
      } else {
        this.$store.dispatch("changeLayer", this.copySetting);
        this.$store.dispatch("changeEdit", this.copySetting);
      }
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
// src/components/Panel/ImagePanel.vue