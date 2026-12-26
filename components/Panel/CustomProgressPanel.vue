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
      <div class="panel-title">{{$t('panelFolder.shujuleixing')}}</div>
      <div class="panel-content">
        <el-select style="width: 100%" clearable v-model="copySetting.config.dataType" @change="changeStore('dataType')">
          <el-option v-for="(opt, _opt) in setting.cusProgressDataType" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType == 3">
      <div class="panel-title">{{$t('panelFolder.qietushuliang')}}</div>
      <div class="panel-content">
        <el-select style="width: 100%" clearable v-model="copySetting.config.imageNum" @change="changeStore()">
          <template v-if="copySetting.config.dataType != 'battery'">
            <el-option :value="11">11</el-option>
            <el-option :value="6">6</el-option>
          </template>
          <template v-if="copySetting.config.dataType == 'battery'">
            <el-option :value="10">10</el-option>
            <el-option :value="5">5</el-option>
          </template>
        </el-select>
      </div>
    </el-col>
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.beijingyanse')}}</div>
      <div class="panel-content">
        <HtColor :selectValue="copySetting.config.bgcolor" @change="changeBgColor" />
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType == 3">
      <div class="panel-title">{{$t('panelFolder.btmd')}}</div>
      <div class="panel-content" style="height:50px;">
        <el-slider :max="100" v-model="copySetting.config.opa" @change="changeStore" style="margin:0 20px;" :marks="marks"></el-slider>
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType != 3">
      <div class="panel-title">{{$t('panelFolder.sucaizhuanbmpgeshi')}}</div>
      <div class="panel-content">
        <el-checkbox v-model="copySetting.config.toBmp" @change="changeStore()" label="toBmp">{{$t('panelFolder.zhuanbmpgeshi')}}</el-checkbox>
      </div>
    </el-col>
    <el-col :span="24" style="border-top: 1px solid #404040; padding-top: 20px; margin-top: 20px">
      <div class="panel-title">{{$t('panelFolder.shujuyulan')}}</div>
      <div class="panel-content">
        <el-select style="width: 100%" v-model="copySetting.config.yl" @change="changeStore()">
          <el-option v-for="(opt, _opt) in nums" :key="_opt" :label="opt + '%'" :value="opt"></el-option>
        </el-select>
      </div>
    </el-col>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
import HtColor from "@/components/common/HtColor";
export default {
  name: "ScalePanel",
  components: { HtColor },
  data() {
    return {
      copySetting: null,
      nums: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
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

    this.changeStore('firstEntry');
  },
  methods: {
    onInput() {
      this.$store.dispatch("setKeyboard", false);
    },
    onBlur() {
      this.$store.dispatch("setKeyboard", true);
    },
    changeBgColor(color) {
      this.copySetting.config.bgcolor = color;
      this.changeStore();
    },
    init() {
      //   获取数据类型
      if (!this.setting.cusProgressDataType.length) {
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
                cusProgressDataType: result.items
                  // .filter((el) => {
                  //   //目前协议只支持这3种类型的自定义进度
                  //   if (
                  //     el.funcCode === "calorie" ||
                  //     el.funcCode === "exercise" ||
                  //     el.funcCode === "walk"
                  //   ) {
                  //     return el;
                  //   }
                  // })
                  .map((el) => {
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
      // 根据切图数量决定上传的图片数量
      if (this.project.watchInfo.projectType == 3) {
        if (type == "dataType") {
          if (this.copySetting.config.dataType == "battery") {
            this.copySetting.config.imageNum = 10;
          } else {
            this.copySetting.config.imageNum = 11;
          }
        }
        // 考虑复制新建场景，从非思澈到思澈平台时，重置图片数量；
        if(type == "firstEntry"){
          if(!this.copySetting.config.imageNum){
            if (this.copySetting.config.dataType == "battery") {
              this.copySetting.config.imageNum = 10;
            } else {
              this.copySetting.config.imageNum = 11;
            }
          }
        }
        this.copySetting[this.copySetting.active].forEach((el, index) => {
          el.limit = this.copySetting.config.imageNum || 11;
        });
      }else{
        // 考虑复制新建场景，从思澈到非思澈平台时，重置图片数量；
        if(type == "firstEntry"){
          delete this.copySetting.config.imageNum;
          this.copySetting[this.copySetting.active].forEach((el, index) => {
            el.limit = 11;
          });
        }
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
  .el-input-group__prepend {
    background: transparent;
    border: 1px solid #4f4f4f;
    border-left: none;
  }
}
</style>



// WEBPACK FOOTER //
// src/components/Panel/CustomProgressPanel.vue