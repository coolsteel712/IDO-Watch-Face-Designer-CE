<template>
  <div class="img-upload" :style="`width:${width}`">
    <div class="main">
      <el-upload :accept="accept.join(',')" class="avatar-uploader" :action="actionUrl" :multiple="false" :show-file-list="false" :drag="drag" :http-request="myUpload"
        :before-upload="beforeUpload" @mouseenter.native="showDeleteIcon" @mouseout.native="hideDeleteIcon" :auto-upload="true">
        <!-- :on-remove="handleRemove" -->
        <img ref="img" v-if="imageUrl || src" :src="imageUrl ? imageUrl : src ? src : ''" class="avatar" />
        <i v-else class="el-icon-plus avatar-uploader-icon"></i>
      </el-upload>
      <div class="delete" ref="deleteIcon" @click="deleteUrl" @mouseenter="showDeleteIcon" @mouseout="hideDeleteIcon" v-show="showDelete">
        <i class="el-icon-delete" style="color:#fff;font-size:24px;"></i>
      </div>
    </div>
    <div v-if="describe" class="describe" v-html="describe"></div>
  </div>
</template>

<script>
import ApiService from "@/service/ApiService";

export default {
  name: "ImgUpload",
  props: {
    params: {
      type: Object,
    },
    width: {
      type: String,
      default: "320px",
    },
    deleteKey: {
      type: String,
    },
    describe: {
      type: String,
      default: "",
    },
    src: {
      type: String,
    },
    // 上传的地址
    actionUrlFix: {
      type: String,
      default: "/api/image/device/upload",
    },
    // 图片大小限制, 默认1MB
    limitSize: {
      type: Number,
      default: 1,
    },
    // 为true时，不检测图片的类型了
    unlimitPhotoType: {
      default: false,
    },
    id: {
      type: String,
    },
    // 像素限制([长, 宽])
    pixLimit: {
      type: Array,
      default: function () {
        return [];
      },
    },
    initImg: {
      type: Boolean,
      default: false,
    },
    drag: {
      type: Boolean,
      default: false,
    },
    accept: {
      type: Array,
      default: () => {
        return ["image/jpg", "image/png", "image/jpeg"];
      },
    },
  },
  watch: {
    initImg(val, oldVal) {
      if (val) {
        this.imageUrl = "";
      }
    },
  },
  data() {
    return {
      imageUrl: "",
      actionUrl: "/consolApiPrefix/api/image/device/upload",
      showDelete: false,
      imgValid: false,
    };
  },
  methods: {
    myUpload(content) {
      setTimeout(() => {
        let form = new FormData();
        form.append("file", content.file);
        ApiService.uploadImgApi(form)
          .then((res) => {
            if (res.status === 200) {
              res.json().then((resJson) => {
                let result = resJson.result.linkUrl;
                this.$emit("imgUrl-imgUpload", result);
                this.handleUploadSuccess(content.file);
              });
            }
          })
          .catch((err) => {
            console.error("图片上传失败.\n", err);
          });
      }, 1000);
    },
    handleRemove(file, fileList) {
      let { refs, formData, deleteKey } = this.params;
      formData[deleteKey] = "";
      if (refs) {
        refs.clearFiles();
      }
    },
    handleUploadSuccess(file) {
      let reader = new FileReader();
      let _this = this;
      reader.onload = function (e) {
        _this.imageUrl = reader.result;
      };
      if (file) {
        reader.readAsDataURL(file);
      }
      // 检查像素
      this.checkPix(file);
    },
    checkPix(file, fileList) {
      // 在文件状态改变时的钩子，添加文件、上传成功和上传失败时都会被调用, 用于检查像素是否符合
      if (this.pixLimit.length === 0) {
        return true;
      }
      let reader = new FileReader();
      let _this = this;
      reader.onload = function (e) {
        let img = new Image();
        let base64 = this.result;
        img.src = base64;
        img.onload = function () {
          if (
            this.width > _this.pixLimit[0] ||
            this.height > _this.pixLimit[1]
          ) {
            _this.showMsg(
              `所上传的图片的像素是${this.width} * ${this.height}, 但要求的像素是${_this.pixLimit[0]} * ${_this.pixLimit[1]}`
            );
            this.imgValid = false;
            _this.deleteUrl();
          } else {
            this.imgValid = true;
          }
        };
      };
      if (file) {
        reader.readAsDataURL(file);
      }
    },
    beforeUpload(file) {
      console.log(file);
      let isFormat = this.accept.includes(file.type);
      let isBig = file.size / 1024 / 1024 < this.limitSize;
      // 前端不做格式限制了, 给后端吧
      // isFormat = true;
      if (!isFormat) {
        let text;
        if (this.accept && this.accept.length > 0) {
          text = this.accept.join("、").replace(/image\//g, "");
        }
        this.showMsg("上传图片支持" + text + "格式");
        return false;
      }
      if (!isBig) {
        this.showMsg(`上传图片大小不能超过 ${this.limitSize} MB!`);
        return false;
      }

      return isFormat && isBig;
    },
    showMsg(msg) {
      this.$notify({
        title: this.$t("common.wxTips"),
        message: msg,
        type: "info",
        customClass: "my-el-notify",
      });
    },
    showDeleteIcon(type) {
      if (this.src || this.imageUrl) {
        this.showDelete = true;
      }
    },
    hideDeleteIcon() {
      this.showDelete = false;
    },
    deleteUrl() {
      this.imageUrl = "";
      this.$emit("imgUrl-imgUpload", "");
    },
  },
};
</script>

<style lang="scss" scoped>
.img-upload {
  display: inline-flex;
  flex-flow: row nowrap;
  justify-content: center;
  align-items: flex-start;
  margin-right: 60px;
  width: 320px;
  height: 120px;
  font-size: 12px;

  .main {
    .avatar-uploader {
      width: 120px;
      height: 120px;
      border: 1px dashed #d9d9d9;
      border-radius: 6px;
      cursor: pointer;
      overflow: hidden;
      margin: 0 auto;
      display: flex;
      flex-flow: row nowrap;
      justify-content: center;
      align-items: center;

      .el-upload {
        // 图片
        .avatar {
          width: 100%;
          height: 100%;
        }
      }
    }
  }

  .delete {
    width: 120px;
    position: relative;
    bottom: 0;
    left: 0;
    transform: translate(0, -100%);
    transition: opacity 0.8s ease;
    border-bottom-left-radius: 6px;
    border-bottom-right-radius: 6px;
    overflow: hidden;
    cursor: pointer;

    i {
      height: 48px;
      width: 120px;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #000;
      opacity: 0.3;
    }
  }

  .describe {
    flex-grow: 1;
    height: 120px;
    overflow: hidden;
    line-height: 22px;
    margin-left: 10px;
    text-align: left;
    color: #888;
  }

  .avatar-uploader:hover {
    border-color: #409eff;
  }

  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 120px;
    height: 120px;
    line-height: 120px;
    text-align: center;
  }
}
</style>



// WEBPACK FOOTER //
// src/components/business/ImgUpload.vue