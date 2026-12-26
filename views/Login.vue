<template>
  <div class="login" v-loading="loading">
    <div class="login-box">
      <div class="title">{{$t('loginPage.zhanghao')}}</div>
      <div v-if="errorStatus" class="msg">{{$t('loginPage.zhhmmsrcwqcxsr')}}</div>
      <el-form :model="userForm">
        <el-form-item :label="$t('loginPage.zhanghao')" prop="username">
          <img class="icons" src="@/assets/icon_user.svg" alt="" />
          <el-input :class="{ error: errorStatus }" v-model="userForm.username" :placeholder="$t('loginPage.qsrndzh')" :disabled="loading" />
          <i v-if="errorStatus" class="el-icon-warning"></i>
        </el-form-item>
        <el-form-item :label="$t('loginPage.mima')" prop="password">
          <img class="icons" src="@/assets/icon/icon_locking.svg" alt="" />
          <el-input :class="{ error: errorStatus }" v-model="userForm.password" type="password" show-password :placeholder="$t('loginPage.qsrndmm')"
            :disabled="loading" />
          <i v-if="errorStatus" class="el-icon-warning"></i>
        </el-form-item>
      </el-form>
      <div class="btns">
        <div class="reset-password" @click="reset">{{$t('loginPage.wjmm')}}</div>
        <div class="register" @click="register">{{$t('loginPage.yhzc')}}</div>
      </div>
      <el-button type="primary" @click="login" style="width: 168px; margin-top: 80px">{{$t('loginPage.denglu')}}</el-button>
    </div>
  </div>
</template>

<script>
import i18n from "@/lang/index.js";
import UIService from "@/service/UIService";
export default {
  name: "login",
  data() {
    return {
      userForm: {
        username: "",
        password: "",
      },
      errorStatus: false,
      loading: false,
    };
  },
  created() {
    localStorage.removeItem("project");
    // 如果之前有设置，则取设置好的，如果没有则取系统默认语言
    if (localStorage.getItem("language")) {
      i18n.locale = localStorage.getItem("language");
    } else {
      // 打开登录页获取系统默认语言
      if (navigator.language == "zh-CN") {
        i18n.locale = "cn";
      } else {
        i18n.locale = "en";
      }
    }
  },
  methods: {
    reset() {
      this.$router.push({
        path: "/resetPassword",
      });
    },
    register() {
      this.$router.push({
        path: "/register",
      });
    },
    login() {
      let self = this;
      // if (this.userForm.password != "admin") {
      //   this.errorStatus = true;
      // } else {
      this.loading = true;
      UIService.auth(this.userForm.username, this.userForm.password).then(
        (outRes) => {
          if (outRes.success) {
            // 获取用户信息
            UIService.getUserInfo().then((res) => {
              if (res.success) {
                if (res.result) {
                  self.loading = false;
                  self.$store.dispatch("setUserInfo", res.result);
                  localStorage.setItem("user", JSON.stringify(res.result));
                  self.$store.dispatch("setReload", true);
                  self.$router.push({
                    name: "main",
                  });
                } else {
                  self.loading = false;
                  self.$message(self.$message(this.$t("loginPage.whqdyhxx")));
                }
              }
            });
          } else {
            self.loading = false;
            self.$message(outRes.message);
          }
        },
        (err) => {
          self.loading = false;
          self.$message(err.message);
        }
      );
      // }
    },
  },
};
</script>

<style scoped lang="scss">
.login {
  font-size: 12px;
  position: relative;
  height: 100%;
  width: 100%;
  color: #ccc;
  .title {
    font-size: 40px;
    font-weight: 500;
    margin-bottom: 40px;
  }
  .login-box {
    position: absolute;
    width: 380px;
    height: 500px;
    left: 50%;
    top: 50%;
    -webkit-transform: translateX(-50%) translateY(-50%);
    transform: translateX(-50%) translateY(-50%);
    .el-icon-warning {
      position: absolute;
      right: -25px;
      bottom: 10px;
      font-size: 20px;
      color: #e34d59;
    }
    .msg {
      position: absolute;
      top: 70px;
      color: #e34d59;
    }
    ::v-deep .el-form-item__label {
      color: #ccc;
    }
    ::v-deep .el-input__inner {
      padding: 0 40px;
      background: #353535;
      border-color: #4f4f4f;
    }
    .error {
      ::v-deep .el-input__inner {
        padding: 0 40px;
        background: #353535;
        border-color: #e34d59;
      }
    }
    .icon-group {
      position: absolute;
      right: 10px;
      bottom: 22px;
      height: 16px;
      cursor: pointer;
    }
    .icons {
      position: absolute;
      left: 10px;
      bottom: 10px;
      z-index: 1;
      width: 20px;
    }
    .btns {
      overflow: hidden;
      .reset-password {
        cursor: pointer;
        float: left;
        &:hover {
          text-decoration: underline;
        }
      }
      .register {
        cursor: pointer;
        float: right;
        &:hover {
          text-decoration: underline;
        }
      }
    }
  }
}
</style>


// WEBPACK FOOTER //
// src/views/Login.vue