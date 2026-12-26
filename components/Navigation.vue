<template>
  <!-- <div class="navigation" style="z-index: 100000000"> -->
  <div class="navigation">
    <div class="leftFlex">
      <img class="logo" @click="toHomePage" src="@/assets/icon/icon_logo.svg" alt="" :class="{ 'noNavigation': !$route.meta.navigation }" />
      <el-dropdown trigger="click" @command="handleClick" key="handleClick" placement="bottom-start" v-if="$route.meta.navigation">
        <!-- <img class="menu" src="@/assets/icon/icon_menu.svg" alt="" /> -->
        <div class="fontStyle">
          <span>{{$t('navigation.wenjian')}}</span>
          <i class="el-icon-arrow-down el-icon--right"></i>
        </div>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="N">{{$t('navigation.xinjian')}}</el-dropdown-item>
          <el-dropdown-item command="O">{{$t('navigation.dakai')}}</el-dropdown-item>
          <el-dropdown-item command="S">{{$t('navigation.baocun')}}</el-dropdown-item>
          <el-dropdown-item command="A">{{$t('navigation.lingcunwei')}}</el-dropdown-item>
          <el-dropdown-item command="E">{{$t('navigation.daochuCommand')}}</el-dropdown-item>
          <el-dropdown-item command="R">{{$t('navigation.jiebang')}}</el-dropdown-item>
          <el-dropdown-item divided command="C">{{$t('navigation.guanbi')}}</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>

    <el-dropdown trigger="click" class="headBox" key="personalHandle" @command="personalHandle" v-if="$route.meta.main">
      <div class="head">
        <img :src="user.headUrl || headIcon" alt="" />
        <span>{{user.username}}</span>
      </div>
      <el-dropdown-menu slot="dropdown">
        <el-dropdown-item command="personalCenter">{{$t('navigation.gerenzhongxin')}}</el-dropdown-item>
        <el-dropdown-item divided command="logout">{{$t('navigation.tuichudenglu')}}</el-dropdown-item>
      </el-dropdown-menu>
    </el-dropdown>

    <div class="save" v-if="saveing">
      {{$t('navigation.zidongbaocunzhong')}}<i class="el-icon-loading"></i>
    </div>

    <div style="float: right; margin: 12px" v-if="$route.meta.navigation">
      <!-- <el-button @click.stop="tiaoshi" v-if="show" class="gary">{{$t('navigation.tiaoshi')}}</el-button> -->
      <el-button size="medium" @click.stop="check" class="gary">{{$t('navigation.jiaoyan')}}
      </el-button>
      <el-button v-if="$store.state.project.watchInfo.projectType != 3 || ($store.state.project.watchInfo.projectType == 3 && compileStatus == 'SUCCESS')"
        style="width:95px" size="medium" @click.stop="handleClick('E')" class="gary">{{$t('navigation.daochu')}}
        <img class="menu" style="height: 13px; float: right; margin-left: 5px" src="@/assets/icon/icon_export.svg" alt="" />
      </el-button>
      <!-- <el-button size="medium" @click.stop="sendPackage" style="width: 180px" class="gary" v-if="$store.state.project.watchInfo.projectType != 3 || ($store.state.project.watchInfo.projectType == 3 && compileStatus == 'SUCCESS')">{{ bindText }}
        <img class="menu" style="height: 13px; float: right; margin-left: 5px" :src="bindIcon" alt="" />
      </el-button> -->
      <el-button v-if="$store.state.project.watchInfo.projectType == 3" size="medium" @click.stop="autoCompile" :loading="autoCompileLoading" style="min-width: 140px"
        class="gary">{{$t('navigation.zidongbianyi')}}
        <img class="menu" style="height: 13px; float: right; margin-left: 5px" :src="compileIcon" alt="" />
      </el-button>
      <el-button size="medium" @click.stop="previewBtn" type="primary" style="width: 120px; border: 2px solid #409eff">{{$t('navigation.yulan')}}</el-button>
    </div>

    <el-dialog v-if="showPreview" :visible.sync="showPreview" width="630px">
      <Preview @change="colse" v-if="showPreview" />
    </el-dialog>

    <el-drawer :title="$t('navigation.tiaoshi')" :visible.sync="drawer" direction="rtl" size="50%" style="z-index: 100000000">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane :label="$t('navigation.gongchengxieyi')" name="first">
          <json-viewer :value="gcxy" :expand-depth="4" sort></json-viewer>
        </el-tab-pane>
        <el-tab-pane :label="$t('navigation.biaopanxieyi')" name="second">
          <json-viewer :value="bpxy" :expand-depth="4" sort></json-viewer>
        </el-tab-pane>
      </el-tabs>
    </el-drawer>
    <!-- 绑定IDO DEMO -->
    <el-dialog :title="$t('navigation.yijianxiafa')" :visible.sync="dialogVisibleNew" :close-on-click-modal="false" class="bindIdoDemoDial">
      <p class="ip">{{$t('navigation.Ipdizhi')}}</p>
      <el-input class="idodemoVal" v-model="ipVal" :placeholder="$t('navigation.qsridoipdz')"></el-input>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleNew = false" class="cancelBtn">{{$t('navigation.quxiao')}}</el-button>
        <el-button type="primary" @click="bindIDODemo" class="confirmBtn">{{$t('navigation.bangding')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
import Preview from "@/components/layout/Preview";
import JsonViewer from "vue-json-viewer";

import icon_bind from "@/assets/icon/icon_bind.svg";
import icon_auto_compile from "@/assets/icon/icon_auto_compile.svg";
import icon_bingSuccess from "@/assets/icon/icon_bingSuccess.svg";
import icon_break from "@/assets/icon/icon_break.svg";
import icon_connecting from "@/assets/icon/icon_connecting.svg";
import icon_head from "@/assets/icon_head.svg";
export default {
  name: "navigation",
  components: {
    Preview,
    JsonViewer,
  },
  data() {
    return {
      saveing: false,
      drawer: false,
      showPreview: false,
      activeName: "first",
      gcxy: "",
      bpxy: "",
      show: false,
      timer: null,
      bindText: this.$t("navigation.yijianxiafa"),
      bindIcon: icon_bind,
      compileIcon: icon_auto_compile,
      ipVal: "127.0.0.1:8080",
      connectState: 0, // 0 未连接  1 连接中 2 已连接  3已断开
      headIcon: icon_head,
      language: "中文",
      dialogVisibleNew: false,

    };
  },
  computed: {
    autoCompileLoading() {
      return this.$store.state.autoCompileLoading;
    },
    socket() {
      return this.$store.state.socket;
    },
    bindTextNew() {
      return (
        this.$store.state.bindTextNew || this.$t("navigation.yijianxiafaNew")
      );
    },
    bindLoading() {
      return this.$store.state.bindLoading;
    },
    user() {
      return this.$store.state.user;
    },
    compileStatus() {
      return this.$store.state.compileStatus;
    },
  },
  watch: {
    "$store.state.user.language"(nVal) {
      let language = "";
      if (nVal) {
        language = nVal;
      } else {
        language = localStorage.getItem("language");
      }
      if (language == "en") {
        this.language = "English";
      } else {
        this.language = "中文";
      }
      this.bindText = this.$t("navigation.yijianxiafa");
    },
    $route(to) {
      clearInterval(this.timer);
      this.timer = null;
      if (to.name == "design") {
        this.timer = setInterval(() => {
          this.saveing = true;
          UIService.updateProject(this.$store.state).then((res) => {
            if (res.success) {
              setTimeout(() => {
                this.saveing = false;
              }, 1000);
            } else {
              this.saveing = false;
              clearInterval(this.timer);
              this.timer = null;
              UIService.uiMessageError(res);
            }
          });
        }, 180000);
      }
    },
  },
  methods: {
    /** 打开提测弹窗（逻辑在 SubmitTestDialog，此处仅 dispatch Vuex） */
    changeDialogVisible() {
      this.$store.dispatch("changeSubmitTestData", {
        dialogVisible: true,
        type: 1,
      });
      this.$store.dispatch("changeSubmitTestType", 1);
    },
    toHomePage() {
      if (this.$route.path != "/main") {
        this.$router.push({
          path: "/main",
        });
      }
    },
    sendPackage() {
      // 上传生成的zip包
      UIService.export(this.$store.state, 1); //第二个参数 不传或者0表示导出  1表示一键下发  2表示提测  3表示自动编译
    },
    // 思澈自动编译
    autoCompile() {
      this.$store.dispatch("setAutoCompileLoading", true);
      // 自动编译
      UIService.export(this.$store.state, 3); //第二个参数 不传或者0表示导出  1表示一键下发  2表示提测  3表示自动编译
      UIService.updateProject(this.$store.state).then((res) => {
        if (res.success) {
          console.log("保存成功！");
        } else {
          UIService.uiMessageError(res);
        }
      });
    },
    //一键下发新--------------start
    bindIDODemoHandle() {
      if (this.bindLoading) {
        return;
      }
      if (this.socket) {
        this.bindIDODemo();
      } else {
        this.dialogVisibleNew = true;
      }
    },
    bindIDODemo() {
      this.dialogVisibleNew = false;
      this.$store.dispatch("changeWebsocketIp", this.ipVal);
      this.$store.dispatch("changeBindLoading", true);
      // 走websocket连接发送数据
      UIService.export(this.$store.state, 4);

      // // connectState 1 断开   2,连接中  3已连接
      // this.bindLoading = true;
      // this.hintHandle(0);
      // let socket = new WebSocket(`ws://${this.ipVal}/ws`);
      // this.bindIcon = icon_connecting;
      // socket.onopen = this.webSocketOnOpen;
      // socket.onmessage = this.webSocketOnMessage;
      // socket.onclose = this.webSocketOnClose;
      // socket.onerror = this.webSocketOnError;
      // this.$store.dispatch("changeSocket", socket);
    },
    // webSocketOnOpen(e) {
    //   this.socket.send(this.$t("navigation.lianjiechenggong"));
    //   this.$message({
    //     message: this.$t("navigation.bangdingchenggong"),
    //     type: "success",
    //   });
    //   this.dialogVisibleNew = false;
    //   this.bindLoading = false;
    //   // 连接完成之后通知启动传输文件
    //   let data = UIService.uiDataToProjectData(this.$store.state, false);
    //   console.log(data, this.$store.state, this.project, "这是要拿到的数据");
    //   let params = JSON.stringify({
    //     type: 1,
    //     data: {
    //       file_type: 1,
    //       file_total_size: data.resSize * 1024,
    //       file_name: data.dialName,
    //       file_format: "zip",
    //       angle_round: data.watchInfo.borderRadian,
    //       image: data.images[data.previewImg.srcKey],
    //     },
    //   });
    //   console.log(params, "通知启动传输文件");
    //   this.socket.send(params);
    // },
    // webSocketOnMessage(event) {
    //   let data = "";
    //   let self = this;
    //   console.log(event, "这是ws推送的数据");
    //   if (event.data.includes("{")) {
    //     data = JSON.parse(event.data);
    //     if (data.type == 4) {
    //       // 响应文件初始化，0表示可以传输了
    //       if (data.data.state == 0) {
    //         setTimeout(function () {
    //           UIService.export(self.$store.state, 4);
    //         }, 1000);
    //       } else if (data.data.state == 1) {
    //         this.$message(this.$t("navigation.fwdwjcjsb"));
    //       } else {
    //         this.$message(this.$t("navigation.sbwlj"));
    //       }
    //     } else if (data.type == 6) {
    //       if (data.data.state == 0) {
    //         this.$message(this.$t("navigation.sjcswc"));
    //       } else if (data.data.state == 1) {
    //         this.$message(this.$t("navigation.wjcscs"));
    //       } else if (data.data.state == 2) {
    //         this.$message(this.$t("navigation.jysb"));
    //       } else if (data.data.state == 3) {
    //         this.$message(this.$t("navigation.qxcs"));
    //       }
    //     } else if (data.type == 7) {
    //       this.bindTextNew =
    //         this.$t("navigation.kaishianzhuang") +
    //         "（" +
    //         data.data.progress +
    //         "%）";
    //     } else if (data.type == 8) {
    //       if (data.data.state == 0) {
    //         this.$message(this.$t("navigation.lywjcscg"));
    //       } else if (data.data.state == 1) {
    //         this.$message(this.$t("navigation.lywjcssb"));
    //       } else if (data.data.state == 2) {
    //         this.$message(this.$t("navigation.lywjcscs"));
    //       } else if (data.data.state == 3) {
    //         this.$message(this.$t("navigation.sbdx"));
    //       }
    //     }

    //     if (data.data.state != 0) {
    //       this.bindTextNew = this.$t("navigation.yijianxiafaNew");
    //     }

    //     // data = JSON.parse(event.data);
    //     // this.hintHandle(data.connectState);
    //     // if (data.plateInfo) {
    //     //   if (data.plateInfo.state == 1) {
    //     //     this.bindTextNew =
    //     //       this.$t("navigation.kaishianzhuang") +
    //     //       "（" +
    //     //       data.plateInfo.progress +
    //     //       "%）";
    //     //   } else if (data.plateInfo.state == 2) {
    //     //     this.bindTextNew = this.$t("navigation.tiaoshi");
    //     //     this.$message(this.$t("navigation.anzhuangchenggong"));
    //     //   } else if (data.plateInfo.state == 3) {
    //     //     this.bindTextNew = this.$t("navigation.tiaoshi");
    //     //     this.$message(this.$t("navigation.anzhuangshibai"));
    //     //   }
    //     // }
    //   } else {
    //     this.$message(event.data);
    //   }
    // },
    // webSocketOnClose(event) {
    //   if (event.wasClean) {
    //     this.hintHandle(0, this.$t("navigation.lianjieyiguanbi"));
    //   } else {
    //     // 例如服务器进程被杀死或网络中断
    //     // 在这种情况下，event.code 通常为 1006
    //     if (this.connectState != 0) {
    //       this.hintHandle(0, this.$t("navigation.lianjieyizhongduan"));
    //     }
    //   }
    //   this.bindLoading = false;
    // },
    // webSocketOnError(error) {
    //   console.log(error);
    //   this.$message({
    //     message: this.$t("navigation.qqryqdfwqdkzc"),
    //     type: "warning",
    //   });
    //   this.hintHandle(0);
    //   this.bindLoading = false;
    // },
    // hintHandle(type, message) {
    //   switch (type) {
    //     case 0:
    //       this.connectState = 0;
    //       if (this.socket) {
    //         this.socket.close();
    //         this.$store.dispatch("changeSocket", null);
    //       }
    //       this.bindText = this.$t("navigation.yijianxiafa");
    //       this.bindIcon = icon_bind;
    //       if (message) {
    //         this.$message(message);
    //       }
    //       break;
    //     case 1:
    //       this.connectState = 1;
    //       this.bindText = this.$t("navigation.tiaoshi");
    //       this.bindIcon = icon_break;
    //       if (message) {
    //         this.$message(message);
    //       }
    //       break;
    //     case 2:
    //       this.connectState = 2;
    //       this.bindText = this.$t("navigation.tiaoshi");
    //       this.bindIcon = icon_connecting;
    //       if (message) {
    //         this.$message(message);
    //       }
    //       break;
    //     case 3:
    //       this.connectState = 3;
    //       this.bindText = this.$t("navigation.tiaoshi");
    //       this.bindIcon = icon_bingSuccess;
    //       if (message) {
    //         this.$message(message);
    //       }
    //       break;
    //     default:
    //       break;
    //   }
    // },
    // tiaoshi() {
    //   let data = UIService.uiDataToProjectData(this.$store.state, false);
    //   this.drawer = true;
    //   this.gcxy = data;
    //   if (
    //     data.bkg &&
    //     data.bkg.bgcolor &&
    //     (!data.bkg.imgs || data.bkg.imgs.length === 0)
    //   ) {
    //     data.bkg.imgs = [data.bgFiles];
    //   } else {
    //     if (data.bkg && data.bkg.bgcolor) {
    //       delete data.bkg.bgcolor;
    //     }
    //   }
    //   this.bpxy = WatchService.processDialConfig(data, false);
    // },

    //一键下发新--------------end
    check() {
      if (UIService.uiDataToProjectData(this.$store.state, true)) {
        this.$message(this.$t("navigation.jiaoyantongguo"));
      }
    },
    previewBtn() {
      this.showPreview = true;
      this.$store.dispatch("setPreview", true);
    },
    colse() {
      this.showPreview = false;
      this.$store.dispatch("setPreview", false);
    },
    personalHandle(type) {
      if (type == "personalCenter") {
        this.$router.push({
          path: "/personaCenter",
        });
      }
      if (type == "logout") {
        this.$store.dispatch("changeVeryFitToken", "");
        localStorage.clear();
        this.$router.push({
          path: "/login",
        });
      }
    },
    handleClick(type) {
      switch (type) {
        case "N":
          this.$router.push({
            name: "main",
            params: {
              createType: 2,
            },
          });
          break;
        case "O":
          this.$router.push({
            name: "main",
            params: {
              createType: 1,
            },
          });
          break;
        case "S":
          const loading = this.$loading({
            lock: true,
            text: this.$t("navigation.zzbcwj"),
            spinner: "el-icon-loading",
            background: "rgba(0, 0, 0, 0.7)",
          });
          UIService.updateProject(this.$store.state).then((res) => {
            if (res.success) {
              this.$message(this.$t("navigation.baocunchengong"));
            } else {
              UIService.uiMessageError(res);
            }
            loading.close();
          });
          break;
        case "A":
          UIService.saveAs(this.$store.state);
          break;
        case "E":
          UIService.export(this.$store.state);
          break;
        case "R":
          if (this.socket) {
            this.socket.close();
            this.$store.dispatch("changeSocket", null);
          }
          break;
        case "C":
          window.location.href = "about:blank";
          window.close();
          break;
      }
    },
    handleClickOne(type) {
      if (type == "rumenjiaocheng") {
      }
      if (type == "fankuizhichi") {
        this.$store.dispatch("setFankuiDialogVisible", true);
      }
    },
    handleClickTwo(type) {
      let self = this;
      let params = {
        id: JSON.parse(localStorage.getItem("user")).id,
        language: type,
      };
      UIService.updateLanguage(params).then((outRes) => {
        if (outRes.success) {
          UIService.getUserInfo().then((res) => {
            if (res.success) {
              self.$store.dispatch("setUserInfo", res.result);
              localStorage.setItem("user", JSON.stringify(res.result));
            }
            // 切换语言成功刷新页面
            this.$message(this.$t("panelFolder.sxymzqsd"));
            this.$router.go(0);
          });
        }
      });
    },
  },
  mounted() {
    let language = localStorage.getItem("language");
    if (language && language == "en") {
      this.language = "English";
    } else {
      this.language = "中文";
    }
  },
  destroyed() {
    if (this.socket) {
      this.socket.close();
      this.$store.dispatch("changeSocket", null);
    }
  },
};
</script>

<style lang="scss" scoped>
.navigation {
  background: rgb(40, 40, 40);
  height: 60px;
  position: relative;
  // padding: 0 10px;
  .menu {
    cursor: pointer;
  }
  .logo {
    margin: 0 10px 0 10px;
    padding: 13px 0;
    cursor: pointer;
  }
  .noNavigation {
    padding: 13px 10px;
  }
  .save {
    color: #fff;
    position: absolute;
    bottom: 20px;
    font-size: 12px;
    left: 50%;
    transform: translate(-50%);
  }
  .gary {
    background: transparent;
    color: #fff;
    border: 2px solid #5d5d5d;
    padding: 10px 14px;
  }
  .el-button {
    min-width: 80px;
    border-radius: 8px;
  }
  .headBox {
    float: right;
    cursor: pointer;
    .head {
      height: 60px;
      margin-right: 30px;
      display: flex;
      align-items: center;
      justify-content: flex-end;
    }
    img {
      width: 32px;
      height: 32px;
      border: 3px solid #646464;
      margin-right: 10px;
      border-radius: 50%;
    }
    span {
      font-size: 16px;
      font-family: MiSans-Medium, MiSans;
      font-weight: 500;
      color: #cccccc;
      line-height: 22px;
    }
  }
}
// ::v-deep .el-dialog__header {
//   // display: none;
// }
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
    .ip {
      height: 13px;
      font-size: 10px;
      font-family: MiSans-Medium, MiSans;
      font-weight: 500;
      color: #cccccc;
      line-height: 13px;
      margin-bottom: 11px;
    }
    .idodemoVal {
      width: 388px;
      height: 32px;
      background: #353535;
      border-radius: 2px;
      border: 1px solid #4f4f4f;
      font-size: 12px;
      font-family: MiSans-Medium, MiSans;
      font-weight: 500;
      color: #666666;
      line-height: 14px;
    }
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
.leftFlex {
  float: left;
  display: flex;
  align-items: center;
}
.fontStyle {
  height: 64px;
  line-height: 64px;
  width: 80px;
  text-align: center;
  font-size: 14px;
  color: #fff;
  cursor: pointer;
  .el-icon--right {
    margin-left: 0px;
  }
}
</style>



// WEBPACK FOOTER //
// src/components/Navigation.vue