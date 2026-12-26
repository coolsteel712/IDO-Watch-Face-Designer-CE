<template>
  <div class="form-content">
    <el-form ref="pricingForm" :model="pricingForm" :rules="rules" label-width="140px" label-position="left">

      <h2 class="itemTitle" v-if="isShowPricingTitle">{{$t('navigation.djlx')}}</h2>
      <el-form-item :label="$t('navigation.djlx')" prop="pricingType">
        <el-radio-group v-model="pricingForm.pricingType" @change="hadleEmitPricingType">
          <el-radio :label="0" v-if="isShowPricingTypeOne">{{$t('navigation.mfbp')}}</el-radio>
          <el-radio :label="1" v-if="isShowPricingTypeTwo">{{$t('navigation.sfbp')}}</el-radio>
          <el-radio :label="2" v-if="isShowPricingTypeThree">{{$t('navigation.hyzx')}}</el-radio>
        </el-radio-group>
        <el-form-item :label="$t('navigation.dingjiafangshi')" prop="pricingType" v-if="pricingForm.pricingType == 1">
          <el-radio-group v-model="pricingMethod">
            <el-radio :label="0">{{$t('navigation.zidingyidingjia')}}</el-radio>
          </el-radio-group>
          <div class="pricingItem">
            <el-radio v-model="pricingForm.pricingWay" :label="1" @change="handlePlatformWay">{{$t('navigation.pingtaidingjia')}}</el-radio>
            <div class="platform">
              <div class="platformItem">
                <span>{{$t('navigation.googlePlay')}}</span>
                <el-select v-model="pricingForm.googleId" :placeholder="$t('navigation.qxzjgb')" @change="hadleGoogleChange" :disabled="pricingForm.pricingWay != 1">
                  <el-option v-for="item in googleList" :key="item.id" :label="item.priceListName" :value="item.id"></el-option>
                </el-select>
                <el-button type="text" @click="handlePriceTable('andriod')" class="priceBtn" v-if="pricingForm.googleId"
                  style="pointer-events: auto;">{{ $t('navigation.ckjgb') }}</el-button>

              </div>
              <div class="platformItem">
                <span>{{$t('navigation.AppStore')}}</span>
                <el-select v-model="pricingForm.appleId" :placeholder="$t('navigation.qxzjgb')" @change="hadleIosChange" :disabled="pricingForm.pricingWay != 1">
                  <el-option v-for="item in appleList" :key="item.id" :label="item.priceListName" :value="item.id"></el-option>
                </el-select>
                <el-button type="text" @click="handlePriceTable('ios')" class="priceBtn" v-if="pricingForm.appleId != ''"
                  style="pointer-events: auto;">{{ $t('navigation.ckjgb') }}</el-button>

              </div>
            </div>
          </div>
          <div class="pricingItem" v-if="isShowPricingIntegral">
            <div class="formItemFlex">
              <el-radio v-model="pricingForm.pricingWay" :label="2" @change="handleIntegralWay">{{$t('navigation.jifendingjia')}}</el-radio>
              <div class="tips">
                {{$t('navigation.jifendingjiaHint')}}
              </div>
            </div>
            <div class="platform">
              <div class="platformItem">
                <span>{{$t('navigation.duihuanjifen')}}</span>
                <el-input-number style="width:210px;" v-model="pricingForm.exchangeIntegral" :disabled="pricingForm.pricingWay != 2" controls-position="right" @change="hadleEmitChange"
                  :step="1" step-strictly :min="1" :max="Infinity"></el-input-number>{{$t('navigation.jifen')}}
              </div>
              <div class="platformItem">
                <span>{{$t('navigation.duihuanqixian')}}</span>
                <div class="formItemFlex">
                  <el-radio-group v-model="pricingForm.exchangeType" @change="hadleExchangeType" :disabled="pricingForm.pricingWay != 2">
                    <el-radio :label="0">{{$t('navigation.yongjiu')}}</el-radio>
                    <el-radio :label="1">{{$t('navigation.xianshi')}}</el-radio>
                  </el-radio-group>
                  <div class="days" v-if="pricingForm.exchangeType === 1">
                    <el-date-picker v-model="exchangeDate" type="datetimerange" :disabled="pricingForm.pricingWay != 2" :range-separator="$t('navigation.zhi')"
                      @change="handleExchangeDate" value-format="yyyy-MM-dd HH:mm:ss" :start-placeholder="$t('navigation.ksrq')" :end-placeholder="$t('navigation.jsrq')"
                      :default-time="['00:00:00', '23:59:59']" :picker-options="pickerOptions">
                    </el-date-picker>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-form-item>
      </el-form-item>
      <el-form-item :label="$t('navigation.syyxq')" prop="expireType" class="alignCenter" v-if="isShowExpireType">
        <div class="formItemFlex">
          <el-radio-group v-model="pricingForm.expireType" @change="hadleTimeLimit">
            <el-radio :label="0">{{$t('navigation.buxian')}}</el-radio>
            <el-radio :label="1" :disabled="pricingForm.pricingType === 2">{{$t('navigation.xianshi')}}</el-radio>
          </el-radio-group>
          <div class="days" v-if="pricingForm.expireType === 1">
            <el-input-number style="width:210px;" v-model="pricingForm.expireDays" @change="hadleExpireDays" controls-position="right" :step="1" step-strictly :min="1"
              :max="365"></el-input-number>{{$t('navigation.tian')}}
          </div>
        </div>
      </el-form-item>
    </el-form>
    <!-- 价格表 -->
    <order-drawer :drawerDatas="drawerDatas"></order-drawer>
  </div>
</template>
<script>
import ApiService from "@/service/ApiService";
import OrderDrawer from "@/components/business/OrderDrawer.vue";

export default {
  components: {
    OrderDrawer,
  },
  props: {
    editFormData: {},
    isShowPricingTitle: {
      type: Boolean,
      default: true,
    },
    isShowPricingTypeOne: {
      type: Boolean,
      default: true,
    },
    isShowPricingTypeTwo: {
      type: Boolean,
      default: true,
    },
    isShowPricingTypeThree: {
      type: Boolean,
      default: true,
    },
    isShowExpireType: {
      type: Boolean,
      default: true,
    },
    isShowPricingIntegral: {
      type: Boolean,
      default: true,
    },
    isResetPricingForm: {
      type: Boolean,
      default: false,
    },
  },
  watch: {
    "pricingForm.pricingWay": {
      handler(val, oldVal) {
        this.initPlatform(val);
      },
    },
    editFormData: {
      handler(newVal) {
        if (!newVal || typeof newVal !== "object") {
          return;
        }
        const hasPricingData =
          newVal.pricingType !== undefined &&
          newVal.pricingType !== null &&
          newVal.pricingType !== "";
        if (!hasPricingData && !Array.isArray(newVal.sportPartnerPrices)) {
          return;
        }
        if (newVal.pricingType !== undefined && newVal.pricingType !== null) {
          this.pricingForm.pricingType = newVal.pricingType;
        }
        if (newVal.expireType !== undefined && newVal.expireType !== null) {
          this.pricingForm.expireType = newVal.expireType;
        }
        if (newVal.expireDays !== undefined && newVal.expireDays !== null) {
          this.pricingForm.expireDays = newVal.expireDays;
        }
        this.pricingForm.googleId = "";
        this.pricingForm.appleId = "";
        this.pricingForm.pricingWay = "";
        if (newVal.pricingType !== 1) {
          return;
        }
        const sportPartnerPrices = Array.isArray(newVal.sportPartnerPrices)
          ? newVal.sportPartnerPrices
          : [];
        const firstPrice = sportPartnerPrices[0];
        if (!firstPrice) {
          return;
        }
        this.pricingForm.pricingWay = firstPrice.pricingWay;
        if (this.pricingForm.pricingWay == 1) {
          const googleObj = sportPartnerPrices.filter(
            (item) => item.platformType == "GOOGLE_PLAY"
          );
          this.pricingForm.googleObj = googleObj[0] || null;
          this.pricingForm.googleId =
            googleObj.length > 0 ? googleObj[0].priceListId : "";
          const appleObj = sportPartnerPrices.filter(
            (item) => item.platformType == "APP_STORE"
          );
          this.pricingForm.appleObj = appleObj[0] || null;
          this.pricingForm.appleId =
            appleObj.length > 0 ? appleObj[0].priceListId : "";
          this.getPriceList({
            googleId: this.pricingForm.googleId,
            appleId: this.pricingForm.appleId,
          });
        }
        if (this.pricingForm.pricingWay == 2) {
          this.pricingForm.exchangeIntegral = firstPrice.exchangeIntegral;
          this.pricingForm.exchangeType = firstPrice.exchangeType;
          this.pricingForm.startTime = firstPrice.startTime;
          this.pricingForm.endTime = firstPrice.endTime;
          if (firstPrice.exchangeType === 1) {
            this.exchangeDate = [firstPrice.startTime, firstPrice.endTime];
          }
        }
      },
      deep: true,
      immediate: true,
    },
    isResetPricingForm: {
      handler(val, oldVal) {
        if (val) {
          this.$set(this, "pricingForm", {
            pricingType: "",
            expireDays: undefined,
            exchangeType: "",
            expireType: "",
            pricingWay: "",
            exchangeIntegral: undefined,
            startTime: "",
            endTime: "",
            googleId: "",
            appleId: "",
            priceListId: "",
            osType: "",
            platformType: "",
            googleObj: null,
            appleObj: null,
          });
        } else {
          this.$set(this, "pricingForm", {});
        }
      },
    },
  },
  data() {
    return {
      pickerOptions: {
        disabledDate(time) {
          // 1. 将传入的 time 转换为原生 Date 对象（兼容不同组件的 time 类型）
          const targetDate = new Date(time);
          // 2. 获取当前时间的 Date 对象
          const today = new Date();
          // 3. 计算「当前时间 - 24小时」的时间戳（单位：毫秒）
          const yesterdayTime = today.getTime() - 60 * 60 * 24 * 1000;
          // 4. 比较目标日期的时间戳是否小于「当前时间 - 24小时」
          return targetDate.getTime() < yesterdayTime;
        },
      },
      pricingForm: {
        pricingType: "",
        expireDays: undefined,
        exchangeType: "",
        expireType: "",
        pricingWay: "",
        exchangeIntegral: undefined,
        startTime: "",
        endTime: "",
        googleId: "",
        appleId: "",
        priceListId: "",
        osType: "",
        platformType: "",
        googleObj: null,
        appleObj: null,
      },
      pricingMethod: 0,
      sportPartnerPrices: null,
      rules: {
        pricingType: [
          {
            required: true,
            message: "请输入运动伙伴内部名称",
            trigger: "blur",
          },
        ],
        expireType: [
          { required: true, message: "请上传运动伙伴预览图", trigger: "blur" },
        ],
      },
      googleList: [],
      appleList: [],
      exchangeDate: [],
      drawerDatas: {
        drawerVisible: false,
        drawerId: null,
        drawerTitle: "",
      },
    };
  },
  mounted() {
    if (this.$route.query.operate == "add") {
      this.getPriceList(null);
    }
  },
  methods: {
    hadleExchangeType(val) {
      if (val === 0) {
        this.exchangeDate = [];
        this.pricingForm.startTime = this.pricingForm.endTime = null;
      }
      this.$emit("change-pricing-form", this.pricingForm);
    },
    handleExchangeDate(val) {
      if (val) {
        this.pricingForm.startTime = val[0];
        this.pricingForm.endTime = val[1];
      } else {
        this.pricingForm.startTime = this.pricingForm.endTime = null;
      }
      this.$emit("change-pricing-form", this.pricingForm);
    },
    hadleEmitPricingType(val) {
      if (val !== 1) {
        this.pricingForm.pricingWay = "";
        this.pricingForm.exchangeIntegral = undefined;
        this.pricingForm.exchangeType = "";
        this.exchangeDate = [];
        this.pricingForm.googleId = "";
        this.pricingForm.appleId = "";
        this.pricingForm.startTime = this.pricingForm.endTime = null;
        this.pricingForm.priceListId = "";
        this.pricingForm.platformType = "";
        this.pricingForm.osType = "";
      }
      if (val === 2) {
        this.pricingForm.expireType = 0;
      }
      this.$emit("change-pricing-form", this.pricingForm);
    },
    hadleGoogleChange(val) {
      //系统平台类型 1:ios  2:Android
      // GOOGLE_PLAY  APP_STORE
      let obj = {
        pricingType: this.pricingForm.pricingType,
        pricingWay: this.pricingForm.pricingWay,
        platformType: "GOOGLE_PLAY",
        osType: "Android",
        priceListId: val,
      };
      this.pricingForm.googleObj = obj;
      this.$emit("change-pricing-form", this.pricingForm);
    },
    hadleIosChange(val) {
      let obj = {
        pricingType: this.pricingForm.pricingType,
        pricingWay: this.pricingForm.pricingWay,
        platformType: "APP_STORE",
        osType: "Ios",
        priceListId: val,
      };
      this.pricingForm.appleObj = obj;
      this.$emit("change-pricing-form", this.pricingForm);
    },
    initFormData() {
      this.pricingForm.googleId = "";
      this.pricingForm.appleId = "";
      this.pricingForm.priceListId = "";
      this.pricingForm.osType = "";
      this.pricingForm.platformType = "";
      this.pricingForm.exchangeIntegral = undefined;
      this.pricingForm.exchangeType = "";
      this.exchangeDate = [];
      this.pricingForm.startTime = this.pricingForm.endTime = null;
      this.pricingForm.googleObj = null;
      this.pricingForm.appleObj = null;
    },
    hadleTimeLimit(val) {
      if (val === 0) {
        this.pricingForm.expireDays = undefined;
      } else {
        this.pricingForm.expireDays = 30;
      }
      console.log(this.pricingForm);
      this.$emit("change-pricing-form", this.pricingForm, "changeExpire");
    },
    hadleExpireDays() {
      this.$emit("change-pricing-form", this.pricingForm, "changeExpire");
    },
    hadleEmitChange(val) {
      this.$emit("change-pricing-form", this.pricingForm);
    },
    handlePlatformWay() {
      this.initFormData();
      this.getPriceList();
      this.$emit("change-pricing-form", this.pricingForm, "changePlat");
    },
    handleIntegralWay() {
      this.initFormData();
      this.$emit("change-pricing-form", this.pricingForm, "changePlat");
    },
    // 定价方式更换 初始化对应方式下的数据
    initPlatform(val) {
      if (val === "1") {
        this.pricingForm.exchangeIntegral = undefined;
        this.pricingForm.exchangeType = "";
        this.exchangeDate = [];
      } else {
        this.pricingForm.googleId = "";
        this.pricingForm.appleId = "";
      }
    },
    // 获取 所有价格表
    async getPriceList(ids) {
      let res = await ApiService.allPriceList({ enabled: true, type: 1 });
      try {
        let { resStatus, message, result } = res;
        if (resStatus !== 200) throw Error(resStatus + ": " + message);
        if (!result) {
          throw Error("接口返回数据为空");
        }
        this.priceList = result;
        this.googleList = result.filter(
          (item) => item.platformType === "GOOGLE_PLAY"
        );
        this.appleList = result.filter(
          (item) => item.platformType === "APP_STORE"
        );
        if (ids) {
          this.pricingForm.googleId = ids.googleId;
          this.pricingForm.appleId = ids.appleId;
        }
      } catch (err) {
        console.error(err);
      }
    },
    // 查看价格表
    handlePriceTable(type) {
      let drawerTitle = "";
      if (type == "ios") {
        this.appleList.forEach((el) => {
          if (el.id == this.pricingForm.appleId) {
            drawerTitle = el.priceListName;
          }
        });
        this.drawerDatas.drawerId = this.pricingForm.appleId;
      } else {
        this.googleList.forEach((el) => {
          if (el.id == this.pricingForm.googleId) {
            drawerTitle = el.priceListName;
          }
        });
        this.drawerDatas.drawerId = this.pricingForm.googleId;
      }
      this.drawerDatas.drawerVisible = true;
      this.drawerDatas.drawerTitle = drawerTitle;
    },
  },
};
</script>
<style lang="scss" scoped>
.itemTitle {
  font-size: 20px;
  font-weight: 600;
  height: 40px;
  line-height: 40px;
  padding-bottom: 20px;
}
.form-content {
  .formItemFlex {
    display: flex;
    align-items: center;
    .tips {
      border-left: 2px solid #ff3399;
      padding-left: 10px;
      color: #ff3399;
    }
  }
  ::v-deep .el-input-number {
    margin: 0 10px 0 0px;
  }
  ::v-deep .el-radio {
    margin-right: 78px;
  }
}
.alignCenter {
  display: flex;
  align-items: center;
  ::v-deep .el-form-item__content {
    margin-left: 0 !important;
  }
}
.pricingItem {
  padding: 20px;
  border-bottom: 1px solid #e6e6e6;
  .platform {
    margin-top: 10px;
    .platformItem {
      display: flex;
      align-items: center;
      padding: 10px 0;
      color: #bbb;
      span {
        margin-right: 10px;
        min-width: 110px;
      }
      .priceBtn {
        margin-left: 15px;
        pointer-events: auto;
      }
    }
  }
  ::v-deep .el-range-separator{
    color: #bbb;
  }
}
</style>


// WEBPACK FOOTER //
// src/components/business/pricingInformation.vue