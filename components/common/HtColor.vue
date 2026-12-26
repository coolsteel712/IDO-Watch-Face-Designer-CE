<template>
  <div class="ht-color">
    <el-popover v-if="!defaultPanel" placement="bottom" width="200" trigger="click">
      <div class="color-box">
        <div class="color-item" v-for="(item, index) in setting.color" :key="index" :style="{ backgroundColor: item.label }" @click="selectColor(item)"></div>
        <div class="search-box">
          <!-- clearable -->
          <div class="select-box">
            <el-select v-model="color" @change="changeColor" filterable :placeholder="$t('other.qingxuanze')" style="width: 100%" @focus="onInput()" @blur="onBlur()">
              <el-option v-for="item in setting.color" :key="item.value" :label="item.value" :value="item.value">
              </el-option>
            </el-select>
            <p>Hex</p>
          </div>
          <div class="rgb-box">
            <span class="rgb">{{ RGB.R }}</span>
            <p>R</p>
          </div>
          <div class="rgb-box">
            <span class="rgb">{{ RGB.G }}</span>
            <p>G</p>
          </div>
          <div class="rgb-box">
            <span class="rgb">{{ RGB.B }}</span>
            <p>B</p>
          </div>
        </div>
      </div>
      <!-- disabled -->
      <div slot="reference">
        <el-input v-model="color" style="width: calc(100% - 40px)" @change="changeColor" @focus="onInput()" @blur="onBlur()" :clearable="!disableClear"></el-input>
        <el-button style="float: right; padding: 15px; border: 1px solid #4f4f4f" :style="{ backgroundColor: color || 'transparent' }"></el-button>
      </div>
    </el-popover>
    <template v-if="defaultPanel">
      <el-input v-model="color" style="width: calc(100% - 40px)" @change="changeColor" @focus="onInput()" @blur="onBlur()" :clearable="!disableClear"></el-input>
      <el-color-picker style="float: right" v-model="color" size="small" @change="emitColor"></el-color-picker>
      <!-- color-format="rgb" -->
    </template>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
export default {
  name: "HtColor",
  data() {
    return {
      defaultPanel: false,
      color: "",
      RGB: {
        R: "0",
        G: "0",
        B: "0",
      },
    };
  },
  props: {
    selectValue: {
      type: String,
      default: "",
    },
    disableClear: {
      type: Boolean,
      default: false,
    },
  },
  watch: {
    selectValue: function () {
      this.color = this.selectValue || "";
      this.getRgb();
    },
  },
  created() {
    this.init();
    this.color = this.selectValue || "";
    this.getRgb();
  },
  computed: {
    setting() {
      return this.$store.state.setting;
    },
    project() {
      return this.$store.state.project;
    },
  },
  methods: {
    onInput() {
      this.$store.dispatch("setKeyboard", false);
    },
    onBlur() {
      this.$store.dispatch("setKeyboard", true);
    },
    init() {
      if (!this.setting.color.length) {
        UIService.getDialColors(this.project.watchInfo.deviceId).then((res) => {
          this.$store.dispatch("setSetting", {
            color: res.result.map((el) => {
              return {
                label: el.replace("0x", "#"),
                value: el.replace("0x", "#"),
              };
            }),
          });
          if (res.result && res.result.length == 0) {
            this.defaultPanel = true;
          }
        });
      }
    },
    changeColor() {
      this.getRgb();
      this.emitColor();
    },
    selectColor(item) {
      this.color = item.value;
      this.getRgb();
      this.emitColor();
    },
    getRgb() {
      function getNumber(color) {
        return color.charAt(0) == "#" ? color.substring(1, 7) : color;
      }

      function getR(color) {
        return parseInt(getNumber(color).substring(0, 2), 16);
      }

      function getG(color) {
        return parseInt(getNumber(color).substring(2, 4), 16);
      }
      function getB(color) {
        return parseInt(getNumber(color).substring(4, 6), 16);
      }
      this.RGB = {
        R: this.color ? getR(this.color) : 0,
        G: this.color ? getG(this.color) : 0,
        B: this.color ? getB(this.color) : 0,
      };
    },
    emitColor() {
      this.$emit("change", this.color || "");
    },
  },
};
</script>

<style lang="scss" scoped>
.color-box {
  position: relative;
  min-height: 50px;
  max-height: 200px;
  overflow: auto;
  .color-item {
    cursor: pointer;
    width: 20px;
    height: 20px;
    float: left;
    margin: 5px;
    border: 1px solid #4f4f4f;
  }
}
::v-deep .el-input.is-disabled .el-input__inner {
  cursor: auto;
}
.search-box {
  margin-top: 8px;
  clear: both;
  text-align: center;
  .select-box {
    width: 37%;
    float: left;
  }
  .rgb-box {
    width: 21%;
    float: left;
    span {
      // margin-right: 5px;
      padding: 5px;
      color: #fff;
    }
    .rgb {
      display: inline-block;
      width: 36px;
      border: 1px solid #4f4f4f;
      border-radius: 4px;
      text-align: center;
    }
  }
}
</style>


// WEBPACK FOOTER //
// src/components/common/HtColor.vue