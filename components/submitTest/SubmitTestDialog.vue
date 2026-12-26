<template>
  <div class="submit-test-root">
<!-- 提测信息 -->
    <el-dialog width="60%" :title="$t('navigation.ticexinxi')" :visible.sync="dialogVisible" :show-close="false" class="bindIdoDemoDial ticeDial">
      <div
        class="submit-test-dialog-panel"
        v-loading="dialogLoading"
        :element-loading-text="dialogLoadingText"
        element-loading-background="rgba(0, 0, 0, 0.45)"
        element-loading-spinner="el-icon-loading"
      >
        <el-form ref="dialogForm" label-width="150px">
        <!-- 第一步 -->
        <template v-if="dialogStep == 1">
          <el-form-item :label="$t('navigation.suoshuxiangmu')">
            <el-select v-model="dialogForm.projectName" filterable allow-create default-first-option :placeholder="$t('navigation.submitTestPlaceholder')">
              <el-option v-for="item in projectListSelect" :key="item.value" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('navigation.zuozhe')">
            <el-select v-model="dialogForm.authorId" filterable allow-create default-first-option :placeholder="$t('navigation.submitTestAuthor')">
              <el-option v-for="item in authorSelect" :key="item.id" :label="item.label" :value="item.id">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('navigation.ticeshuoming')">
            <div class="ticeFlex">
              <div class="l">
                <img :src="urgentLevel > i ? level_active:level" v-for="(it,i) in levelArr" :key="i" @click="levelHandle(i)">
                <span class="font">{{levelLabel}}</span>
              </div>
              <div class="r">
                <el-select style="width:300px;" @change="dialValChange" v-model="dialogForm.dialVal" filterable allow-create default-first-option
                  :placeholder="$t('navigation.submitTestbpfy')">
                  <el-option v-for="item in dialList" :key="item.id" :label="item.label" :value="item.id">
                  </el-option>
                </el-select>
              </div>
            </div>
            <el-input clearable class="width260" v-model="dialogForm.remark" type="textarea" :rows="8" :placeholder="$t('navigation.submitTestDescriptions')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('navigation.fujian')">
            <div v-loading="zipUploadLoading">
              <el-upload class="upload" ref="uploadRef1" :http-request="fujianUpload" :before-upload="beforeAvatarUpload" action="about:blank" :file-list="fileList"
                :auto-upload="true">
                <i class="el-icon-upload"></i>
                <div class="el-upload__text">{{$t('navigation.uploadText1')}}<em>{{$t('navigation.uploadText2')}}</em></div>
              </el-upload>
            </div>
          </el-form-item>
          <el-form-item :label="$t('navigation.sdscwatch')" v-if="$store.state.project.watchInfo.projectType == 3">
            <div v-loading="watchUploadLoading">
              <el-upload class="upload" ref="uploadRef2" :http-request="watchUpload" :before-upload="beforeWatchUpload" action="about:blank" :file-list="fileList"
                :auto-upload="true">
                <i class="el-icon-upload"></i>
                <div class="el-upload__text">{{$t('navigation.uploadText1')}}<em>{{$t('navigation.uploadText2')}}</em></div>
              </el-upload>
            </div>
          </el-form-item>
        </template>
        <!-- 第二步 -->
        <div v-if="dialogStep == 2">
          <el-form-item :label="$t('navigation.bpmc')">
            <el-input :placeholder="$t('navigation.qsrbpmc')" v-model="dialogForm.name"></el-input>
          </el-form-item>
          <el-form-item :label="$t('navigation.zcsbxh')" required>
            <div style="margin-top:40px;position:relative;">
              <user-equipment v-if="componentsData" :associatedAPP="false" @close-user-equipment="handleUserEquipment" :componentsData="componentsData"></user-equipment>
              <div style="position:absolute;left:100px;top:0px;"><el-button type="primary" size="small" @click="openBatchInput">{{$t('mainPage.plsr')}}</el-button></div>
            </div>
          </el-form-item>
          <el-form-item :label="$t('navigation.bpfl')">
            <el-select v-model="dialogForm.categoryId" :placeholder="$t('navigation.yjfl')" @change="handleLevel1">
              <el-option v-for="item in firstLevel" :key="item.id" :label="item.name" :value="item.id"></el-option>
            </el-select>
            <el-select v-model="dialogForm.childrenCategoryId" :placeholder="$t('navigation.ejfl')" clearable>
              <el-option v-for="item in secondLevel" :key="item.id" :label="item.name" :value="item.id"></el-option>
            </el-select>
          </el-form-item>
          <!-- <el-form-item :label="$t('navigation.bpbq')">
            <el-select v-model="dialogForm.dialTagIds" multiple>
              <el-option v-for="item in allTags" :key="item.id" :label="item.tagName" :value="item.id"></el-option>
            </el-select>
          </el-form-item> -->
          <el-form-item :label="$t('navigation.bptp')">
            <img-upload actionUrlFix="/api/image/device/upload" :accept='["image/jpg", "image/png", "image/jpeg", "image/gif"]' :src="dialogForm.imageUrl" :limitSize="10"
              @imgUrl-imgUpload="imgUpload" describe="图片支持png、jpg等格式，大小不能超过1MB" />
          </el-form-item>
          <el-form-item :label="$t('navigation.gjhzc')">
            <international-support :isTitle="true" :textareaWordLimit="500" :isTextarea="true" :titleLabel="$t('navigation.bpbt')" :textareaLabel="$t('navigation.bpms')"
              @update-i18nDescs="updateI18nDescs" :i18nDescs="dialogForm.otaFaceI18ns" />
          </el-form-item>
          <div class="flexRow" @click="dialogForm.isPass = !dialogForm.isPass">
            <span>{{$t('navigation.jyjg')}}</span>
            <i :class="dialogForm.isPass ? 'el-icon-caret-bottom' : 'el-icon-caret-top'"></i>
            <el-divider content-position="center">{{$t('navigation.fbt')}}</el-divider>
          </div>

          <!-- 定价信息 -->
          <pricing-information :isResetPricingForm="dialogVisible" :isShowPricingTitle="false" @change-pricing-form="handlePricingForm"
            :editFormData="pricingDialogData"></pricing-information>

        </div>
        </el-form>
        <div class="dialog-footer submit-test-dialog-footer">
          <el-button @click="closeDialog" class="cancelBtn">{{$t('navigation.quxiao')}}</el-button>
          <el-button v-if="dialogStep == 1" @click="nextStep" type="primary" :disabled="zipUploadLoading || watchUploadLoading || dialogFormLoading">{{$t('navigation.xiayibu')}}</el-button>
          <el-button v-if="dialogStep == 2 && $store.state.submitTestType == 1" @click="lastStep" type="primary" :disabled="dialogFormLoading">{{$t('navigation.shangyibu')}}</el-button>
          <el-button v-if="dialogStep == 2" type="primary" :loading="submitTestLoading" :disabled="dialogFormLoading" @click="submitTestBtn" class="confirmBtn">{{$t('navigation.submit')}}</el-button>
        </div>
      </div>
    </el-dialog>
    <!-- 手表型号批量输入弹窗 -->
    <el-dialog width="40%" custom-class="devicDialog" :title="$t('mainPage.qsrsbxhid')" :show-close="true" :append-to-body="false" :modal-append-to-body="false"
      :close-on-click-modal="false" :visible.sync="deviceDialogVisible">
      <el-form :model="deviceDialogForm" v-if="deviceDialogVisible">
        <el-form-item>
          <div style="color: #bbb; font-size: 12px; margin-bottom: 8px;">
            {{ $t('mainPage.batchInputFormatHint') }}<br>
            {{ $t('mainPage.batchInputSeparatorHint') }}
          </div>
          <el-input type="textarea" :rows="8" v-model="deviceTextarea" :placeholder="deviceBatchPlaceholder"></el-input>
        </el-form-item>
        <el-form-item class="btnBox">
          <el-button size="small" type="primary" @click="onCancel">{{$t('mainPage.quxiao')}}</el-button>
          <el-button size="small" type="primary" @click="onConfirm">{{$t('mainPage.queding')}}</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <!-- 价格表 -->
    <order-drawer :drawerDatas="drawerDatas"></order-drawer>
  </div>
</template>

<script>
import ApiService from "@/service/ApiService";
import UIService from "@/service/UIService";
import SubmitTestService from "@/service/SubmitTestService";

import level from "@/assets/icon/level.png";
import level_active from "@/assets/icon/level_active.png";
import OrderDrawer from "@/components/business/OrderDrawer.vue";
import UserEquipment from "@/components/business/UserEquipment.vue";
import ImgUpload from "@/components/business/ImgUpload.vue";
import InternationalSupport from "@/components/business/InternationalSupport.vue";
import pricingInformation from "@/components/business/pricingInformation.vue";

/**
 * 提测 / 表盘资源完善弹窗（两步向导）。
 * 从 Navigation 抽离；仍通过 Vuex submitTestData.dialogVisible 控制显示，
 * SettingsPanel「完善信息」与 Navigation「提测」按钮均依赖同一 store 状态。
 */
export default {
  name: "SubmitTestDialog",
  components: {
    UserEquipment,
    OrderDrawer,
    ImgUpload,
    InternationalSupport,
    pricingInformation,
  },
  data() {
    return {
      level,
      level_active,
      dialogForm: {
        isPass: true,
        otaFacePrices: [],
      },
      projectListSelect: [],
      authorSelect: [],
      levelArr: [1, 2, 3, 4, 5],
      levelLabelArr: [
        this.$t("navigation.level1"),
        this.$t("navigation.level2"),
        this.$t("navigation.level3"),
        this.$t("navigation.level4"),
        this.$t("navigation.level5"),
      ],
      levelLabel: this.$t("navigation.level3"),
      urgentLevel: 3,
      dialList: [],
      fileList: [],
      zipUploadLoading: false,
      watchUploadLoading: false,
      componentsData: {},
      pricingDialogData: {},
      dialogStep: 1,
      deviceDialogVisible: false,
      deviceDialogForm: {},
      deviceTextarea: "",
      /** 打开弹窗 / getDialogForm 拉取接口数据时的 loading（含「已完善」进入第二步） */
      dialogFormLoading: false,
      firstLevel: [],
      secondLevel: [],
      allTags: [],
      zidingyidingjiaRadio: 1,
      iOSList: [],
      andriodList: [],
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 86400000;
        },
      },
      themePricesArr: [],
      drawerDatas: {
        drawerVisible: false,
        drawerId: null,
        drawerTitle: "",
      },
    };
  },
  computed: {
    dialogVisible() {
      return this.$store.state.submitTestData.dialogVisible;
    },
    submitTestLoading() {
      return this.$store.state.submitTestLoading;
    },
    /** 表单加载或提交提测时显示遮罩 loading */
    dialogLoading() {
      return this.dialogFormLoading || this.submitTestLoading;
    },
    dialogLoadingText() {
      if (this.submitTestLoading) {
        return this.$t('navigation.tjzz');
      }
      if (this.dialogFormLoading) {
        return this.$t('navigation.zzjz');
      }
      return '';
    },
    deviceBatchPlaceholder() {
      return this.$t('mainPage.batchInputPlaceholder');
    },
  },
  watch: {
    dialogVisible(nVal) {
      // 提测弹窗打开时关闭画布快捷键，避免 Delete 误删选中控件
      this.$store.dispatch('setKeyboard', !nVal);
      if (!nVal) {
        this.closeDialog();
      } else {
        if (this.$store.state.submitTestType == 2) {
          this.dialogStep = 2;
        }
        this.getDialogForm();
      }
    },
  },
  methods: {
    handlePricingForm(val, status) {
      this.dialogForm.pricingType = val.pricingType;
      this.dialogForm.expireType = val.expireType;
      this.dialogForm.expireDays = val.expireDays || "";
      this.dialogForm.pricingWay = val.pricingWay;
      this.dialogForm.pricingDialogData = {
        pricingType: val.pricingType,
        pricingWay: val.pricingWay,
        expireType: val.expireType,
        expireDays: val.expireDays,
        sportPartnerPrices: val.otaFacePrices || [],
      };
      if (status === "changeExpire") {
        return;
      }
      if (val.pricingType === 1) {
        if (val.pricingWay === 1) {
          if (!this.dialogForm.otaFacePrices) {
            this.dialogForm.otaFacePrices = [];
          }
          let APPLE_index = this.dialogForm.otaFacePrices.findIndex(
            (item) => item.platformType === "APP_STORE"
          );
          let GOOGLE_index = this.dialogForm.otaFacePrices.findIndex(
            (item) => item.platformType === "GOOGLE_PLAY"
          );
          if (status === "changePlat") {
            this.dialogForm.otaFacePrices = [];
          }
          if (val.googleObj) {
            if (GOOGLE_index > -1) {
              this.dialogForm.otaFacePrices[GOOGLE_index] = val.googleObj;
            } else {
              this.dialogForm.otaFacePrices.push(val.googleObj);
            }
          }

          if (val.appleObj) {
            if (APPLE_index > -1) {
              this.dialogForm.otaFacePrices[APPLE_index] = val.appleObj;
            } else {
              this.dialogForm.otaFacePrices.push(val.appleObj);
            }
          }
        } else if (val.pricingWay === 2) {
          this.dialogForm.otaFacePrices = [];
          let obj = {
            pricingType: val.pricingType,
            pricingWay: val.pricingWay,
            exchangeIntegral: val.exchangeIntegral,
            exchangeType: val.exchangeType,
            startTime: val.startTime,
            endTime: val.endTime,
          };
          this.dialogForm.otaFacePrices.push(obj);
        }
        this.dialogForm.pricingDialogData.sportPartnerPrices = this.dialogForm.otaFacePrices;
      } else {
        this.dialogForm.otaFacePrices = [];
      }
    },
    // 查看价格表
    handlePriceTable(type) {
      let drawerTitle = "";
      if (type == "ios") {
        this.iOSList.forEach((el) => {
          if (el.id == this.dialogForm.iOSPrice) {
            drawerTitle = el.priceListName;
          }
        });
        this.drawerDatas.drawerId = this.dialogForm.iOSPrice;
      } else {
        this.andriodList.forEach((el) => {
          if (el.id == this.dialogForm.AndriodPrice) {
            drawerTitle = el.priceListName;
          }
        });
        this.drawerDatas.drawerId = this.dialogForm.AndriodPrice;
      }
      this.drawerDatas.drawerVisible = true;
      this.drawerDatas.drawerTitle = drawerTitle;
    },
    // 定价方式变更
    pricingWayChange(val) {
      if (val == 1) {
        this.dialogForm.pricingWay1 = true;
        this.dialogForm.pricingWay2 = false;
      }
      if (val == 2) {
        this.dialogForm.pricingWay1 = false;
        this.dialogForm.pricingWay2 = true;
      }
    },
    // 选择价格表
    handleOstype(val, type) {
      let obj = {
        pricingType: 1,
        pricingWay: 1,
        platformType: type == 1 ? "APP_STORE" : "GOOGLE_PLAY",
        osType: type == 1 ? "Ios" : "Android",
        priceListId: val,
      };
      if (type == 1) {
        this.themePricesArr[0] = obj;
      } else {
        this.themePricesArr[1] = obj;
      }
    },
    updateI18nDescs(val) {
      this.dialogForm.otaFaceI18ns = JSON.parse(JSON.stringify(val));
      // 同步更新 dialogForm.name，取默认语言的标题
      // if (val && val.length > 0) {
      //   const defaultLang = val.find(item => item.defaultLanguage) || val[0];
      //   if (defaultLang && defaultLang.title) {
      //     this.dialogForm.name = defaultLang.title;
      //   }
      // }
    },
    // 获取价格表
    async getPriceList() {
      let res = await ApiService.allPriceList({ enabled: true, type: 1 });
      try {
        let { resStatus, message, result } = res;
        if (resStatus !== 200) throw Error(resStatus + ": " + message);
        if (!result) {
          throw Error("接口返回数据为空");
        }
        const priceList = result;
        this.iOSList = [];
        this.andriodList = [];
        priceList.map((el) => {
          if (el.osType == 1) {
            this.iOSList.push(el);
          } else {
            this.andriodList.push(el);
          }
        });
      } catch (err) {
        console.error(err);
      }
    },
    // 获取表盘标签
    async getAlltags() {
      try {
        let res = await ApiService.dialLabelList();
        let { resStatus, message, result } = res;
        if (resStatus !== 200) throw Error(resStatus + " " + message);
        this.allTags = result;
      } catch (err) {
        console.error(err);
      }
    },
    //  获取 一级分类
    async getLevel1List() {
      let obj = {
        categoryLevel: 1,
      };
      try {
        let res = await ApiService.getClassifyByLevel(obj);
        let { resStatus, message, result } = res;
        if (resStatus !== 200) throw Error(resStatus, message);
        if (!result || result.length === 0) {
          this.firstLevel = [];
          throw new Error("请求返回结果为空");
        }
        this.firstLevel = result;
      } catch (err) {
        console.log(err);
      } finally {
        this.loading = false;
      }
    },
    async handleLevel1(val) {
      this.$set(this.dialogForm, "childrenCategoryId", "");
      this.getLevel2List(val);
    },
    //  获取 二级分类
    async getLevel2List(val) {
      let obj = {
        categoryLevel: 2,
      };
      if (val) {
        obj.parentCategoryIds = [val];
      }
      try {
        let res = await ApiService.getCategoriesByLevel(obj);
        let { resStatus, message, result } = res;
        if (resStatus !== 200) throw Error(resStatus, message);
        if (!result || result.length === 0) {
          this.secondLevel = [];
          throw new Error("请求返回结果为空");
        }
        this.secondLevel = result;
      } catch (err) {
        console.log(err);
      }
    },
    onCancel() {
      this.deviceTextarea = ""; // 清除批量输入的内容
      this.deviceDialogVisible = false;
    },
    onConfirm() {
      if (!this.deviceTextarea) {
        this.$message.warning('请输入设备型号和设备ID');
        return;
      }
      
      try {
        // 解析输入的数据，按行处理，每行格式为"型号名称:设备ID1,设备ID2,..."
        const parsedData = SubmitTestService.parseBatchInput(this.deviceTextarea);
        
        if (parsedData.length === 0) {
          this.$message.warning('没有解析到有效数据，请检查输入格式');
          return;
        }
        
        // 调用接口获取设备型号列表，然后匹配ID
        this.resolveDeviceIdsFromServer(parsedData);
        
      } catch (error) {
        this.$message.error(error.message || '批量输入格式错误，请检查输入格式');
        return;
      }
    },
    
    // 解析批量输入的数据，按行处理
    
    // 根据设备名称查找对应的ID
    async resolveDeviceIdsFromServer(parsedData) {
      try {
        // 调用接口获取设备型号列表
        let res = await ApiService.appIdToDeviceModels({});
        let { resStatus, message, result: deviceModelList } = res;
        if (resStatus !== 200) throw Error(resStatus + ": " + message);
        if (!deviceModelList || deviceModelList.length === 0) {
          throw new Error("请求返回结果为空");
        }
        
        // 用于存储找到的型号ID、型号名称、设备ID和设备名称
        const foundModelIds = [];
        const foundModelNames = [];
        const foundFirmwareIds = [];
        const foundDeviceNames = [];

        const normalizeText = (text) =>
          String(text === null || text === undefined ? "" : text)
            .trim()
            .toLowerCase();
        
        // 遍历解析出的每一行数据
        parsedData.forEach(item => {
          const normalizedModelName = normalizeText(item.modelName);
          const normalizedDeviceNameSet = new Set(
            (item.deviceNames || []).map(name => normalizeText(name))
          );

          // 在设备型号列表中查找匹配的型号
          const modelItem = deviceModelList.find(m => 
            normalizeText(m.name) === normalizedModelName ||
            normalizeText(m.model) === normalizedModelName
          );
          
          if (modelItem) {
            foundModelIds.push(modelItem.id);
            foundModelNames.push(modelItem.name);
            
            // 在该型号的设备列表中查找匹配的设备
            if (modelItem.devices && modelItem.devices.length > 0) {
              modelItem.devices.forEach(device => {
                if (normalizedDeviceNameSet.has(normalizeText(device.name))) {
                  foundFirmwareIds.push(device.id); // 设备ID
                  foundDeviceNames.push(device.name); // 设备名称
                }
              });
            }
          }
        });
        
        // 检查是否找到了匹配的型号和设备
        if (foundModelIds.length === 0) {
          this.$message.warning('未找到匹配的设备型号，请检查输入的型号名称');
          return;
        }
        
        if (foundFirmwareIds.length === 0) {
          this.$message.warning('未找到匹配的设备ID，请检查输入的设备ID');
          return;
        }
        
        // 更新数据 - 和handleUserEquipment保持一致的参数格式
        this.dialogForm.deviceModels = foundModelIds;
        this.dialogForm.deviceIds = foundFirmwareIds;
        
        // 更新componentsData以便UserEquipment组件能显示 - 使用名称
        this.componentsData = {
          firmwareIds: foundFirmwareIds.join(","), // 设备ID
          modelsId: foundModelIds.join(","), // 型号ID
          models: foundModelNames.join(","), // 型号名称
          deviceIds: foundDeviceNames.join(",") // 设备名称
        };
        this.dialogForm.componentsData = this.componentsData;
        
        this.$message.success(`批量输入成功，共 ${foundModelIds.length} 个型号，${foundFirmwareIds.length} 个设备ID`);
        
      } catch (error) {
        console.error('获取设备列表失败:', error);
        this.$message.error('获取设备列表失败：' + (error.message || '未知错误'));
        return;
      }
      
      this.deviceDialogVisible = false;
    },
    // 字符串处理
    openBatchInput() {
      // 打开弹窗
      this.deviceDialogVisible = true;
    },
    handleUserEquipment(val) {
      this.dialogForm.deviceModels = val.modelsId
        ? val.modelsId.split(",")
        : [];
      this.dialogForm.deviceIds = val.firmwareIds
        ? val.firmwareIds.split(",")
        : []; //固件id
      this.componentsData = val;
      this.dialogForm.componentsData = this.componentsData;
    },
    beforeAvatarUpload(file) {
      let isZipOrWatch = file.name.endsWith(".zip");
      let uploadHint = this.$t("navigation.uploadOnZipHint");

      if (!isZipOrWatch) {
        this.$message.warning(uploadHint);
      }

      return isZipOrWatch;
    },
    beforeWatchUpload(file) {
      let isZipOrWatch = file.name.endsWith(".watch");
      let uploadHint = this.$t("navigation.uploadNoWatchHint");

      if (!isZipOrWatch) {
        this.$message.warning(uploadHint);
      }

      return isZipOrWatch;
    },
    fujianUpload(options) {
      // 这个只上传zip
      const { file } = options; // 获取文件对象
      const formData = new FormData();
      formData.append("file", file); // 将文件添加到 FormData
      this.$set(this, "zipUploadLoading", true);
      ApiService.uploadPackage(formData).then((response) => {
        if (response.status === 200) {
          response.json().then((resJson) => {
            this.dialogForm.zipUrl = resJson.result.linkUrl;
            this.$set(this, "zipUploadLoading", false);
          });
        } else {
          this.$message(this.$t("navigation.scsb"));
        }
      });
    },
    watchUpload(options) {
      // 这个只上传watch
      const { file } = options; // 获取文件对象
      const formData = new FormData();
      formData.append("file", file); // 将文件添加到 FormData
      this.$set(this, "watchUploadLoading", true);
      ApiService.uploadPackage(formData).then((response) => {
        if (response.status === 200) {
          response.json().then((resJson) => {
            this.dialogForm.watchUrl = resJson.result.linkUrl;
            this.$set(this, "watchUploadLoading", false);
          });
        } else {
          this.$message(this.$t("navigation.scsb"));
        }
      });
    },
    // 获取作者列表
    getAuthorList() {
      ApiService.getAuthorList()
        .then((res) => {
          if (res.success) {
            this.authorSelect = res.result.map((it) => {
              return {
                ...it,
                label: it.username + "-" + it.account,
              };
            });
          }
        })
        .catch((err) => {});
    },
    // 获取复用项目列表
    getProjectMineList() {
      ApiService.getProjectMineList()
        .then((res) => {
          if (res.success) {
            this.dialList = res.result.map((it) => {
              return {
                ...it,
                label:
                  (it.faceName || "") +
                  "(" +
                  (it.deviceModelId || "") +
                  "-" +
                  (it.deviceModelName
                    ? it.deviceModelName.match(/（(.*?)）/)[1]
                    : "") +
                  ")",
              };
            });
          }
        })
        .catch((err) => {
          console.log(err, 1111111);
        });
    },
    dialValChange(val) {
      // this.dialogForm.remark = this.dialList.find((it) => it.id == val).remark;
      this.$set(
        this.dialogForm,
        "remark",
        this.dialList.find((it) => it.id == val).remark
      );
    },
    levelHandle(i) {
      this.urgentLevel = i + 1;
      this.levelLabel = this.levelLabelArr[i];
    },


    imgUpload(res) {
      this.dialogForm.imageUrl = res;
    },

    async getDialogForm() {
      this.dialogFormLoading = true;
      try {
      this.dialogForm = {};
      this.pricingDialogData = {};
      this.componentsData = {}; // 重置设备数据，避免切换项目后残留旧数据
      this.deviceTextarea = ""; // 重置批量输入内容
      await this.getProjectList();
      await this.getAuthorList();
      await this.getProjectMineList();

      await SubmitTestService.ensureVeryFitToken();
      // 表盘一级分类
      await this.getLevel1List();
      // 表盘二级分类
      await this.getLevel2List(null);
      // // 获取表盘标签
      // await this.getAlltags();
      // 获取价格表
      await this.getPriceList();

      let waitCompleteInfo = {};
      let params = {
        faceId: String(this.$store.state.project.projectId),
      };
      if (this.$store.state.otaFaceId) {
        // 获取表盘资源详情列表
        await ApiService.dialResourceFind({
          id: this.$store.state.otaFaceId,
        })
          .then((res) => {
            if (res.success) {
              if (res.result) {
                let result = res.result;

                waitCompleteInfo = {
                  ...res.result,
                  categoryId: result.faceCategory && result.faceCategory.id,
                  childrenCategoryId: result.childrenCategoryId,
                  otaFaceI18ns: result.otaFaceI18ns,
                  otaFacePrices: result.otaFacePrices,
                };
                // 定价信息
                waitCompleteInfo.pricingDialogData = {
                  pricingType: waitCompleteInfo.pricingType,
                  pricingWay: waitCompleteInfo.pricingWay,
                  expireType: waitCompleteInfo.expireType,
                  expireDays: waitCompleteInfo.expireDays,
                  sportPartnerPrices: waitCompleteInfo.otaFacePrices || [],
                };
                if (result.devices) {
                  waitCompleteInfo.componentsData = {
                    deviceIds: Array.from(
                      new Set(result.devices.map((it) => it.name))
                    ).join(","),
                    firmwareIds: Array.from(
                      new Set(result.devices.map((it) => it.id))
                    ).join(","),
                    models: Array.from(
                      new Set(result.devices.map((it) => it.deviceModel.model))
                    ).join(","),
                    modelsId: Array.from(
                      new Set(result.devices.map((it) => it.deviceModel.id))
                    ).join(","),
                  };
                  waitCompleteInfo.deviceModels = waitCompleteInfo
                    .componentsData.modelsId
                    ? waitCompleteInfo.componentsData.modelsId.split(",")
                    : [];
                  waitCompleteInfo.deviceIds = waitCompleteInfo.componentsData
                    .firmwareIds
                    ? waitCompleteInfo.componentsData.firmwareIds.split(",")
                    : []; //固件id
                }
              } else {
                waitCompleteInfo = SubmitTestService.parseStoreWaitCompleteInfo(this.$store);
              }
            }
          })
          .catch((err) => {
            console.log(err, 1111111);
          });
      } else {
        waitCompleteInfo = SubmitTestService.parseStoreWaitCompleteInfo(this.$store);
      }
      if (this.$store.state.submitTestType == 1) {
        // 获取之前的提测记录
        await ApiService.getTestHistory(params)
          .then((res) => {
            if (res.success) {
              if (res.result) {
                // 获取上一次提交的数据
                if (waitCompleteInfo) {
                  let obj = {
                    ...waitCompleteInfo,

                    isPass: true,
                    projectName: res.result.projectName,
                    // authorId: Number(localStorage.getItem("authorId")),
                    // 作者信息从本地缓存中获取上一次设置的数据
                    remark: res.result.remark,
                    urgentLevel: res.result.urgentLevel,
                    zipUrl: res.result.fileUrl,
                  };
                  delete obj.authorId;
                  this.$set(this, "dialogForm", obj);
                  if (obj.componentsData) {
                    this.$set(this, "componentsData", obj.componentsData);
                  }
                  if (obj.pricingDialogData) {
                    this.pricingDialogData = JSON.parse(
                      JSON.stringify(obj.pricingDialogData)
                    );
                  }
                } else {
                  let obj = {
                    isPass: true,
                    projectName: res.result.projectName,
                    // authorId: Number(localStorage.getItem("authorId")),
                    // 作者信息从本地缓存中获取上一次设置的数据
                    remark: res.result.remark,
                    urgentLevel: res.result.urgentLevel,
                    zipUrl: res.result.fileUrl,
                  };
                  delete obj.authorId;
                  this.$set(this, "dialogForm", obj);
                }
              } else {
                if (waitCompleteInfo) {
                  let obj = {
                    ...waitCompleteInfo,
                  };
                  this.$set(this, "dialogForm", obj);
                  if (obj.componentsData) {
                    this.$set(this, "componentsData", obj.componentsData);
                  }
                  if (obj.pricingDialogData) {
                    this.pricingDialogData = JSON.parse(
                      JSON.stringify(obj.pricingDialogData)
                    );
                  }
                }
              }
              this.fileList = [
                {
                  url: res.result.fileUrl,
                  name: SubmitTestService.extractFileNameFromUrl(res.result.fileUrl),
                },
              ];
            }
          })
          .catch((err) => {});
      } else {
        if (waitCompleteInfo) {
          let obj = {
            ...waitCompleteInfo,
          };
          this.$set(this, "dialogForm", obj);
          if (obj.componentsData) {
            this.$set(this, "componentsData", obj.componentsData);
          }
          if (obj.pricingDialogData) {
            this.pricingDialogData = JSON.parse(
              JSON.stringify(obj.pricingDialogData)
            );
          }
        }
      }
      console.log(this.dialogForm, this.pricingDialogData, 33);

      // 新增提测：名称默认取当前工程表盘名（不覆盖已有/编辑数据）
      const hasOtaFaceId = !!this.$store.state.otaFaceId;
      if (!hasOtaFaceId && !this.dialogForm.name) {
        this.$set(
          this.dialogForm,
          "name",
          (this.$store.state.project && this.$store.state.project.dialName) || ""
        );
      }

      this.$store.dispatch(
        "changeWaitCompleteInfo",
        JSON.stringify(this.dialogForm)
      );
      } finally {
        this.dialogFormLoading = false;
      }
    },
    nextStep() {
      if (!this.dialogForm.projectName) {
        this.$message({
          message: this.$t("navigation.submitTestPlaceholder"),
          type: "warning",
        });
        return;
      }
      if (!this.dialogForm.authorId) {
        this.$message({
          message: this.$t("navigation.submitTestAuthor"),
          type: "warning",
        });
        return;
      }
      // if (!this.dialogForm.remark) {
      //   this.$message({
      //     message: this.$t("navigation.submitTestDescriptions"),
      //     type: "warning",
      //   });
      //   return;
      // }
      this.dialogStep = 2;
    },
    lastStep() {
      this.dialogStep = 1;
    },
    closeDialog() {
      this.dialogFormLoading = false;
      this.$store.dispatch("setSubmitTestLoading", false);
      this.$store.dispatch("changeSubmitTestDialogDialogVisible", false);
      this.dialogStep = 1;
      if (this.$refs.uploadRef1) {
        this.$refs.uploadRef1.clearFiles(); // 清除上传组件的内容
      }
      if (this.$refs.uploadRef2) {
        this.$refs.uploadRef2.clearFiles(); // 清除上传组件的内容
      }
      this.fileList = []; // 清空文件列表
      this.deviceTextarea = ""; // 清除批量输入的内容
      // this.$set(this, "dialogForm", {});
    },
    getProjectList() {
      UIService.getAllSubmitTestProjectList().then((res) => {
        if (res.success) {
          this.projectListSelect = res.result.map((item) => {
            return {
              label: item,
              value: item,
            };
          });
        } else {
          UIService.uiMessageError(res);
        }
      });
    },
    doSubmitTest() {
      // 先校验并上传zip包并提测（提测并提交表盘资源信息）
      this.$store.dispatch("setSubmitTestLoading", true);
      UIService.export(this.$store.state, 2); //第二个参数  1表示一键下发  2表示提测
    },
    prepareSubmitTestForm() {
      if (this.$store.state.submitTestType == 1) {
        // 先把上一步的数据给提交
        this.dialogForm.urgentLevel = this.urgentLevel;
        // 先保存弹窗填写的数据（保留 dialogVisible，避免提测弹窗被关掉）
        this.$store.dispatch("changeSubmitTestData", {
          ...this.$store.state.submitTestData,
          ...this.dialogForm,
          dialogVisible: true,
        });
        const authorItem = this.authorSelect.find(
          (it) => it.id == this.dialogForm.authorId
        );
        if (authorItem) {
          this.dialogForm.author = authorItem.label;
        }
      }
      // 存储当前提测表单数据
      this.$store.dispatch(
        "changeWaitCompleteInfo",
        JSON.stringify(this.dialogForm)
      );
    },
    // 提交
    submitTestBtn() {
      this.prepareSubmitTestForm();
      const missingFields = SubmitTestService.getMissingDialResourceFieldLabels(this.dialogForm, this.$t.bind(this));
      // 必填项填写完整则按照原逻辑走
      if (missingFields.length === 0) {
        this.doSubmitTest();
        return;
      }
      // 必填项不完整，提示用户确认是否继续提测
      const language =
        (this.$store.state.user && this.$store.state.user.language) ||
        localStorage.getItem("language");
      const fieldsText = missingFields.join(language === "en" ? ", " : "、");
      this.$confirm(
        this.$t("navigation.submitTestIncompleteTip", {
          fields: fieldsText,
        }),
        this.$t("navigation.ts"),
        {
          confirmButtonText: this.$t("navigation.shi"),
          cancelButtonText: this.$t("navigation.fou"),
          type: "warning",
        }
      )
        .then(() => {
          this.doSubmitTest();
        })
        .catch(() => {});
    },
  },
};
</script>

<style lang="scss" scoped>
.submit-test-root {

::v-deep .el-dialog__body {
  padding: 0;
}
.bindIdoDemoDial {
  ::v-deep .el-dialog {
    width: 800px;
    height: 480px;
    background: linear-gradient(180deg, #2d2d2d 0%, #242424 100%);
    box-shadow: 0px 2px 30px 0px rgba(0, 0, 0, 0.5);
    border-radius: 8px;
    display: flex;
    flex-direction: column;
  }
  ::v-deep .el-dialog__header {
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
    height: 40px;
    line-height: 40px;
    padding: 0px;
    display: block;
    text-align: center;
    background: #1d1d1d;
    .el-dialog__title {
      font-family: MiSans-Medium, MiSans;
      font-weight: 500;
      color: #bbb;
      line-height: 16px;
    }
    .el-dialog__headerbtn {
      top: 10px;
    }
  }
  ::v-deep .el-dialog__body {
    background: #4f4f4f;
    padding: 30px 16px;
    flex: 1;
  }
  ::v-deep .el-dialog__footer {
    background: #4f4f4f;
    padding: 0 16px;
    height: 60px;
    line-height: 60px;
    .cancelBtn {
      border-radius: 6px;
      opacity: 0.2;
      border: 2px solid #ffffff;
      color: #fff;
      background: #242424;
    }
  }
  ::v-deep .el-form-item__label {
    color: #bbb;
  }
  ::v-deep .el-textarea__inner {
    background: #404040;
    color: #bbb;
  }
  ::v-deep .el-input__inner {
    color: #bbb;
  }
}

.ticeDial {
  .submit-test-dialog-panel {
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: 380px;
    margin: -30px -16px;
    // 负 margin 吃掉了 dialog body 的内边距，这里补回四周留白
    padding: 30px 24px 16px;
    ::v-deep .el-loading-mask {
      z-index: 10;
    }
    ::v-deep .el-loading-text {
      color: #fff;
    }
  }
  .submit-test-dialog-footer {
    margin-top: auto;
    background: #4f4f4f;
    padding: 0;
    height: 60px;
    line-height: 60px;
    text-align: right;
    flex-shrink: 0;
    .cancelBtn {
      border-radius: 6px;
      opacity: 0.2;
      border: 2px solid #ffffff;
      color: #fff;
      background: #242424;
    }
  }
  .ticeFlex {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  ::v-deep .l {
    display: flex;
    align-items: center;
    margin-bottom: 5px;
    img {
      width: 25px;
      height: 25px;
      margin-right: 5px;
      cursor: pointer;
    }
    .font {
      color: #fff;
    }
  }
  .r {
    margin-bottom: 5px;
  }
  .upload {
    width: 100%;
    padding: 30px;
    border: 1px solid #bbb;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    ::v-deep .el-upload__text,
    .el-icon-upload,
    .el-upload-list__item-name {
      color: #bbb;
    }
    ::v-deep .el-icon-upload {
      font-size: 40px;
    }
  }
}
::v-deep .devicDialog {
  padding: 10px 20px;
  background: #54575b !important;
  .el-dialog__title {
    color: #bae2e8;
  }
  .el-textarea {
    color: #999;
  }
}
.flexRow {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  span {
    display: inline-block;
    width: 100px;
    color: #b9b0b0;
    font-size: 16px;
  }
  i {
    color: #b9b0b0;
    font-size: 20px;
  }
}
::v-deep .el-radio__label {
  color: #bbb;
}
.dingjiafangshi {
  .dingjiafangshiBox {
    position: relative;
  }

  .lTitle {
    position: absolute;
    top: 0;
    left: -100px;
    color: #eee;

    &::before {
      content: "*";
      color: red;
      margin-right: 5px;
    }
  }

  .item {
    border-bottom: 1px solid #ddd;
    margin-bottom: 20px;
    ::v-deep .el-checkbox__label {
      color: #eee;
    }
  }

  .jifendingjiaHint {
    display: inline-block;
    margin-left: 10px;
    border-left: 1px solid #ddd;
    padding-left: 10px;
    color: #666;
  }

  .it {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    line-height: 60px;
    margin: 10px 0;

    .label {
      width: 200px;
      color: #eee;
    }
  }
}
}
</style>



// WEBPACK FOOTER //
// src/components/submitTest/SubmitTestDialog.vue