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
    <el-col :span="24" v-if="project.watchInfo.projectType != 3">
      <div class="panel-title">{{$t('panelFolder.sucaizhuanbmpgeshi')}}</div>
      <div class="panel-content">
        <el-checkbox v-model="copySetting.config.toBmp" @change="changeStore()" label="toBmp">{{$t('panelFolder.zhuanbmpgeshi')}}</el-checkbox>
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType != 3">
      <div class="panel-title topLine">{{$t('panelFolder.shujuyulan')}}</div>
      <el-select class="widthRow" clearable v-model="copySetting.config.dataType" @change="changeStore">
        <el-option v-for="(opt, _opt) in setting.weather" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
      </el-select>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType == 3">
      <div class="panel-title">{{$t('panelFolder.btmd')}}</div>
      <div class="panel-content" style="height:50px;">
        <el-slider :max="100" v-model="copySetting.config.opa" @change="changeStore" style="margin:0 20px;" :marks="marks"></el-slider>
      </div>
    </el-col>
    <el-col :span="24" v-if="project.watchInfo.projectType == 3">
      <div class="panel-title topLine">{{$t('panelFolder.shujuyulan')}}</div>
      <el-select class="widthRow" clearable v-model="copySetting.config.dataType" @change="changeStore">
        <el-option v-for="(opt, _opt) in weatherList" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
      </el-select>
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
      weatherList: [
        {
          label: "未知",
          value: 0,
        },
        {
          label: "晴天",
          value: 1,
        },
        {
          label: "多云",
          value: 2,
        },
        {
          label: "阴天",
          value: 3,
        },
        {
          label: "雨天",
          value: 4,
        },
        {
          label: "暴雨",
          value: 5,
        },
        {
          label: "雷阵雨",
          value: 6,
        },
        {
          label: "雪",
          value: 7,
        },
        {
          label: "雨夹雪",
          value: 8,
        },
        {
          label: "台风",
          value: 9,
        },
        {
          label: "沙尘暴",
          value: 10,
        },
        {
          label: "夜间晴朗",
          value: 11,
        },
        {
          label: "夜间多云",
          value: 12,
        },
        {
          label: "炎热",
          value: 13,
        },
        {
          label: "寒冷",
          value: 14,
        },
        {
          label: "轻风",
          value: 15,
        },
        {
          label: "大风",
          value: 16,
        },
        {
          label: "雾霾",
          value: 17,
        },
        {
          label: "阵雨",
          value: 18,
        },
        {
          label: "多云转晴",
          value: 19,
        },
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
      this.init();
    },
  },
  created() {
    this.copySetting = Object.assign({}, this.panelSetting);
    this.init();
  },
  mounted() {},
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
    changeBgColor(color) {
      this.copySetting.config.bgcolor = color;
      this.copySetting.config.bgrender = color;
      this.changeStore();
    },
    init() {
      if(this.project.watchInfo.projectType == 3 && !this.copySetting.config.dataType){
        this.copySetting.config.dataType = 0;
      }
      if (!this.setting.weather.length) {
        UIService.getWeatherList(
          this.project.watchInfo.deviceId,
          this.project.watchInfo.firmwareId
        ).then((res) => {
          if (res.success) {
            this.$store.dispatch("setSetting", {
              weather: res.result.items
                .filter((el) => el)
                .map((el) => {
                  return {
                    label: el.weatherName,
                    value: el.weatherCode,
                  };
                }),
            });
            // 更新weather里custom中limit的数据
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
  .topLine {
    margin-top: 15px;
    padding-top: 5px;
    border-top: 1px solid #4f4f4f;
  }
  .widthRow {
    width: 100%;
  }
}
</style>



// WEBPACK FOOTER //
// src/components/Panel/WeatherPanel.vue