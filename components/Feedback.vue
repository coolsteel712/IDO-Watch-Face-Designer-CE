<template>
  <div class="fankuiDialog">
    <el-dialog :title="$t('navigation.fankuizhichi')" :visible.sync="fankuiDialogVisible" width="30%" :before-close="handleClose">
      <div class="flexRow">
        <el-checkbox v-model="status">{{$t('navigation.xwgwfk')}}</el-checkbox>
        <el-input class="input" :placeholder="$t('navigation.ndyxh')" v-model="email" clearable>
        </el-input>
      </div>
      <div class="oneRow">
        <p><span class="redFont">*</span><span>{{$t('navigation.fknr')}}</span></p>
        <el-input :placeholder="$t('navigation.qingshuru')" :rows="10" v-model="content" type="textarea" clearable>
        </el-input>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="onCancel">{{$t('navigation.quxiao')}}</el-button>
        <el-button type="primary" :loading="feedbackLoading" @click="onConfirm">{{$t('navigation.tijiao')}}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
export default {
  data() {
    return {
      status: false,
      email: "",
      content: "",
      feedbackLoading: false,
    };
  },
  computed: {
    fankuiDialogVisible() {
      return this.$store.state.fankuiDialogVisible;
    },
  },
  watch: {
    showDialog() {
      this.fankuiDialogVisible = true;
    },
  },
  created() {},
  mounted() {},
  methods: {
    handleClose(done) {
      this.$store.dispatch("setFankuiDialogVisible", false);
    },
    onCancel() {
      this.$store.dispatch("setFankuiDialogVisible", false);
    },
    onConfirm() {
      if (this.status && !this.email) {
        this.$message(this.$t("navigation.qtxndyxh"));
        return false;
      }
      let params = {
        status: this.status ? 2 : 1,
        email: this.email,
        content: this.content,
      };
      this.feedbackLoading = true;
      UIService.userAddFeedback(params).then((res) => {
        if (res.success) {
          this.$message(this.$t("navigation.fkcg"));
        } else {
          UIService.uiMessageError(res);
        }
        this.feedbackLoading = false;
        this.$store.dispatch("setFankuiDialogVisible", false);
      });
    },
  },
};
</script>
<style lang='scss' scoped>
.fankuiDialog {
  ::v-deep .el-dialog {
    background: #353535 !important;
  }
}
.flexRow {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}
.oneRow {
  p {
    display: flex;
    align-items: center;
    line-height: 35px;
  }
}
.input {
  margin-left: 40px;
}
.redFont {
  color: red;
}
</style>


// WEBPACK FOOTER //
// src/components/Feedback.vue