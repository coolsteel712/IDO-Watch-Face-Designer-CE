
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.x" @change="changeStore()" @focus="onInput()" @blur="onBlur()" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.y" @change="changeStore()" @focus="onInput()" @blur="onBlur()" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.w" @change="changeStore('editWOrH')" @focus="onInput()" @blur="onBlur()" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.h" @change="changeStore('editWOrH')" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.x" @change="changeChild" @focus="onInput()" @blur="onBlur()" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.y" @change="changeChild" @focus="onInput()" @blur="onBlur()" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.w" @change="changeChild" @focus="onInput()" @blur="onBlur()" />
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
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="childConfig.h" @change="changeChild" @focus="onInput()" @blur="onBlur()" disabled />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
    </template>

    <template v-if="project.watchInfo.projectType != 3">
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.shuju')}}</div>
        <div class="panel-content">
          <el-select clearable v-model="copySetting.config.style" @change="dataItemChange">
            <!-- <el-option v-for="(opt, _opt) in dataItemList" :key="_opt" :label="opt.label" :value="opt.value"></el-option> -->
            <el-option :label="$t('panelFolder.bushu')" :value="0"></el-option>
            <el-option :label="$t('panelFolder.kaluli')" :value="1"></el-option>
            <el-option :label="$t('panelFolder.juli')" :value="2"></el-option>
            <el-option :label="$t('panelFolder.xinlv')" :value="4"></el-option>
            <el-option :label="$t('panelFolder.mubiaoduanlianshichang')" :value="6"></el-option>
            <el-option :label="$t('panelFolder.mubiaozoudongshichang')" :value="7"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.duiqifangshi')}}</div>
        <div class="panel-content">
          <el-select v-model="copySetting.config.align" @change="changeStore('align')" :disabled="
            copySetting.config.follow == 1 &&
            copySetting.config.dataType !== 0 &&
            copySetting.config.dataItem !== 'battery'
          ">
            <el-option :label="$t('panelFolder.juzuo')" value="left"></el-option>
            <el-option :label="$t('panelFolder.juzhong')" value="center"></el-option>
            <el-option :label="$t('panelFolder.juyou')" value="right"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.zitileixing')}}</div>
        <div class="panel-content">
          <el-select clearable v-model="copySetting.config.fontFamily" @change="chagneFontFamily" style="width: 100%">
            <el-option v-for="(item,index) in fontFamilyArr" :key="index" :label="item.label" :value="item.value"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.ziticuxi')}}</div>
        <div class="panel-content">
          <el-select clearable v-model="copySetting.config.fontWeight" @change="chagneFontWeight" style="width: 100%">
            <el-option label="300" value="300"></el-option>
            <el-option label="600" value="600"></el-option>
            <el-option label="900" value="900"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.zitidaxiao')}}</div>
        <div class="panel-content">
          <div>
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.fontSize" @change="chagneFontSize" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
    </template>
    <template v-if="project.watchInfo.projectType == 3">
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.shujuleixing')}}</div>
        <div class="panel-content">
          <el-select clearable v-model="copySetting.config.dataType" @change="dataTypeChange('change')">
            <el-option v-for="(opt, _opt) in dataTypeList" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
            <!-- :disabled="
                checkItem.includes(opt.value) &&
                copySetting.config.dataType !== opt.value
              " -->
          </el-select>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.shuju')}}</div>
        <div class="panel-content">
          <el-select clearable v-model="copySetting.config.dataItem" @change="dataItemChange" :disabled="
            copySetting.config.dataType === '' ||
            copySetting.config.dataType === 3
          ">
            <!-- changeStore('dataType') -->
            <el-option v-for="(opt, _opt) in dataItemList" :key="_opt" :label="opt.label" :value="opt.value"></el-option>
            <!-- :disabled="copySetting.config.dataType == 0" -->
          </el-select>
        </div>
      </el-col>
      <template v-if="$store.state.isLvgl">
        <el-col :span="12" v-if="copySetting.config.dataItem == 'weather'">
          <div class="panel-title">{{$t('panelFolder.szlx')}}</div>
          <div class="panel-content">
            <el-select clearable v-model="copySetting.config.style" @change="handleNumType">
              <el-option :label="$t('panelFolder.szqt')" :value="1"></el-option>
              <!-- 固件目前尚未支持-此备注更改于20240604 -->
              <!-- <el-option :label="$t('panelFolder.nbzud')" :value="2"></el-option>
            <el-option :label="$t('panelFolder.nbzussd')" :value="3"></el-option> -->
            </el-select>
          </div>
        </el-col>
        <el-col :span="12" v-else-if="copySetting.config.dataItem == 'battery'">
          <div class="panel-title">{{$t('panelFolder.szlx')}}</div>
          <div class="panel-content">
            <el-select clearable v-model="copySetting.config.style" @change="handleNumType">
              <el-option :label="$t('panelFolder.szqt')" :value="1"></el-option>
              <el-option :label="$t('panelFolder.nbzkbfb')" :value="2"></el-option>
              <el-option :label="$t('panelFolder.nbzk')" :value="3"></el-option>
            </el-select>
          </div>
        </el-col>
        <el-col :span="12" v-else>
          <div class="panel-title">{{$t('panelFolder.szlx')}}</div>
          <div class="panel-content">
            <el-select clearable v-model="copySetting.config.style" @change="handleNumType">
              <el-option :label="$t('panelFolder.szqt')" :value="1"></el-option>
              <el-option :label="$t('panelFolder.nbzk')" :value="2"></el-option>
            </el-select>
          </div>
        </el-col>
      </template>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.danwei')}}</div>
        <div class="panel-content">
          <!-- :disabled="copySetting.config.dataType == 0" -->
          <el-select v-model="copySetting.config.follow" @change="changeFollow" :disabled="
            copySetting.config.dataType === '' || !copySetting.config.dataItem
          ">
            <el-option :label="$t('panelFolder.gensuidanwei')" value="1"></el-option>
            <el-option :label="$t('panelFolder.yingcangdanwei')" value="-1"></el-option>
            <!-- 20220531 由于固定单位目前协议不支持，先隐藏   -->
            <el-option :label="$t('panelFolder.guding')" value="0" :disabled="copySetting.config.dataItem == 'battery'"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="12" v-if="copySetting.config.follow === '1' && this.$store.state.isLvgl">
        <div class="panel-title">{{$t('panelFolder.dwjg')}}</div>
        <div class="panel-content">
          <div>
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.interval" @change="chagneInterval" @focus="onInput()"
              @blur="unitsInputBlur(copySetting.config.interval)" />

            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.duiqifangshi')}}</div>
        <div class="panel-content">
          <el-select v-model="copySetting.config.align" @change="changeStore('align')" :disabled="
            project.watchInfo.projectType != 3 && 
            copySetting.config.follow == 1 &&
            copySetting.config.dataType !== 0 &&
            copySetting.config.dataItem !== 'battery'
          ">
            <el-option :label="$t('panelFolder.juzuo')" value="left"></el-option>
            <el-option :label="$t('panelFolder.juzhong')" value="center"></el-option>
            <el-option :label="$t('panelFolder.juyou')" value="right"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.zitileixing')}}</div>
        <div class="panel-content">
          <el-select clearable v-model="copySetting.config.fontFamily" @change="chagneFontFamily" style="width: 100%">
            <el-option v-for="(item,index) in fontFamilyArr" :key="index" :label="item.label" :value="item.value"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.ziticuxi')}}</div>
        <div class="panel-content">
          <el-select clearable v-model="copySetting.config.fontWeight" @change="chagneFontWeight" style="width: 100%">
            <el-option label="300" value="300"></el-option>
            <el-option label="600" value="600"></el-option>
            <el-option label="900" value="900"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.zitidaxiao')}}</div>
        <div class="panel-content">
          <div>
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.fontSize" @change="chagneFontSize" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-title">{{$t('panelFolder.zitijianju')}}</div>
        <div class="panel-content">
          <div>
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.letterSpacing" @change="chagneLetterSpacing" @focus="onInput()"
              @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <!-- <el-col :span="24" v-if="project.watchInfo.projectType == 3 && copySetting.config.dataItem == 'kcal'">
      <div class="panel-title">{{$t('panelFolder.kalulidanwei')}}</div>
      <div class="panel-content">
        <el-select clearable v-model="copySetting.config.unitFormat" @change="changeBgUnitFormat" style="width: 100%">
          <el-option label="kcal" :value="0"></el-option>
          <el-option label="cal" :value="1"></el-option>
        </el-select>
      </div>
    </el-col> -->
      <el-col :span="24" v-if="project.watchInfo.projectType == 3 && ['temprature','humidity','min_temp','max_temp'].includes(copySetting.config.dataItem)">
        <div class="panel-title">{{$t('panelFolder.wendudanwei')}}</div>
        <div class="panel-content">
          <el-select clearable v-model="copySetting.config.unitFormat" @change="changeBgUnitFormat" style="width: 100%">
            <el-option :label="$t('panelFolder.zidong')" :value="0"></el-option>
            <el-option label="°" :value="1"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="24" v-if="project.watchInfo.projectType == 3 && ['min_hr','max_hr'].includes(copySetting.config.dataItem)">
        <div class="panel-title">{{$t('panelFolder.xinlvdanwei')}}</div>
        <div class="panel-content">
          <el-select clearable v-model="copySetting.config.unitFormat" @change="changeBgUnitFormat" style="width: 100%">
            <el-option label="bmp" :value="0"></el-option>
            <el-option label="BMP" :value="1"></el-option>
          </el-select>
        </div>
      </el-col>
      <el-col :span="24" v-if="project.watchInfo.projectType == 3 && ['active_tim','sleep'].includes(copySetting.config.dataItem)">
        <div class="panel-title">{{$t('panelFolder.danwei')}}</div>
        <div class="panel-content">
          <el-select clearable v-model="copySetting.config.unitFormat" @change="changeBgUnitFormat" style="width: 100%">
            <el-option label="m" :value="0"></el-option>
            <el-option label="M" :value="1"></el-option>
          </el-select>
        </div>
      </el-col>
    </template>

    <!-- <el-col :span="12">
      <div class="panel-title">{{$t('panelFolder.zitijianju')}}</div>
      <div class="panel-content">
        <div>
          <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.letterSpacing" @change="chagneLetterSpacing" @focus="onInput()"
            @blur="onBlur()" />
          <span class="unit">px</span>
        </div>
      </div>
    </el-col> -->
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.tubiaoshuzijianju')}}</div>
      <div class="panel-content">
        <div>
          <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="copySetting.config.icon_num_internal1" @change="chagneInterval" @focus="onInput()"
            @blur="onBlur()" />
          <span class="unit">px</span>
        </div>
      </div>
    </el-col>
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.zitiyanse')}}</div>
      <div class="panel-content">
        <HtColor :selectValue="copySetting.config.fgcolor" @change="changeColor" />
      </div>
    </el-col>
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.beijingyanse')}}</div>
      <div class="panel-content">
        <HtColor :selectValue="copySetting.config.bgcolor" @change="changeBgColor" />
      </div>
    </el-col>
    <!-- <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.duiqifangshi')}}</div>
      <div class="panel-content">
        <el-select clearable v-model="copySetting.config.align" @change="changeAlign" style="width: 100%">
          <el-option :label="$t('panelFolder.zuoduiqi')" value="left"></el-option>
          <el-option :label="$t('panelFolder.youduiqi')" value="right"></el-option>
        </el-select>
      </div>
    </el-col> -->
    <el-col :span="24" v-if="project.watchInfo.projectType != 3">
      <div class="panel-title">{{$t('panelFolder.sucaizhuanbmpgeshi')}} </div>
      <div class="panel-content">
        <el-checkbox v-model="copySetting.config.toBmp" @change="changeToBmp()" label="toBmp">{{$t('panelFolder.zhuanbmpgeshi')}}</el-checkbox>
      </div>
    </el-col>
    <el-col :span="24" style="border-top: 1px solid #404040; padding-top: 20px; margin: 20px 0">
      <div class="panel-title">{{$t('panelFolder.shujuyulan')}}</div>
      <div class="panel-content">
        <el-input-number v-model="copySetting.config.yl" @change="changeStore()" @focus="onInput()" @blur="onBlur()" :precision="precision" :min="0" :max="99999"
          clearable>
        </el-input-number>
      </div>
    </el-col>
    <!-- </template> -->
  </div>
</template>

<script>
import UIService from "@/service/UIService";
import ApiService from "@/service/ApiService";
import HtColor from "@/components/common/HtColor";
export default {
  name: "DataPanel",
  components: { HtColor },
  data() {
    return {
      copySetting: null,
      dataTypeList: [],
      dataItemList: [],
      num: 0,
      fontSize: 24,
      childConfig: {
        x: 0,
        y: 0,
        h: 0,
        w: 0,
      },
      precision: 0,
      fontFamilyArr: this.$store.state.fontsArr,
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
    // 监听全局是否有相同组件
    checkItem() {
      let checked = [];
      this.$store.state.layer.forEach((el) => {
        if (el.type == "data" && el.config.dataType !== "") {
          checked.push(el.config.dataType);
        }
      });
      return checked;
    },
  },
  watch: {
    panelSetting: function () {
      this.copySetting = Object.assign({}, this.panelSetting);
      this.init();
      this.initChildConfig();
      if (this.copySetting.config.dataItem !== "") {
        this.dataTypeChange();
      }
    },
  },
  created() {
    this.copySetting = Object.assign({}, this.panelSetting);
    if (this.copySetting.config.dataItem == "distance") {
      this.precision = 2;
    }
    this.init();
    this.initChildConfig();
    if (this.copySetting.config.dataItem !== "") {
      this.dataTypeChange();
    }
    // this.getAllFonts();
  },
  methods: {
    // <!-- oninput="value=value.replace(/[^\d]/g,'')" -->
    unitsInputBlur(val) {
      if (val > 20) {
        this.$message(this.$t("panelFolder.dwjgfw"));
        this.copySetting.config.interval = 20;
        this.changeStore();
      }
      this.$store.dispatch("setKeyboard", true);
    },
    onInput() {
      this.$store.dispatch("setKeyboard", false);
    },
    onBlur() {
      this.$store.dispatch("setKeyboard", true);
    },
    changeChild() {
      if (this.childConfig.x > this.project.watchInfo.resolutionRatioWide) {
        this.childConfig.x =
          this.project.watchInfo.resolutionRatioWide - this.childConfig.w;
      }
      if (this.childConfig.w > this.project.watchInfo.resolutionRatioWide) {
        this.childConfig.w =
          this.project.watchInfo.resolutionRatioWide - this.childConfig.x;
      }
      if (this.childConfig.y > this.project.watchInfo.resolutionRatioHigh) {
        this.childConfig.y =
          this.project.watchInfo.resolutionRatioHigh - this.childConfig.h;
      }
      if (this.childConfig.h > this.project.watchInfo.resolutionRatioHigh) {
        this.childConfig.h =
          this.project.watchInfo.resolutionRatioHigh - this.childConfig.y;
      }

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
    initChildConfig() {
      if (this.copySetting.select != null) {
        const parent = this.copySetting.config;
        this.panelSetting[this.panelSetting.active].forEach((el, index) => {
          if (index == this.panelSetting.select) {
            const child = el.config;
            this.childConfig = {
              x: Math.round(child.x) + Math.round(parent.x),
              y: Math.round(child.y) + Math.round(parent.y),
              w: Math.round(child.w),
              h: Math.round(child.h),
            };
          }
        });
      }
    },
    dataItemChange(val) {
      this.copySetting.config.dataItem = val;
      this.changeStore("dataType");
    },
    handleNumType(val) {
      this.copySetting.config.style = val;
      this.changeStore();
    },
    chagneInterval(val) {
      this.copySetting.config.icon_num_internal1 = val;
      this.changeStore("combine_widget");
    },
    chagneFontSize(val) {
      this.copySetting.config.fontSize = val;
      this.changeStore();
    },
    chagneLetterSpacing(val) {
      this.copySetting.config.letterSpacing = val;
      this.changeStore();
    },
    chagneFontWeight(val) {
      this.copySetting.config.fontWeight = val;
      this.changeStore();
    },
    chagneFontFamily(val) {
      this.copySetting.config.fontFamily = val;
      this.changeStore();
    },
    changeColor(color) {
      this.copySetting.config.fgcolor = color;
      this.changeStore();
    },
    changeBgColor(color) {
      this.copySetting.config.bgcolor = color;
      this.changeStore();
    },
    // changeAlign(align) {
    //   this.copySetting.config.align = align;
    //   this.changeStore();
    // },
    getAllFonts() {
      // ApiService.getAllFonts().then((res) => {
      //   if (res.success) {
      //     this.fontFamilyArr = res.result.map(item=>{
      //       return {
      //         label:item,
      //         value:item
      //       }
      //     });
      //   } else {
      //     UIService.uiMessageError(res);
      //   }
      // });
    },
    init() {
      UIService.getDialDataType().then((res) => {
        if (res.success) {
          if (res.result.length == 0) {
            this.dataTypeList = [
              {
                label: this.$t("panelFolder.buxian"),
                value: this.$t("panelFolder.buxian"),
              },
            ];
            return;
          }
          this.dataTypeList = res.result.map((el) => {
            return {
              label: el.name,
              value: el.id,
            };
          });
        } else {
          UIService.uiMessageError(res);
        }
      });
      if (this.copySetting.config.dataType) {
        this.dataTypeChange();
      }
    },
    dataTypeChange(type) {
      if (!this.copySetting.config.dataType) {
        return;
      }
      if (type) {
        this.copySetting.custom[1].imgs = [];
        this.copySetting.config.dataItem = "";
        this.copySetting.config.follow = "1";
        this.copySetting.config.align = "left";
      }
      let controlCode;

      switch (this.copySetting.type) {
        case "image":
          controlCode = this.copySetting.tag || "shortcut";
          break;
        case "combine_widget":
          controlCode = "combineWidget";
          break;
        default:
          controlCode = this.copySetting.type;
          break;
      }
      let params = {
        firmwareId: this.project.watchInfo.firmwareId,
        controlCode:controlCode,
        controlId: this.copySetting.controlId || "",
        funcCategoryId:
          this.copySetting.config.dataType == this.$t("panelFolder.buxian")
            ? ""
            : this.copySetting.config.dataType,
      };
      UIService.getDialDataOption(params).then((res) => {
        if (res.success) {
          let result = res.result;
          if (result && result.items && result.items.length > 0) {
            this.dataItemList = result.items.map((el) => {
              return {
                label: el.funcName,
                value: el.funcCode,
                unit: el.unit,
                defaultValue: el.defaultValue,
              };
            });
          } else {
            this.dataItemList = [];
          }
          if (type) {
            this.changeStore("dataType");
          }
        }
      });
    },
    changeFollow() {
      // 固定位置的时候判断是否需要回弹子控件
      if (this.copySetting.config.follow == 0) {
        this.copySetting[this.copySetting.active].forEach((el, index) => {
          if (
            index &&
            this.copySetting.config.x + el.config.x + el.config.w >
              this.project.watchInfo.resolutionRatioWide
          ) {
            el.config.x = this.copySetting.config.w - el.config.w;
          }
          if (
            index &&
            this.copySetting.config.y + el.config.y >
              this.project.watchInfo.resolutionRatioHigh
          ) {
            el.config.y = this.copySetting.config.h - el.config.h;
          }
        });
      }

      if (this.copySetting.config.follow == 1) {
        this.copySetting.config.align = "left";
      }
      this.changeStore();
    },
    changeStore(type) {
      if (this.project.watchInfo.projectType == 3) {
        let obj = this.dataItemList.find(
          (item) => item.value == this.copySetting.config.dataItem
        );
        // 不同的类型，默认数值不一样
        if (type == "dataType") {
          this.copySetting.config.style = "";
          // 有设置默认值的取设置的默认值
          if (obj && obj.defaultValue) {
            this.copySetting.config.yl = obj.defaultValue;
          } else {
            if (
              this.copySetting.config.dataItem == "step" ||
              this.copySetting.config.dataItem == "steps"
            ) {
              this.copySetting.config.yl = "99999";
            } else if (this.copySetting.config.dataItem == "distance") {
              this.copySetting.config.yl = "99.99";
            } else if (this.copySetting.config.dataItem == "walk") {
              this.copySetting.config.yl = "24";
            } else if (this.copySetting.config.dataItem == "exercise") {
              this.copySetting.config.yl = "999";
            } else if (
              this.copySetting.config.dataItem == "calorie" ||
              this.copySetting.config.dataItem == "kcal"
            ) {
              this.copySetting.config.yl = "9999";
            } else if (
              this.copySetting.config.dataItem == "heartrate" ||
              this.copySetting.config.dataItem == "heart_rate"
            ) {
              this.copySetting.config.yl = "220";
            } else if (
              this.project.watchInfo.projectType == 3 &&
              this.copySetting.config.dataItem == "temprature"
            ) {
              this.copySetting.config.yl = "30.5";
            } else {
              this.copySetting.config.yl = "20";
            }
          }
        }
        // 设置单位的显示隐藏
        this.copySetting[this.copySetting.active].forEach((el, index) => {
          if (index) {
            el.show = this.copySetting.config.dataType !== "";
          }
          if (type == "dataType" && el.imgs.length > 0) {
            el.config.w =
              el.imgs[0].width * String(this.copySetting.config.yl).length + 2;
            el.config.h = el.imgs[0].height;
          }
        });

        // 设置单位
        if (obj && obj.unit) {
          this.copySetting.config.unit = obj.unit;
        } else {
          if (this.copySetting.config.dataType === 3) {
            this.copySetting.config.unit = "℃";
          } else if (
            this.copySetting.config.dataItem == "battery" &&
            this.copySetting.config.follow == "1"
          ) {
            this.copySetting.config.unit = "%";
          } else if (this.copySetting.config.dataItem == "temprature") {
            if (this.copySetting.config.unitFormat == "1") {
              this.copySetting.config.unit = "°";
            } else {
              this.copySetting.config.unit = "℃";
            }
          } else if (
            this.copySetting.config.dataType !== "" &&
            this.copySetting.config.dataItem
          ) {
            this.dataItemList.forEach((el) => {
              if (el.value == this.copySetting.config.dataItem) {
                this.copySetting.config.unit = el.unit || "";
              }
            });
          } else {
            this.copySetting.config.unit = "";
          }
        }

        // 设置单位类型上传的图片数量
        this.copySetting[this.copySetting.active].forEach((el, index) => {
          // index为0的时候表示是icon，为1的时候表示是数据，为2表示单位；
          if (index == 1) {
            // 数据
            // 特殊处理（10张的表示0-9，十张数字图片，11张的第11张是空数据）
            if (
              [
                "distance",
                "heartrate",
                "heart_rate",
                "temprature",
                "stress",
                "blood_oxygen",
                // "sunrise",
                // "sunset",
                // 以下为思澈2025-10-20日新增
                "max_hr", // 11+1（前者为数字图片+空数据图片的数量，后者为单位的数量）
                "min_hr", // 11+1
                "min_stress", // 11
                "max_stress", // 11
                "max_blo_oxy", // 11+1
                "min_blo_oxy", // 11+1
                "min_temp", // 11+2
                "max_temp", // 11+2
                "aqi", // 11
                "uvindex", // 11
                "humidity", // 11+1
              ].includes(this.copySetting.config.dataItem)
            ) {
              el.limit = 11;
            } else {
              el.limit = 10;
            }
          } else if (index == 2) {
            // 单位
            // 距离
            if (
              this.copySetting.config.unit == "km" || //这个是距离
              this.copySetting.config.unit == "mi"
            ) {
              el.limit = 2;
            }
            if (this.project.watchInfo.projectType == 3) {
              // 思澈的温度，最大温度，最小温度
              if (
                ["temprature", "min_temp", "max_temp"].includes(
                  this.copySetting.config.dataItem
                )
              ) {
                if (this.copySetting.config.unitFormat == 1) {
                  el.limit = 1;
                } else {
                  el.limit = 2;
                }
              }
              // 思澈的最大心率，最小心率，最大血氧，最小血氧，湿度
              if (
                [
                  "max_hr",
                  "min_hr",
                  "max_blo_oxy",
                  "min_blo_oxy",
                  "humidity",
                ].includes(this.copySetting.config.dataItem)
              ) {
                el.limit = 1;
              }
              // 思澈的最大压力，最小压力，空气质量，紫外线强度(这些是不用上传单位的)
              if (
                [
                  "stress",
                  "min_stress",
                  "max_stress",
                  "aqi",
                  "uvindex",
                ].includes(this.copySetting.config.dataItem)
              ) {
                el.limit = 1;
              }
            }
          }
        });
        if (this.copySetting.config.dataItem == "distance") {
          this.precision = 2;
        } else {
          this.precision = 0;
          this.copySetting.config.yl = parseInt(this.copySetting.config.yl);
        }

        if (type == "editWOrH") {
          this.copySetting.config.w = Number(this.copySetting.config.w);
          this.copySetting.config.h = Number(this.copySetting.config.h);
        } else {
          // 重新计算主控件的宽高(思澈的有单位，非思澈的没有单位且暂时只支持三种数据格式)
          let childArry = [];
          let numberWidth = 0;
          let iconWidth = 0;
          this.copySetting[this.copySetting.active].forEach((el, _el) => {
            if (el.show) {
              // if (el.type == "number") {
              //   if (type == "dataType" && el.imgs.length > 0) {
              //     el.config.w =
              //       el.imgs[0].width *
              //         String(this.copySetting.config.yl).length +
              //       2;
              //     el.config.h = el.imgs[0].height;
              //     numberWidth = el.config.w;
              //   }
              // }
              // if (el.type == "icon") {
              //   if (el.imgs.length > 0) {
              //     el.config.w = el.imgs[0].width;
              //     iconWidth = el.config.w;
              //     el.config.x = 0;
              //   }
              // }
              // if (el.type == "units") {
              //   if (el.imgs.length > 0) {
              //     el.config.w = el.imgs[0].width;
              //     el.config.x = iconWidth + numberWidth;
              //   }
              // }
              if (
                el.show &&
                (el.type == "number" ||
                  (el.type == "units" &&
                    this.copySetting.config.follow === "0"))
              ) {
                childArry.push({
                  x:
                    Math.round(el.config.x) +
                    Math.round(this.copySetting.config.x),
                  y:
                    Math.round(el.config.y) +
                    Math.round(this.copySetting.config.y),
                  w: Number(el.config.w),
                  h: Number(el.config.h),
                });
              }
            }
          });
          const newCountParentXYWH = UIService.countParentXYWH(childArry);

          let statusIndex = 0;
          this.copySetting[this.copySetting.active].forEach((el, _el) => {
            if (
              el.show &&
              (el.type == "number" ||
                (el.type == "units" && this.copySetting.config.follow === "0"))
            ) {
              el.config = newCountParentXYWH.childs[statusIndex];
              statusIndex += 1;
            }
          });

          this.copySetting.config.x = newCountParentXYWH.x;
          this.copySetting.config.y = newCountParentXYWH.y;
          this.copySetting.config.w = newCountParentXYWH.w;
          this.copySetting.config.h = newCountParentXYWH.h;
        }
        this.$store.dispatch("changeLayer", this.copySetting);
        this.$store.dispatch("changeEdit", this.copySetting);
      } else {
        // let obj = this.dataItemList.find(
        //   (item) => item.value == this.copySetting.config.dataItem
        // );
        // 不同的类型，默认数值不一样
        if (type == "dataType") {
          // 有设置默认值的取设置的默认值
          // if (obj && obj.defaultValue) {
          //   this.copySetting.config.yl = obj.defaultValue;
          // } else {
          if (this.copySetting.config.style === 0) {
            this.copySetting.config.yl = "99999";
            this.precision = 0;
          } else if (this.copySetting.config.style === 1) {
            this.copySetting.config.yl = "9999";
            this.precision = 0;
          } else if (this.copySetting.config.style === 2) {
            this.copySetting.config.yl = "99.99";
            this.precision = 2;
          } else {
            this.copySetting.config.yl = "20";
            this.precision = 0;
            //    else if (this.copySetting.config.style === 3) {
            //   this.copySetting.config.yl = "220";
            //   this.precision = 0;
            // }
            // } else if (this.copySetting.config.dataItem == "walk") {
            //   this.copySetting.config.yl = "24";
            // } else if (this.copySetting.config.dataItem == "exercise") {
            //   this.copySetting.config.yl = "999";
          }
          // }
        }
        this.copySetting.config.yl = parseInt(this.copySetting.config.yl);

        // 设置各类型上传的图片数量(距离是11，其他都是10张)
        this.copySetting[this.copySetting.active].forEach((el, index) => {
          if (index == 1) {
            if (this.copySetting.config.style == 2) {
              el.limit = 11;
            } else {
              el.limit = 10;
            }
          }
        });

        if (type == "editWOrH") {
          this.copySetting.config.w = Number(this.copySetting.config.w);
          this.copySetting.config.h = Number(this.copySetting.config.h);
          this.copySetting[this.copySetting.active].forEach((el, index) => {
            if (index == 1) {
              el.config.w =
                this.copySetting.config.w -
                this.copySetting[this.copySetting.active][0].config.w;
            }
            el.config.h = this.copySetting.config.h;
          });
        } else {
          // 重新计算主控件的宽高
          let childArry = [];
          this.copySetting[this.copySetting.active].forEach((el, _el) => {
            if (el.show) {
              if (el.type === "number") {
                if (el.imgs.length > 0) {
                  el.config.w =
                    el.imgs[0].width *
                      String(this.copySetting.config.yl).length +
                    this.copySetting[this.copySetting.active].filter(
                      (item) => item.type == "icon"
                    )[0].config.w +
                    2;
                  el.config.h = el.imgs[0].height;
                }
                // 重新计算数字子控件的x
                el.config.x =
                  Math.round(
                    this.copySetting[this.copySetting.active][0].config.x
                  ) +
                  Math.round(
                    this.copySetting[this.copySetting.active][0].config.w
                  ) +
                  Math.round(this.copySetting.config.icon_num_internal1);
              }
              childArry.push({
                x:
                  Math.round(el.config.x) +
                  Math.round(this.copySetting.config.x),
                y:
                  Math.round(el.config.y) +
                  Math.round(this.copySetting.config.y),
                w: Number(el.config.w),
                h: Number(el.config.h),
              });
            }
          });
          const newCountParentXYWH = UIService.countParentXYWH(childArry);

          let statusIndex = 0;
          this.copySetting[this.copySetting.active].forEach((el, _el) => {
            if (el.show) {
              el.config = newCountParentXYWH.childs[statusIndex];
              statusIndex += 1;
            }
          });
          this.copySetting.config.x = newCountParentXYWH.x;
          this.copySetting.config.y = newCountParentXYWH.y;
          this.copySetting.config.w = newCountParentXYWH.w;
          this.copySetting.config.h = newCountParentXYWH.h;
        }

        this.$store.dispatch("changeLayer", this.copySetting);
        this.$store.dispatch("changeEdit", this.copySetting);
      }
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
// src/components/Panel/CombineWidgetPanel.vue