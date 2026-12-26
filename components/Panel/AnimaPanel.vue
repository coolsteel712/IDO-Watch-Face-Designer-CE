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
    <template v-if="project.watchInfo.projectType != 3">
      <el-col :span="24">
        <div class="panel-title">{{$t('panelFolder.donghualeixing')}}</div>
        <div class="panel-content">
          <el-select v-model="copySetting.config.animatype" @change="changeStore" style="width: 100%">
            <el-option :label="$t('panelFolder.putongyunsu')" value="normal"></el-option>
            <el-option :label="$t('panelFolder.fzylfh')" value="return"></el-option>
            <el-option :label="$t('panelFolder.dianjidonghua')" value="animaclick"></el-option>
            <el-option :label="$t('panelFolder.dianjiqiehuanxiayidonghua')" value="animaclicknext"></el-option>
            <el-option :label="$t('panelFolder.dianjiqiehuantupian')" value="animaclickpic"></el-option>
            <el-option :label="$t('panelFolder.genshoudonghua')" value="animafollow"></el-option>
            <el-option :label="$t('panelFolder.dhbfhtzzhyztp')" value="stop_last" v-if="$store.state.isLvgl"></el-option>
          </el-select>
        </div>
      </el-col>
      <template v-if="$store.state.isLvgl">
        <el-col :span="24" v-if="$store.state.isLvgl && copySetting.config.animatype == 'animaclickpic'">
          <div class="panel-title">{{$t('panelFolder.dhbpsz')}}</div>
          <div class="panel-content flexBox">
            <el-checkbox-group style="height:32px;line-height:32px;" v-model="copySetting.config.selectedColor" @change="changeSelectedColor">
              <el-checkbox label="link">{{$t('panelFolder.sfszdhbp')}}</el-checkbox>
            </el-checkbox-group>
            <i @click="addAnimaClickColor" class="el-icon-plus" style="height:32px;line-height:32px;margin-left:10px;color: #fff;font-weight:900;cursor: pointer;"></i>
          </div>
        </el-col>
        <template v-if="copySetting.config.selectedColor">
          <div v-for="(item,index) in copySetting.config.animaClickColor" :key="index">
            <el-col :span="20">
              <div class="panel-title">{{$t('panelFolder.donghuaqiehuanyanse',{num:index + 1 })}}</div>
              <div class="panel-content">
                <HtColor :selectValue="copySetting.config.animaClickColor[index]" @change="(val)=>{copySetting.config.animaClickColor[index] = val;changeStore()}" />
              </div>
            </el-col>
            <el-col :span="4">
              <div class="panel-title" style="height:40px;"></div>
              <div class="panel-content">
                <i class="el-icon-delete" @click="deleteAnimaClickColor(index)"
                  style="height:32px;line-height:32px;margin-left:10px;color: #fff;font-weight:900;cursor: pointer;"></i>
              </div>
            </el-col>
          </div>
        </template>
      </template>
      <el-col :span="24">
        <div class="panel-title">{{$t('panelFolder.shichang')}}</div>
        <div class="panel-content">
          <el-input-number v-model="copySetting.config.time" :min="project.watchInfo.animateDurationMin * 1000" :max="project.watchInfo.animateDurationMax * 1000"
            @change="changeStore" @focus="onInput()" @blur="onBlur()">
          </el-input-number>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.bofangmoshi')}}</div>
        <div class="panel-content">
          <el-select v-model="copySetting.config.mode" @change="changeStore">
            <el-option label="循环播放" value="0"></el-option>
            <el-option label="播放轮次" value="1"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.bofangcishu')}}</div>
        <div class="panel-content">
          <el-input-number @change="changeStore" :disabled="copySetting.config.mode == 0" v-model="copySetting.config.turn" controls-position="right" :min="1"
            :max="10000000000" @focus="onInput()" @blur="onBlur()"></el-input-number>
        </div>
      </el-col>
    </template>
    <template v-if="project.watchInfo.projectType == 3">
      <el-col :span="24" v-if="project.watchInfo.projectType == 3">
        <div class="panel-title">{{$t('panelFolder.donghualeixing')}}</div>
        <div class="panel-content">
          <el-select clearable v-model="copySetting.config.imageType" @change="imageTypeChange" style="width: 100%">
            <el-option :label="$t('panelFolder.frame')" value="frame"></el-option>
            <el-option :label="$t('panelFolder.gif')" value="gif"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="24" v-if="project.watchInfo.projectType == 3">
        <div class="panel-title">{{$t('panelFolder.btmd')}}</div>
        <div class="panel-content" style="height:50px;">
          <el-slider :max="100" v-model="copySetting.config.opa" @change="changeStore" style="margin:0 20px;" :marks="marks"></el-slider>
        </div>
      </el-col>
      <el-col :span="24">
        <div class="panel-title">{{$t('panelFolder.bfms')}}</div>
        <div class="panel-content">
          <el-select clearable v-model="copySetting.config.mode" @change="changeStore" style="width: 100%">
            <el-option :label="$t('panelFolder.xhms')" value="0"></el-option>
            <el-option :label="$t('panelFolder.dcms')" value="1"></el-option>
            <el-option :label="$t('panelFolder.jhms')" value="2" v-if="copySetting.config.imageType == 'frame'"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="24">
        <div class="panel-title">{{$t('panelFolder.shichang')}}</div>
        <div class="panel-content">
          <el-input-number v-model="copySetting.config.time" :min="project.watchInfo.animateDurationMin * 1000" :max="project.watchInfo.animateDurationMax * 1000"
            @change="changeStore" @focus="onInput()" @blur="onBlur()">
          </el-input-number>
        </div>
      </el-col>
      <!-- <el-col :span="24">
        <div class="panel-title">{{$t('panelFolder.bfjg')}}</div>
        <div class="panel-content">
          <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.freq" @change="changeStore()" />
        </div>
      </el-col> -->
    </template>

  </div>
</template>

<script>
import UIService from "@/service/UIService";
import HtColor from "@/components/common/HtColor";
export default {
  name: "AnimaPanel",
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
    imageTypeChange(val) {
      // this.copySetting[this.copySetting.active].forEach((el, index) => {
      //   if (val == "frame") {
      //     el.limit = 999;
      //   } else if (val == "gif") {
      //     el.limit = 1;
      //   }
      //   el.imgs = [];
      // });
      this.changeStore();
    },
    onInput() {
      this.$store.dispatch("setKeyboard", false);
    },
    onBlur() {
      this.$store.dispatch("setKeyboard", true);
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
    addAnimaClickColor() {
      if (this.copySetting.config.animaClickColor.length == 6) {
        this.$message.info(this.$t("panelFolder.zdsz6zdhys"));
        return;
      }
      this.copySetting.config.animaClickColor.push("");
      this.changeStore();
    },
    deleteAnimaClickColor(index) {
      if (this.copySetting.config.animaClickColor.length == 1) {
        this.$message.info(this.$t("panelFolder.bxblyzdhys"));
        return;
      }
      this.copySetting.config.animaClickColor.splice(index, 1);
      this.changeStore();
    },
    changeColor(val) {
      this.copySetting.config.animaClickColor[index] = val;
      this.changeStore();
    },
    changeSelectedColor(val) {
      this.copySetting.config.selectedColor = val;
      this.changeStore();
    },
    changeStore() {
      this.copySetting.config.time = Math.round(this.copySetting.config.time);
      this.copySetting.config.animatype = this.copySetting.config.animatype;
      this.copySetting.config.opa = this.copySetting.config.opa;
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
  .flexBox {
    display: flex;
    align-items: center;
  }
}
</style>


// WEBPACK FOOTER //
// src/components/Panel/AnimaPanel.vue