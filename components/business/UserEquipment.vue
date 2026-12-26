<template>
  <div class="userEquipment">
    <el-button type="primary" @click="handleUserDevice" size="small" :disabled="!appId && associatedAPP">选择设备</el-button>
    <div class="contItems">
      <div class="model_cont">
        <div class="title">所选型号：</div>
        <el-input type="textarea" :rows="5" v-model="formData.models" readonly></el-input>
      </div>
      <div class="deviceIds_cont">
        <div class="title">所选设备ID：</div>
        <el-input type="textarea" :rows="5" v-model="formData.deviceIds" readonly></el-input>
      </div>
    </div>
    <el-dialog :visible.sync="dialogVisible" title="" width="65%" top='6vh' center class="resultsDialog" :show-close="false" append-to-body :close-on-click-modal='false'
      :close-on-press-escape='false'>
      <div class="device_cont">
        <div class="l_device">
          <div class="l_top">
            <div class="l_top_title">选择设备</div>
            <el-checkbox v-model="checkAll" @change="handleCheckAllChange">全部</el-checkbox>
            <el-input suffix-icon="el-icon-search" @input="filterTree" placeholder="可通过型号或固件ID检索" v-model="filterText"></el-input>
          </div>
          <div class="treeTable">
            <div class="treeBox" v-for="(item,index) in filteredTree" :key="item.id">
              <div class="checkFirst">
                <el-button type="text" icon="el-icon-caret-right" @click="handleCheckShow(item)" class="caretBtn" :class="item.checkShow?'caretStyle':''"></el-button>
                <el-checkbox v-model="item.checked" @change="handleFirstChecked(item,index)">{{item.name}}</el-checkbox>
              </div>
              <el-collapse-transition>
                <div class="checkSecond" v-show="item.checkShow">
                  <div v-for="el in item.devices" :key="el.id">
                    <el-checkbox v-model="el.checked" @change="handleChildChecked(item,el)">{{el.name}}</el-checkbox>
                  </div>
                </div>
              </el-collapse-transition>
            </div>
          </div>
        </div>
        <div class="r_device">
          <div class="r_top">
            <div class="l_top_title">共选择 (设备ID {{ dialogTable.length }} 项)</div>
            <el-button type="text" @click="handleBathDelete">批量删除</el-button>
          </div>
          <div class="r_table">
            <el-table :data="dialogTable" max-height="520" @selection-change="handleTableSelection" v-loading='loading' ref="dialogTable" class="common-table">
              <el-table-column type="selection" width="55" align="center"></el-table-column>
              <el-table-column label="所属品牌" align="center">
                <template slot-scope="scope">
                  <template v-if="scope.row.orgInfos">
                    <span v-for="(item,index) of scope.row.orgInfos" :key="index" style="color:#409EFF">{{index == 0?'':'、'}} {{ item && item.name}}</span>
                  </template>
                </template>
              </el-table-column>
              <el-table-column label="所属APP" align="center">
                <template slot-scope="scope">
                  <template v-if="scope.row.appInfos">
                    <span v-for="(item,index) of scope.row.appInfos" :key="index" style="color:#409EFF">{{index == 0?'':'、'}} {{ item && item.name}} </span>
                  </template>
                </template>
              </el-table-column>
              <el-table-column label="所属型号" align="center" prop="deviceModelName"></el-table-column>
              <el-table-column label="设备ID" align="center" prop="name"></el-table-column>
              <el-table-column label="操作" align="center">
                <template slot-scope="scope">
                  <el-button type="text" @click="handleDeleteRow(scope.row,scope.$index)" icon="el-icon-remove"></el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSave">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import ApiService from "@/service/ApiService";
export default {
  name: "UserEquipment",
  props: {
    appId: {},
    appIds: [],
    componentsData: {},
    associatedAPP: {
      type: Boolean,
      default: true,
    },
  },
  watch: {
    // filterText(val) {
    //     const orignData = JSON.parse(JSON.stringify(this.orignTreeData));
    //     if (!val) {
    //         this.treeData = this.orignTreeData;
    //         return
    //     }
    //     orignData.map(el => {
    //         if (el.devices) {
    //             el.devices = el.devices.filter(item => item.name.includes(val)) || [];
    //             if (el.devices.length == 0) {
    //                 el.hide = true;
    //             }
    //         }else{
    //             if (el.name.includes(val)) {
    //                 el.hide = false
    //             }
    //         }
    //     })
    //     let array = orignData.filter(el => !el.hide);
    //     this.treeData = array;
    // }, 
    appId:{
      handler(val, oldVal) {
        console.log(val);
        // if (val) { 
          this.getPageData();
        // }
      },
      // immediate: true, // 如果需要在初始化时立即触发，设置immediate为true
      deep: true
    },
    appIds:{
      handler(val, oldVal) {
        console.log(val);
        // if (val) { 
          this.getPageData();
        // }
      },
      // immediate: true, // 如果需要在初始化时立即触发，设置immediate为true
      deep: true
    },
    componentsData: {
      handler(val, oldVal) {
        if(!this.appIds && !this.appId){
          this.getPageData();
        }
        if (!val.models && !val.deviceIds) {
          this.checkAll = false;
          this.dialogTable = [];
          // 2024/08/15 17点33分
          this.formData.models = '';
          this.formData.deviceIds = '';
          this.onCancel()
        }
      },
      deep: true
    },
  },
  data() {
    return {
      formData: {
        models: "",
        deviceIds: "",
      },
      dialogVisible: false,
      loading: false,
      treeData: [],
      filteredTree: [],
      filterText: "",
      idNums: 0,
      dialogTable: [],
      multiSelection: [],
      checBoxkShow: true,
      deviceModels: [],
      deviceIds: [],
      orignTreeData: [],
      checkAll: false,
    };
  },
  async mounted() { 
    // if (this.appId) { 
      await this.getPageData();
    // } 
    await this.filterTree();
  },
  methods: {
    filterTree() {
      this.filteredTree = this.filterNodes(this.treeData, this.filterText);
    },
    filterNodes(nodes, filter) {
      const filtered = [];
      nodes.forEach((node) => {
        if (node.name.includes(filter)) {
          filtered.push({ ...node });
        } else {
          const subFiltered = node.devices
            ? this.filterNodes(node.devices, filter)
            : [];
          if (node.name.toLowerCase().includes(filter) || subFiltered.length) {
            const newNode = { ...node };
            if (subFiltered.length) {
              newNode.devices = subFiltered;
            }
            filtered.push(newNode);
          }
        }
      });
      return filtered;
    },
    handleCheckAllChange(val) {
      this.initCollapse();
      for (let i = 0; i < this.treeData.length; i++) {
        this.treeData[i].checked = val;
        if(this.treeData[i].devices){
          for (let j = 0; j < this.treeData[i].devices.length; j++) {
            this.treeData[i].devices[j].checked = val;
            this.treeData[i].devices[j].deviceModelName =
              this.treeData[i].devices[j].deviceModel.model;
            if (val && this.treeData[i].devices) {
              this.dialogTable.push(this.treeData[i].devices[j]);
            }
          }
        }
      }
      this.filterTree();
      if (!val) {
        this.dialogTable = [];
      }
    },
    async getPageData() {
      let obj;
      if (this.appId) {
        obj = { appId: this.appId };
      }
      if (this.appIds) {
        obj = { appIds: this.appIds.join(',') };
      }
      this.orignTreeData = [];
      this.treeData = [];
      try {
        this.loading = true;
        let res = await ApiService.appIdToDeviceModels(obj);
        let { resStatus, message, result } = res;
        if (resStatus !== 200) throw Error(resStatus, message);
        if (!result || result.length === 0) {
          this.treeData = [];
          throw new Error("请求返回结果为空");
        }
        result.map((el) => {
          el.checked = false;
          el.checkShow = true;
          el.devices &&
            el.devices.map((childEl) => {
              childEl.checked = false;
              childEl.deviceModelName = childEl.deviceModel.name;
            });
        });
        this.orignTreeData = result;
        this.treeData = result;
        // 组件数据渲染
        this.formData.models = this.componentsData ? this.componentsData.models : [];
        this.formData.deviceIds = this.componentsData ? this.componentsData.deviceIds : [];
      } catch (err) {
        console.warn(err);
      } finally {
        this.loading = false;
      }
    },
    handleCheckShow(item) {
      item.checkShow = !item.checkShow;
    },
    handleFirstChecked(item, index) {
      if (item.checked) {
        item &&
          item.devices && item.devices.map((el) => {
            el.checked = true;
          });
        item.checkShow = true;
        let devices = JSON.parse(JSON.stringify(item.devices)) || [];
        devices.map((el) => {
          el.deviceModelName = el.deviceModel.model;
          this.dialogTable.push(el);
        });
        this.deviceModels.push(item);
      } else {
        item &&
          item.devices && item.devices.map((el) => {
            el.checked = false;
          });
        let dialogTable = JSON.parse(JSON.stringify(this.dialogTable));
        if (dialogTable.length > 0) {
          for (let i = 0; i < dialogTable.length; i++) {
            for (let j = 0; j < item.devices.length; j++) {
              if (dialogTable[i] && dialogTable[i].id === item.devices[j].id) {
                dialogTable.splice(i, 1);
              }
            }
          }
        }
        this.dialogTable = dialogTable;
        this.deviceModels.splice(index, 1);
      }
      this.treeData.map((el) => {
        if (el.id === item.id) {
          el.checked = item.checked;
        }
      });
    },
    handleChildChecked(item, row) {
      if (!row.checked) {
        if (!item.devices.some((el) => el.checked)) {
          item.checked = false;
        }
        let index = this.dialogTable.findIndex((item) => item.id === row.id);
        this.dialogTable.splice(index, 1);
      } else {
        item.checked = true;
        row.deviceModelName = row.deviceModel.model;
        this.dialogTable.push(row);
      }
      this.treeData.forEach((data) => {
        if (data.id === item.id) {
          data.checked = item.checked;
          data.devices.forEach((el) => {
            if (el.id === row.id) {
              el.checked = row.checked;
            }
          });
        }
      });
    },
    async handleBathDelete() {
      this.multiSelection.forEach((multiEl) => {
        let index = this.dialogTable.findIndex((el) => multiEl.id == el.id);
        if (index !== -1) {
          this.dialogTable.splice(index, 1);
        }
      });
      for (let i = 0; i < this.treeData.length; i++) {
        if (this.treeData[i].devices) {
          for (let j = 0; j < this.treeData[i].devices.length; j++) {
            const rowId = this.treeData[i].devices[j].id;
            if (this.multiSelection.findIndex((el) => el.id === rowId) !== -1) {
              this.treeData[i].devices[j].checked = false;
              if (this.treeData[i].devices.findIndex((el) => el.checked) < 0) {
                this.treeData[i].checked = false;
              }
            }
          }
        }
      }
      await this.filterTree();
    },
    handleTableSelection(val) {
      this.multiSelection = val;
    },
    async handleDeleteRow(row, index) {
      this.dialogTable.splice(index, 1);
      this.multiSelection.forEach((el, i) => {
        if (el.id === row.id) {
          this.multiSelection.splice(i, 1);
        }
      });
      const rowId = row.id;
      for (let i = 0; i < this.treeData.length; i++) {
        for (let j = 0; j < this.treeData[i].devices && this.treeData[i].devices.length; j++) {
          if (this.treeData[i].devices[j].id == rowId) {
            this.treeData[i].devices[j].checked = false;
            if (this.treeData[i].devices.findIndex((el) => el.checked) < 0) {
              this.treeData[i].checked = false;
            }
          }
        }
      }
      await this.filterTree();
    },
    async handleUserDevice() {

      if (this.componentsData) {
        let deviceIds = this.componentsData.deviceIds && this.componentsData.deviceIds.split(",") || [];
        let models = this.componentsData.models && this.componentsData.models.split(",");
        let dialogTable = [];
        if (models) {
          for (let i = 0; i < this.treeData.length; i++) {
            for (let j = 0; j < models.length; j++) {
              if (this.treeData[i].name == models[j]) {
                this.treeData[i].checked = true;
                let targetDevices = this.treeData[i].devices || [];
                for (let k = 0; k < targetDevices.length; k++) {
                  for (let l = 0; l < deviceIds.length; l++) {
                    if (targetDevices[k].name == deviceIds[l]) {
                      targetDevices[k].checked = true;
                      targetDevices[k].deviceModelName = this.treeData[i].name;
                      dialogTable.push(targetDevices[k]);
                    }
                  }
                }
              }
            }
          }
          this.dialogTable = dialogTable;
          // setTimeout(() => {
          //     this.dialogTable.forEach(row => {
          //         this.$refs.dialogTable.toggleRowSelection(row);
          //     });
          // }, 100)
        }
      }
      await this.filterTree();
      this.dialogVisible = true;
    },
    initForm() {
      for (const key in this.formData) {
        this.formData[key] = "";
      } 
    },
    initCollapse(){
      for (let i = 0; i < this.treeData.length; i++) {
        this.treeData[i].checked = false;
        for (let j = 0; j < this.treeData[i].devices && this.treeData[i].devices.length; j++) {
          this.treeData[i].devices[j].checked = false; 
          this.dialogTable = []
        }
      }
      this.filterTree();
    },
    onCancel() {
      for (let i = 0; i < this.treeData.length; i++) {
        this.treeData[i].checked = false;
        for (let j = 0; j < this.treeData[i].devices && this.treeData[i].devices.length; j++) {
          this.treeData[i].devices[j].checked = false;
        }
      }
      this.dialogTable = [];
      this.multiSelection = [];
      this.filterText = "";
      this.dialogVisible = false;
    },
    async onSave() {
      this.dialogVisible = false;
      this.filterText = "";
      let models = [];
      let modelsId = [];
      let firmwareIds = [];
      await this.filterTree();
      // return
      // 设备型号 name
      models = this.filteredTree
        .filter((el) => el.checked)
        .map((el) => {
          return el.name;
        });
      this.formData.models = Array.from(new Set(models)).join(",");

      // 设备型号 id
      modelsId = this.filteredTree
        .filter((el) => el.checked)
        .map((el) => {
          return el.id;
        });

      this.formData.modelsId = modelsId.join(",");

      // 固件ID name
      this.formData.deviceIds = this.dialogTable
        .map((el) => {
          return el.name;
        })
        .join(",");

      // 固件ID id
      firmwareIds = this.dialogTable.map((el) => {
        return el.id;
      });
      this.formData.firmwareIds = firmwareIds.join(",");
      if(!this.formData.firmwareIds){
        this.formData.modelsId = "";
        this.formData.models = "";
      }

      this.$emit("close-user-equipment", this.formData);
    },
  },
};
</script>
<style lang="scss" scoped>
.userEquipment{
  // background-color: #54575b !important;
   background: #54575b !important;
   padding-bottom: 10px;
}
.contItems {
  display: flex;
  width: 100%;
  color:#bbb;

  .model_cont {
    width: 40%;
    margin: 0 5px;
  }

  .deviceIds_cont {
    flex: 1;
    margin: 0 5px;
  }
}

.device_cont {
  display: flex;

  .l_device {
    height: 710px;
    overflow-y: scroll;
    width: 35%;
    padding-right: 16px;
    padding-right: 10px;
    border-right: 1px solid #ccc;
    box-sizing: border-box;

    .l_top_title {
      font-size: 15px;
      font-weight: bold;
    }

    .l_top {
      display: flex;
      justify-content: space-between;
      align-items: center;

      ::v-deep .el-input {
        width: 245px;
      }
    }

    .treeTable {
      .treeBox {
        .checkFirst {
          ::v-deep .el-button--text {
            padding: 5px;
          }

          .caretBtn {
            transition: all 0.3s;
          }

          .caretStyle {
            transform: rotate(90deg);
          }
        }

        .checkSecond {
          padding-left: 38px;
          overflow: hidden;
        }

        .closeBox {
          height: 0;
        }
      }
    }
  }

  .r_device {
    flex: 1;

    .r_top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-left: 10px;

      .l_top_title {
        width: 200px;
        font-size: 15px;
      }
    }

    .r_table {
      ::v-deep .common-table {
        .el-table__body-wrapper {
          overflow-y: auto;
          overflow-x: hidden;
        }
      }
    }
  }
}
.el-table {
  ::v-deep tr,::v-deep th,::v-deep td,::v-deep .cell,::v-deep .el-table__empty-block{
    background-color: #54575b !important;
    .cell{
      color:#EEE;
    }
  }
}
</style>


// WEBPACK FOOTER //
// src/components/business/UserEquipment.vue