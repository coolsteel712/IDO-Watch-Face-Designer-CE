<template>
  <div class="panel" v-loading="loading">
    <div class="panel-box">
      <div class="title">
        {{
          createType == 1
            ? $t("mainPage.hysybpczgj")
            : $t("mainPage.xinjianbiaopan")
        }}
      </div>
      <div class="box">
        <!-- 最新项目 -->
        <div class="history" v-if="createType == 1">
          <p class="flexRow">
            <span>{{ $t("mainPage.zuixinxiangmu") }}</span>
            <el-input
              class="inputBox"
              :placeholder="$t('mainPage.qsrxmmccx')"
              suffix-icon="el-icon-search"
              v-model="searchContent"
              @change="changeSearch"
            >
            </el-input>
          </p>
          <div
            class="history-box"
            v-infinite-scroll="load"
            :infinite-scroll-distance="300"
            :infinite-scroll-immediate="true"
          >
            <div
              class="history-box_item"
              v-for="(item, index) in historySearchList"
              :key="index"
              :class="{ active: item.id === activeId }"
              @click="selectItem(item)"
              @dblclick="openProjectVeifyHaveFirmwareId(item)"
            >
              <div class="item_left">
                <img :src="item.dialPreview || item.imageUrl" alt="" />
              </div>
              <div class="item_right">
                <div class="name" style="">
                  {{ item.dialName }}
                </div>
                <p>
                  {{ $t("mainPage.pmfbl") }}: {{ item.resolutionRatioWide }}*{{
                    item.resolutionRatioHigh
                  }}
                </p>
                <p>
                  {{ $t("mainPage.zcsbxh") }}: {{ item.deviceId }}（{{
                    item.deviceName
                  }}）
                </p>
                <div class="ibFlex">
                  <span
                    >{{ $t("mainPage.bpdx") }}: {{ item.dialSize || 0 }}KB</span
                  >
                  <div>
                    <!-- <span class="btn" @click="newVersion(item)">
                      <i class="el-icon-mobile"></i>
                      {{$t('mainPage.xjbb')}}
                    </span> -->
                    <span
                      style="margin-left: 20px"
                      class="btn"
                      @click="copyAndCreate(item)"
                    >
                      <i class="el-icon-document-copy"></i>
                      {{ $t("mainPage.fzxj") }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <el-empty
              :description="$t('mainPage.zwsj')"
              v-if="!loading && historySearchList.length == 0"
            ></el-empty>
          </div>
        </div>
        <!-- 新建 -->
        <el-form :model="panelForm" v-if="createType != 1">
          <el-form-item
            :label="$t('mainPage.biaopanmingcheng')"
            prop="dialName"
          >
            <el-input
              oninput="value=value.replace(/[\u4e00-\u9fa5]/ig,'')"
              v-model="panelForm.dialName"
              maxlength="20"
              show-word-limit
              :placeholder="$t('mainPage.qsrbpmczczc10zf')"
            />
          </el-form-item>
          <el-form-item :label="$t('mainPage.zcsbxh')">
            <!-- <div style="margin-top:40px;position:relative;">
              <user-equipment v-if="componentsData" :associatedAPP="false" @close-user-equipment="handleUserEquipment" :componentsData="componentsData"
              ></user-equipment>
              <div style="position:absolute;left:100px;top:0px;"><el-button type="primary" size="small" @click="openBatchInput">{{$t('mainPage.plsr')}}</el-button></div>
            </div> -->
            <el-select
              v-model="panelForm.firmwareId"
              placeholder="-"
              style="width: 100%"
              popper-class="custom"
              filterable
              @change="changeDevice"
            >
              <el-option
                v-for="(item, index) in modelList"
                :key="index"
                :label="item.newLabel"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-form>
        <div class="moreBox" @click="expandDiv" v-if="createType != 1">
          <span>更多设置</span>
          <i class="el-icon-caret-bottom" v-if="!isExpand"></i>
          <i class="el-icon-caret-top" v-if="isExpand"></i>
          <div style="width: 320px; height: 1px; background: #999"></div>
        </div>
        <el-form :model="panelForm" v-if="isExpand">
          <template>
            <el-form-item
              :label="$t('mainPage.banben')"
              prop="versionMsg"
              required
            >
              <el-input
                v-model="panelForm.versionMsg"
                maxlength="20"
                show-word-limit
                :placeholder="$t('mainPage.qsrbpmczccz20zf')"
              >
                <template slot="prepend">V</template>
              </el-input>
            </el-form-item>
            <el-form-item :label="$t('mainPage.zuozhe')" prop="author" required>
              <el-input
                v-model="panelForm.author"
                maxlength="20"
                show-word-limit
                :placeholder="$t('mainPage.qsrzzxx')"
              />
            </el-form-item>
            <el-form-item :label="$t('mainPage.miaosuxinxi')" prop="remark">
              <el-input
                v-model="panelForm.remark"
                type="textarea"
                :rows="5"
                maxlength="200"
                show-word-limit
                :placeholder="$t('mainPage.qsrmsxx')"
              />
            </el-form-item>
          </template>
        </el-form>

        <div class="btns">
          <el-button
            v-if="createType == 1"
            class="block"
            size="small"
            @click="openProject()"
            :disabled="!activeId"
            >{{ $t("mainPage.dakai") }}
          </el-button>
          <el-button
            v-if="createType == 1"
            class="block"
            size="small"
            @click="importProject"
            >{{ $t("mainPage.daoru") }}</el-button
          >
          <el-button
            v-if="createType != 3"
            type="primary"
            size="small"
            @click="addProject"
            >{{ $t("mainPage.xinjian") }}</el-button
          >
          <el-button
            v-if="createType == 3"
            type="primary"
            size="small"
            @click="copyAndCreate"
            >{{ $t("mainPage.xinjian") }}</el-button
          >
          <el-button
            v-if="createType != 1"
            class="block"
            size="small"
            @click="cancel"
            >{{ $t("mainPage.quxiao") }}</el-button
          >
        </div>
      </div>
    </div>

    <!-- 上传本地文件 -->
    <el-upload
      ref="upload"
      v-show="false"
      action="upload"
      :auto-upload="false"
      :on-change="importProjectVeifyHaveFirmwareId"
      :show-file-list="false"
      style="height: 100px"
      accept=".piwf"
    >
    </el-upload>
    <!-- 无设备id提示弹窗 -->
    <el-dialog
      width="25%"
      custom-class="dialog"
      :title="$t('mainPage.qxzsbxhdydgjid')"
      :show-close="true"
      :append-to-body="false"
      :modal-append-to-body="false"
      :close-on-click-modal="false"
      :visible.sync="dialogVisible"
    >
      <el-form :model="dialogForm" v-if="dialogVisible">
        <el-form-item :label="$t('mainPage.zcsbxh')" prop="firmwareId" required>
          <el-select
            v-model="dialogForm.firmwareId"
            style="width: 100%"
            popper-class="custom"
            filterable
          >
            <el-option
              v-for="(item, index) in modelListFilter"
              :key="index"
              :label="item.newLabel"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item class="btnBox">
          <el-button size="small" type="primary" @click="handleConfirm">{{
            $t("mainPage.queding")
          }}</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <!-- 手表型号批量输入弹窗 -->
    <el-dialog
      width="25%"
      custom-class="devicDialog"
      :title="$t('mainPage.qsrsbxhid')"
      :show-close="true"
      :append-to-body="false"
      :modal-append-to-body="false"
      :close-on-click-modal="false"
      :visible.sync="deviceDialogVisible"
    >
      <el-form :model="deviceDialogForm" v-if="deviceDialogVisible">
        <el-form-item>
          <el-input
            type="textarea"
            :rows="6"
            :placeholder="$t('mainPage.qsrsbxx')"
            v-model="deviceTextarea"
          ></el-input>
        </el-form-item>
        <el-form-item class="btnBox">
          <el-button size="small" type="primary" @click="onCancel">{{
            $t("mainPage.quxiao")
          }}</el-button>
          <el-button size="small" type="primary" @click="onConfirm">{{
            $t("mainPage.queding")
          }}</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
import UserEquipment from "@/components/business/UserEquipment.vue";
export default {
  name: "panel",
  components: {
    UserEquipment,
  },
  data() {
    return {
      loading: true,
      createType: 1,
      activeId: "",
      panelForm: {
        dialName: "",
        deviceId: "",
        firmwareId: "",
        versionMsg: 1,
        author: this.$store.state.user.username,
        remark: "",
      },
      historyList: [],
      historySearchList: [],
      modelList: [],
      watchInfo: null,
      searchContent: "",
      pageId: 1,
      pageSize: 10,
      numRows: 0,

      dialogVisible: false,
      dialogType: "", //点击历史项目  1   导入旧项目 2
      dialogFile: "",
      dialogForm: {},
      modelListFilter: [],

      isExpand: false,

      componentsData: {},

      deviceDialogVisible: false,
      deviceDialogForm: {},
      deviceTextarea: "",
    };
  },
  methods: {
    onCancel() {
      this.deviceDialogVisible = false;
    },
    onConfirm() {
      this.deviceDialogVisible = false;
    },
    openBatchInput() {
      this.deviceDialogVisible = true;
    },
    handleUserEquipment(val) {
      let valid = false;
      for (const key in val) {
        if (val[key] !== "") {
          valid = true;
          break;
        }
      }

      this.panelForm.deviceModels = val.modelsId ? val.modelsId.split(",") : [];
      this.panelForm.deviceIds = val.firmwareIds
        ? val.firmwareIds.split(",")
        : []; //这个是id
      // const firmwareIds = val.deviceIds ? val.deviceIds.split(",") : []; //这个是name
      // this.componentsData = val;
      // this.filterFirmwareList = this.deviceIds.map(
      //   (el, i) => {
      //     return {
      //       id: firmwareIds[i],
      //       name: el,
      //     };
      //   }
      // );
    },
    expandDiv() {
      this.isExpand = !this.isExpand;
    },
    changeSearch(val) {
      // this.historySearchList = this.historyList.filter((item) =>
      //   item.dialName.includes(val)
      // );
      this.pageId = 1;
      let params = {
        // dialName: this.searchContent,
        keyWord: this.searchContent,
        pageId: this.pageId,
        pageSize: this.pageSize,
      };
      if (!params.dialName) {
        delete params.dialName;
      }
      UIService.getRecentProjects(params).then((res) => {
        if (res.success) {
          const data = res.result;
          this.historySearchList = data.items;
          this.numRows = data.numRows;
        } else {
          this.$message(res.message);
          if (
            res.resStatus == 201010 &&
            (res.httpStatus == 400 || res.httpStatus == 403)
          ) {
            this.$router.push({
              name: "main",
            });
          }
        }
        this.loading = false;
      });
    },
    changeDevice() {
      // 先给设备型号赋值
      let obj = this.modelList.find(
        (el) => el.value == this.panelForm.firmwareId
      );
      if (obj && JSON.stringify(obj) != "{}") {
        this.panelForm.deviceId = obj.label;
      } else {
        this.$set(this.panelForm, "firmwareId", "");
        this.$message(this.$t("mainPage.qcxxzsbxh"));
        return;
      }
      let firmwareName = obj.firmwareName;
      this.loading = true;
      // 再请求表盘信息
      UIService.getDialDevice(this.panelForm.deviceId).then((res) => {
        if (res.success) {
          if (res.result) {
            console.log(
              res.result,
              firmwareName,
              "新建和复制新建时进入设计器页面前的选择设备型号操作"
            );
            UIService.syncDevicePlatformFlags(res.result, firmwareName);
            this.watchInfo = res.result;
            this.loading = false;
            if (this.watchInfo) {
              let obj = this.modelList.find(
                (el) => el.value == this.panelForm.firmwareId
              );
              if (obj && JSON.stringify(obj) != "{}") {
                this.watchInfo.deviceName = obj.newLabel;
                this.watchInfo.firmwareName = obj.firmwareName;
              }
              this.watchInfo.firmwareId = this.panelForm.firmwareId;
            }
          } else {
            this.loading = false;
            this.$message(this.$t("mainPage.whqdbpxx"));
          }
        } else {
          this.$message(res.message);
        }
      });
    },
    // 导入项目验证是否有固件id
    importProjectVeifyHaveFirmwareId(file) {
      this.loading = true;
      UIService.openFile(file.raw).then((res) => {
        if (res.watchInfo) {
          let project = UIService.projectDataToUiData(res);
          if (!project.project.watchInfo.firmwareId) {
            this.dialogVisible = true;
            this.dialogType = 2;
            this.dialogFile = file;
            this.modelListFilter = this.modelList.filter(
              (it) => it.label == res.watchInfo.deviceId
            );
          } else {
            this.importProjectData(file, true);
          }
        } else {
          this.$message(this.$t("mainPage.gcpzyw"));
        }
        //this.loading = false;
      });
    },
    importProjectData(file, isHaveFirmwareId, firmwareId) {
      this.loading = true;
      UIService.openFile(file.raw).then((res) => {
        if (res.watchInfo) {
          let project = UIService.projectDataToUiData(res);
          UIService.getDialDevice(project.project.watchInfo.deviceId).then(
            (data) => {
              if (data.success) {
                if (!data.result) {
                  this.loading = false;
                  this.$message(this.$t("mainPage.whqdbpxx"));
                  return;
                }
                console.log(
                  data.result,
                  res.watchInfo,
                  "导入piwf文件进入设计器页面的操作"
                );
                this.$store.dispatch("clearStore");
                project.project.watchInfo = data.result;
                if (!isHaveFirmwareId) {
                  if (project.project.watchInfo && firmwareId) {
                    let obj = this.modelList.find(
                      (el) => el.value == this.dialogForm.firmwareId
                    );
                    if (obj && JSON.stringify(obj) != "{}") {
                      project.project.watchInfo.deviceName = obj.newLabel;
                      project.project.watchInfo.firmwareName = obj.firmwareName;
                    }
                    project.project.watchInfo.firmwareId = firmwareId;
                  }
                }
                UIService.syncDevicePlatformFlags(
                  data.result,
                  project.project.watchInfo.firmwareName ||
                    res.watchInfo.firmwareName
                );
                project.project.dialName = data.result.dialName;
                project.project.versionMsg = data.result.versionMsg;
                project.project.remark = data.result.remark;
                project.project.author = data.result.author;
                if (project.project.bkg && project.project.bkg.bgcolor) {
                  project.project.bkg.bgcolor =
                    project.project.bkg.bgcolor.replace("0xFF", "#");
                }

                if (
                  project.bgFiles &&
                  Object.keys(project.bgFiles).length > 0
                ) {
                  this.$store.dispatch("setBgFiles", project.bgFiles);
                }
                this.$store.dispatch("resetStore", project);
                this.$store.dispatch("setReload");
                this.$store.dispatch("setHistory", this.$store.state);
                this.$store.dispatch("changeEdit", {});

                this.$router.push({
                  name: "design",
                });
                UIService.saveProject(this.$store.state).then((res) => {
                  if (res.success) {
                    sessionStorage.setItem("activeId", res.result);
                    this.$store.dispatch("createProject", {
                      projectId: res.result,
                    });
                    UIService.updateProject(this.$store.state).then((res) => {
                      if (!res.success) {
                        UIService.uiMessageError(res);
                      }
                      this.loading = false;
                    });
                  } else {
                    this.loading = false;
                    UIService.uiMessageError(res);
                  }
                });
              } else {
                this.$message(data.message);
              }
            }
          );
        } else {
          this.$message(this.$t("mainPage.gcpzyw"));
        }
        //this.loading = false;
      });
    },
    cancel() {
      if (this.$route.params && this.$route.params.createType) {
        this.$router.go(-1);
      } else {
        this.$set(this, "createType", 1);
        this.$set(this.panelForm, "dialName", "");
        this.$set(this.panelForm, "firmwareId", "");
      }
      this.isExpand = false;
    },
    importProject() {
      this.$refs.upload.$refs["upload-inner"].handleClick();
    },
    handleConfirm() {
      if (this.dialogType == 1) {
        this.openProject(this.dialogForm);
      } else if (this.dialogType == 2) {
        this.importProjectData(
          this.dialogFile,
          false,
          this.dialogForm.firmwareId
        );
      }
    },
    // 双击进入设计器页面
    openProjectVeifyHaveFirmwareId(item) {
      if (!item.firmwareId) {
        // 老项目进入，没有固件ID的提示选择对应的固件
        this.dialogVisible = true;
        this.dialogType = 1;
        this.dialogForm = item;
        this.modelListFilter = this.modelList.filter(
          (it) => it.label == item.deviceId
        );
      } else {
        this.openProject(item);
      }
    },
    openProject(item) {
      if (!this.modelList || (this.modelList && this.modelList.length < 1)) {
        this.$message(this.$t("mainPage.whqdsblb"));
        return;
      }
      const projectId = (item && item.id) || this.activeId;
      if (!projectId) {
        this.$message(this.$t("mainPage.gcpzyw"));
        return;
      }
      this.activeId = projectId;
      this.loading = true;
      UIService.openProjectbyId(projectId).then(
        (res) => {
          if (res.success) {
            if (res.result.projectPackage) {
              let project = UIService.projectDataToUiData(
                JSON.parse(res.result.projectPackage)
              );
              UIService.getDialDevice(project.project.watchInfo.deviceId).then(
                (data) => {
                  if (data.success) {
                    if (!data.result) {
                      this.loading = false;
                      this.$message(this.$t("mainPage.whqdbpxx"));
                      return;
                    }
                    console.log(data.result, "单机或者双击进入设计器页面");
                    this.$store.dispatch("clearStore");
                    project.project.watchInfo = data.result;
                    if (
                      project.project.watchInfo &&
                      this.dialogForm.firmwareId
                    ) {
                      let obj = this.modelList.find(
                        (el) => el.value == this.dialogForm.firmwareId
                      );
                      if (obj && JSON.stringify(obj) != "{}") {
                        project.project.watchInfo.deviceName = obj.newLabel;
                        project.project.watchInfo.firmwareName =
                          obj.firmwareName;
                      }
                      project.project.watchInfo.firmwareId =
                        this.dialogForm.firmwareId;
                    }
                    if (
                      !this.dialogForm.firmwareId &&
                      this.modelList.length > 0
                    ) {
                      let obj = this.modelList.find(
                        (el) => el.value == res.result.firmwareId
                      );
                      if (obj && JSON.stringify(obj) != "{}") {
                        project.project.watchInfo.deviceName = obj.newLabel;
                        project.project.watchInfo.firmwareId =
                          res.result.firmwareId;
                        project.project.watchInfo.firmwareName =
                          obj.firmwareName;
                      }
                    }
                    UIService.syncDevicePlatformFlags(
                      data.result,
                      project.project.watchInfo.firmwareName ||
                        (item && item.deviceName)
                    );
                    this.$store.dispatch(
                      "changeOtaFaceId",
                      res.result.otaFaceId || null
                    );
                    this.$store.dispatch(
                      "changeWaitCompleteInfo",
                      res.result.waitCompleteInfo || null
                    );
                    project.project.projectId = projectId;
                    project.project.dialName = res.result.dialName;
                    project.project.versionMsg = res.result.versionMsg;
                    project.project.remark = res.result.remark;
                    project.project.author = res.result.author;
                    if (project.project.bkg && project.project.bkg.bgcolor) {
                      project.project.bkg.bgcolor =
                        project.project.bkg.bgcolor.replace("0xFF", "#");
                    }
                    if (
                      project.bgFiles &&
                      Object.keys(project.bgFiles).length > 0
                    ) {
                      this.$store.dispatch("setBgFiles", project.bgFiles);
                    }
                    this.$store.dispatch("resetStore", project);
                    this.$store.dispatch("setReload");
                    this.$store.dispatch("setHistory", this.$store.state);
                    this.$store.dispatch("changeEdit", {});
                    this.$router.push({
                      name: "design",
                    });
                    sessionStorage.setItem("activeId", projectId);
                    UIService.updateProject(this.$store.state).then((res) => {
                      if (!res.success) {
                        UIService.uiMessageError(res);
                      }
                      this.loading = false;
                    });
                  } else {
                    this.$message(data.message);
                  }
                  this.loading = false;
                }
              );
            } else {
              this.loading = false;
              this.$message(this.$t("mainPage.gcpzyw"));
            }
          } else {
            this.loading = false;
            UIService.uiMessageError(res);
          }
        }
      );
    },
    async copyAndCreate(item, type) {
      let self = this;
      if (this.createType == 1) {
        this.panelForm.firmwareId = "" + item.firmwareId;
        this.panelForm.deviceId = "" + item.deviceId;
        if (type == "newVersion") {
          this.panelForm.versionMsg = item.versionMsg
            ? Number(item.versionMsg) + 1
            : 1;
        }
        this.activeId = "";
        this.$set(this, "createType", 3);
        // 获取当前用户拥有的设备列表
        await this.getDialAllDeviceList(item);
        await this.changeDevice();
        return;
      }
      if (!this.panelForm.dialName) {
        this.$message(this.$t("mainPage.bpmcbnwk"));
        return;
      }
      if (!this.panelForm.deviceId) {
        this.$message(this.$t("mainPage.qxzsbxh"));
        return;
      }
      if (!this.panelForm.versionMsg) {
        this.$message(this.$t("mainPage.qsrbbxx"));
        return;
      }
      if (!this.panelForm.author) {
        this.$message(this.$t("mainPage.qsrzzxx"));
        return;
      }
      // if (!this.panelForm.remark) {
      //   this.$message(this.$t("mainPage.qsrmsxx"));
      //   return;
      // }
      if (!this.watchInfo) {
        this.$message(this.$t("mainPage.sbmypzcs"));
        return;
      }

      this.loading = true;
      this.$store.dispatch("clearStore");
      const firmwareObj = this.modelList.find(
        (el) => el.value == this.panelForm.firmwareId
      );
      UIService.syncDevicePlatformFlags(
        this.watchInfo,
        firmwareObj ? firmwareObj.firmwareName : this.watchInfo.firmwareName
      );
      this.$store.dispatch("createProject", {
        ...UIService.createNew(
          this.panelForm.dialName,
          this.panelForm.versionMsg,
          this.panelForm.remark,
          this.panelForm.author,
          this.watchInfo
        ),
      });
      UIService.openProjectbyId((item && item.id) || this.activeId).then(
        (res) => {
          if (res.success) {
            if (res.result.projectPackage) {
              let uiData = UIService.projectDataToUiData(
                JSON.parse(res.result.projectPackage)
              );

              let newW = self.watchInfo.resolutionRatioWide;
              let oldW = uiData.project.watchInfo.resolutionRatioWide;
              let ratio = newW / oldW;

              let itemArr = uiData.project.items.map((item) => {
                return {
                  ...item,
                  // w: Math.round(item.w * ratio),
                  // h: Math.round(item.h * ratio),
                  x: Math.round(item.x * ratio),
                  y: Math.round(item.y * ratio),
                  config: {
                    ...item.config,
                    // w: Math.round(item.config.w * ratio),
                    // h: Math.round(item.config.h * ratio),
                    x: Math.round(item.config.x * ratio),
                    y: Math.round(item.config.y * ratio),
                  },
                };
              });

              // 更新缩放后的project
              let project = {
                ...uiData.project,
                bkg: {
                  ...uiData.project.bkg,
                  w: newW,
                  h: self.watchInfo.resolutionRatioHigh,
                },
                items: itemArr,
                watchInfo: {
                  ...self.watchInfo,
                },
                dialName: this.panelForm.dialName,
                versionMsg: this.panelForm.versionMsg,
                remark: this.panelForm.remark,
                author:
                  this.panelForm.author || this.$store.state.user.username,
                project: 0,
                resSize: 0.15,
                hasError: false,
                isSave: false,
                lastSave: "",
              };
              // 更新缩放后的layer
              let layer = uiData.layer.map((item) => {
                return {
                  ...item,
                  config: {
                    ...item.config,
                    // w: item.config.w ? Math.round(item.config.w * ratio) : 0,
                    // h: item.config.h ? Math.round(item.config.h * ratio) : 0,
                    x: item.config.x ? Math.round(item.config.x * ratio) : 0,
                    y: item.config.y ? Math.round(item.config.y * ratio) : 0,
                  },
                  custom: item.custom.map((it) => {
                    return {
                      ...it,
                      // w:
                      //   it.config && it.config.w
                      //     ? Math.round(it.config.w * ratio)
                      //     : 0,
                      x:
                        it.config && it.config.x
                          ? Math.round(it.config.x * ratio)
                          : 0,
                      // h:
                      //   it.config && it.config.h
                      //     ? Math.round(it.config.h * ratio)
                      //     : 0,
                      y:
                        it.config && it.config.y
                          ? Math.round(it.config.y * ratio)
                          : 0,
                    };
                  }),
                  default: item.default.map((it) => {
                    return {
                      ...it,
                      // w:
                      //   it.config && it.config.w
                      //     ? Math.round(it.config.w * ratio)
                      //     : 0,
                      x:
                        it.config && it.config.x
                          ? Math.round(it.config.x * ratio)
                          : 0,
                      // h:
                      //   it.config && it.config.h
                      //     ? Math.round(it.config.h * ratio)
                      //     : 0,
                      y:
                        it.config && it.config.y
                          ? Math.round(it.config.y * ratio)
                          : 0,
                    };
                  }),
                };
              });

              // 更新缩放后的layer
              let aodLayer = [];
              if (
                this.$store.state.isAodDial &&
                this.$store.state.aodDialActive == 2
              ) {
                aodLayer = uiData.aodLayer.map((item) => {
                  return {
                    ...item,
                    config: {
                      ...item.config,
                      // w: item.config.w ? Math.round(item.config.w * ratio) : 0,
                      // h: item.config.h ? Math.round(item.config.h * ratio) : 0,
                      x: item.config.x ? Math.round(item.config.x * ratio) : 0,
                      y: item.config.y ? Math.round(item.config.y * ratio) : 0,
                    },
                    custom: item.custom.map((it) => {
                      return {
                        ...it,
                        // w:
                        //   it.config && it.config.w
                        //     ? Math.round(it.config.w * ratio)
                        //     : 0,
                        x:
                          it.config && it.config.x
                            ? Math.round(it.config.x * ratio)
                            : 0,
                        // h:
                        //   it.config && it.config.h
                        //     ? Math.round(it.config.h * ratio)
                        //     : 0,
                        y:
                          it.config && it.config.y
                            ? Math.round(it.config.y * ratio)
                            : 0,
                      };
                    }),
                    default: item.default.map((it) => {
                      return {
                        ...it,
                        // w:
                        //   it.config && it.config.w
                        //     ? Math.round(it.config.w * ratio)
                        //     : 0,
                        x:
                          it.config && it.config.x
                            ? Math.round(it.config.x * ratio)
                            : 0,
                        // h:
                        //   it.config && it.config.h
                        //     ? Math.round(it.config.h * ratio)
                        //     : 0,
                        y:
                          it.config && it.config.y
                            ? Math.round(it.config.y * ratio)
                            : 0,
                      };
                    }),
                  };
                });
              }

              UIService.saveProject(this.$store.state).then((res) => {
                if (res.success) {
                  // // 先给设备型号赋值
                  // let firmwareName = this.modelList.find(
                  //   (el) => el.value == this.panelForm.firmwareId
                  // ).firmwareName;
                  // if (
                  //   (this.panelForm.deviceId == "IDB05" &&
                  //     firmwareName == "875") ||
                  //   (this.panelForm.deviceId == "KR05" &&
                  //     firmwareName == "8040") ||
                  //   (this.panelForm.deviceId == "KR05" && firmwareName == "876")
                  // ) {
                  //   this.$store.dispatch("changeIsSiCheSequence", true);
                  // } else {
                  //   this.$store.dispatch("changeIsSiCheSequence", false);
                  // }
                  project.projectId = res.result;
                  // 更新缩放后的uiData
                  let obj = {
                    ...uiData,
                    layer,
                    aodLayer,
                    project,
                  };

                  sessionStorage.setItem("activeId", res.result);
                  if (obj.bgFiles && Object.keys(obj.bgFiles).length > 0) {
                    this.$store.dispatch("setBgFiles", obj.bgFiles);
                  }
                  this.$store.dispatch("createProject", project);
                  this.$store.dispatch("resetStore", obj);
                  this.$store.dispatch("changeEdit", {});
                  this.$store.dispatch("setReload");
                  this.$store.dispatch("setHistory", this.$store.state);
                  this.$router.push({
                    name: "design",
                  });
                } else {
                  UIService.uiMessageError(res);
                }
                this.loading = false;
                this.createType = 1;
              });
            }
          }
        }
      );
    },
    // 新建版本时需要获取信息,用于回填
    newVersion(item) {
      this.copyAndCreate(item, "newVersion");
    },
    addProject() {
      if (this.createType == 1) {
        this.activeId = "";
        this.createType = 2;
        // 获取所有设备名称
        this.getDialAllModel();
        return;
      }
      if (!this.panelForm.dialName) {
        this.$message(this.$t("mainPage.bpmcbnwk"));
        return;
      }
      if (!this.panelForm.deviceId) {
        this.$message(this.$t("mainPage.qxzsbxh"));
        return;
      }
      if (!this.panelForm.versionMsg) {
        this.$message(this.$t("mainPage.qsrbbxx"));
        return;
      }
      if (!this.panelForm.author) {
        this.$message(this.$t("mainPage.qsrzzxx"));
        return;
      }
      // if (!this.panelForm.remark) {
      //   this.$message(this.$t("mainPage.qsrmsxx"));
      //   return;
      // }
      if (!this.watchInfo) {
        this.$message(this.$t("mainPage.sbmypzcs"));
        return;
      }
      this.loading = true;
      this.$store.dispatch("clearStore");
      const firmwareObj = this.modelList.find(
        (el) => el.value == this.panelForm.firmwareId
      );
      UIService.syncDevicePlatformFlags(
        this.watchInfo,
        firmwareObj ? firmwareObj.firmwareName : this.watchInfo.firmwareName
      );
      this.$store.dispatch("createProject", {
        ...UIService.createNew(
          this.panelForm.dialName,
          this.panelForm.versionMsg,
          this.panelForm.remark,
          this.panelForm.author,
          this.watchInfo
        ),
      });
      //sessionStorage.setItem("activeId", this.panelForm.activeId);
      UIService.saveProject(this.$store.state).then((res) => {
        if (res.success) {
          // // 先给设备型号赋值
          // let obj = this.modelList.find(
          //   (el) => el.value == this.panelForm.firmwareId
          // );
          // let firmwareName = obj.firmwareName;
          // if (
          //   (this.panelForm.deviceId == "IDB05" && firmwareName == "875") ||
          //   (this.panelForm.deviceId == "KR05" && firmwareName == "8040") ||
          //   (this.panelForm.deviceId == "KR05" && firmwareName == "876")
          // ) {
          //   this.$store.dispatch("changeIsSiCheSequence", true);
          // } else {
          //   this.$store.dispatch("changeIsSiCheSequence", false);
          // }
          //---------------------
          this.$store.dispatch("createProject", {
            projectId: res.result,
          });
          sessionStorage.setItem("activeId", res.result);
          this.$store.dispatch("setReload");
          this.$store.dispatch("setHistory", this.$store.state);
          this.$router.push({
            name: "design",
          });
        } else {
          UIService.uiMessageError(res);
        }
        this.loading = false;
      });
    },
    // 获取当前用户拥有的设备列表
    getDialAllDeviceList(item) {
      let params = {
        resolutionRatioWide: item.resolutionRatioWide,
        resolutionRatioHigh: item.resolutionRatioHigh,
        dialShape: item.dialShape,
      };
      UIService.getDialAllDeviceList(params).then((res) => {
        if (res.success) {
          const data = res.result ? res.result.items : [];
          this.modelList = data.map((el) => {
            return {
              newLabel: el.deviceId + "（" + el.firmwareName + "）",
              label: el.deviceId, //设备型号
              value: el.firmwareId, //固件id
              firmwareName: el.firmwareName,
            };
          });
        } else {
          this.$message(res.message);
        }
      });
    },
    // 选中保存项目
    selectItem(project) {
      this.activeId = project.id || "1";
    },
    // 获取最近保存的项目
    getDialProjects() {
      let params = {
        dialName: this.searchContent,
        pageId: this.pageId,
        pageSize: this.pageSize,
      };
      if (!params.dialName) {
        delete params.dialName;
      }
      UIService.getRecentProjects(params).then((res) => {
        if (res.success) {
          // const data = res.result;
          // this.historyList = data.items.sort((a, b) => {
          //   return b.id - a.id;
          // });
          // if(this.historySearchList.length == 0){
          //   this.historySearchList.concat(this.historyList);
          // };
          const data = res.result;
          let arr = [...this.historySearchList, ...data.items];
          this.historySearchList = arr;
          this.numRows = data.numRows;
        } else {
          this.$message(res.message);
          if (
            res.resStatus == 201010 &&
            (res.httpStatus == 400 || res.httpStatus == 403)
          ) {
            this.$router.push({
              name: "main",
            });
          }
        }
        this.loading = false;
      });
    },
    // 滚动加载
    load() {
      if (this.pageId < this.numRows / this.pageSize) {
        this.pageId += 1;
        this.getDialProjects();
      }
    },
    // 获取所有设备列表
    getDialAllModel() {
      UIService.getDialAllModel().then((res) => {
        if (res.success) {
          const data = res.result;
          if (data) {
            const firmwareList = data.reduce((list, model) => {
              if (model.deviceModel && model.deviceModel.model) {
                list.push(model);
              } else {
                (model.devices || []).forEach((device) => {
                  list.push({
                    ...device,
                    deviceModel: { model: model.name },
                  });
                });
              }
              return list;
            }, []);
            this.modelList = firmwareList.map((el) => {
              return {
                newLabel: el.deviceModel.model + "（" + el.name + "）",
                label: el.deviceModel.model, //设备型号
                value: el.id, //固件id
                firmwareName: el.name,
              };
            });
          }
        } else {
          this.$message(res.message);
        }
      });
    },
  },
  created() {
    if (this.$route.params && this.$route.params.createType) {
      this.createType = this.$route.params.createType;
    }
    // 获取最近编辑的top10项目文件
    this.getDialProjects();
    // 获取所有设备名称
    this.getDialAllModel();
  },
};
</script>

<style scoped lang="scss">
.panel {
  position: relative;
  height: 100%;
  width: 100%;
  color: #ccc;
  .title {
    font-size: 40px;
    font-weight: 500;
    margin-bottom: 30px;
  }
  .panel-box {
    position: absolute;
    width: 400px;
    // height: 500px;
    left: 50%;
    top: 50%;
    -webkit-transform: translateX(-50%) translateY(-50%);
    transform: translateX(-50%) translateY(-50%);
    ::v-deep .el-form-item__label {
      color: #ccc;
    }
    ::v-deep .el-input__inner,
    ::v-deep .el-textarea__inner {
      color: #ccc;
      background: #353535;
      border-color: #4f4f4f;
    }
    ::v-deep .el-input .el-input__count .el-input__count-inner {
      background: transparent;
    }
    ::v-deep .el-textarea .el-input__count {
      background: transparent;
    }
    .block {
      background: transparent;
      border: 1px solid #409eff;
      color: #409eff;
    }
    .history-box {
      // min-height: 200px;
      // max-height: 400px;
      height: 400px;
      position: relative;
      overflow: auto;
      margin-top: 10px;
      .history-box_item {
        font-size: 12px;
        position: relative;
        background-color: #353535;
        overflow: hidden;
        padding: 6px 12px;
        border: 1px dashed #666666;
        border-radius: 4px;
        margin-bottom: 10px;
        cursor: pointer;
        .item_left {
          float: left;
          width: 70px;
          img {
            height: 70px;
            width: 100%;
            object-fit: contain;
          }
        }
        .item_right {
          color: #999;
          padding-left: 12px;
          float: left;
          line-height: 18px;
          width: calc(100% - 70px);
          .name {
            color: #fff;
            white-space: nowrap;
            text-overflow: ellipsis;
            -webkit-text-overflow: ellipsis;
            overflow: hidden;
          }
          .ibFlex {
            display: flex;
            justify-content: space-between;
            .btn {
              cursor: pointer;
              color: #409eff;
            }
          }
        }
      }
      .active {
        border: 1px solid #409eff;
      }
      .empty {
        text-align: center;
        line-height: 400px;
      }

      //   .stock {
      //         position: absolute;
      //         height: 100px;
      //         opacity: 0.5;
      //         bottom: 0;
      //         width: 100%;
      //     }
    }

    .btns {
      position: relative;
      display: flex;
      justify-content: space-around;
      margin-top: 30px;
      ::v-deep .el-button {
        width: 120px;
      }
      ::v-deep .el-button + .el-button {
        margin-left: 14px;
      }
    }
  }
  .flexRow {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .inputBox {
      padding-right: 8px;
      width: 260px;
    }
  }
}
::v-deep .btnBox {
  display: flex;
  justify-content: center;
  margin-bottom: 0px;
}

.moreBox {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-bottom: 10px;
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
::v-deep .el-input-group__prepend {
  background: #353535;
  border: 1px solid #4f4f4f;
}
</style>



// WEBPACK FOOTER //
// src/views/Main.vue