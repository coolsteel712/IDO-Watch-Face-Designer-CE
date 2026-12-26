<template>
  <!--  -->
  <div class="MultiplePicUpload flcc" :class="isRow?'rowLayout':''" :style="isRow?'align-items:center':''">
    <ul class="fl">
      <li v-for="(item,index) in allImgUrl" :key="index">
        <img :src="item" alt="">
        <div class="mask">
          <!-- <i class="el-icon-edit" @click="editI(index)"></i> -->
          <i class="el-icon-delete" @click="removeI(index)"></i>
        </div>
      </li>
    </ul>
    <div class="avatar-upload" id="MultiplePicUpload" :class="fileList.length==0&&'active'" :style="isRow?'margin-right: 15px;':''">
      <!-- :auto-upload="false" -->
      <el-upload drag multiple list-type="picture-card" :file-list="fileList" :show-file-list="false" :limit='100' class="avatar-uploader" ref="imgUpload"
        :action="actionUrl" :on-remove="handleRemove" :http-request="handleimageUpload" :before-upload="beforeAvatarUpload" :on-change="handleChange"
        :on-exceed='handleExceed' v-model="imageUrl">
        <div class="iconBtn"><i class="el-icon-plus"></i></div>
        <div class="el-upload__tip" style="line-height: 1">
          {{defaultInfo?defaultInfo:$t("common.previewW2")}}
        </div>

      </el-upload>
    </div>
  </div>
</template>

<script>
import ApiService from "@/service/ApiService";

export default {
  props: {
    // 头像上传接口的api地址
    actionUrlFix: {},
    // 头像地址
    avatarUrl: {
      type: Array,
      default() {
        return [];
      },
    },
    showTip: {
      type: Boolean,
      default: true,
    },
    defaultInfo: {
      type: String,
      default: "",
    },
    styleType: {
      type: String,
      default: "",
    },
    limitSize: {
      type: Number,
      default: 1,
    },
    isRow: {
      type: Boolean,
      default: false,
    },
    typeList: {
      type: Array,
      default: () => {
        return [
          "image/gif",
          "image/x-icon",
          "image/vnd.zbrush.pcx",
          "image/webp",
          "image/vnd.microsoft.icon",
          "image/bmp",
          "image/svg+xml",
          "image/tiff",
          "image/jpeg",
          "image/jpg",
          "image/pjpeg",
          "image/x-png",
          "image/png",
        ];
      },
    },
  },
  watch: {
    avatarUrl(val) {
      this.allImgUrl = val;
    },
  },
  data() {
    return {
      actionUrl: '/consolApiPrefix' + this.actionUrlFix,
      imageUrl: "",
      fileList: [],
      pixLimit: [1500, 3000],
      allImgUrl: [], // 所有上传图片集合
      // 返回的头像的地址
    };
  },
  methods: {
    // editI(i){
    //   document.getElementById('MultiplePicUpload').click
    // },
    removeI(i) {
      this.fileList.splice(i, 1);
      this.$emit("change-img", i);
    },
    // 超出数量限制
    handleExceed(files, fileList) {
      console.log(files, fileList, "handleExceed=========");
      this.$message.warning(
        this.$t("common.picLimitNum", {
          num1: files.length,
          num2: files.length + fileList.length,
        })
      );
    },
    handleChange(file, fileList) {
      this.fileList = fileList;
    },
    handleRemove(file, fileList) {
      // console.log(file, fileList, 'handleRemove=========');
      // let removeUrl = file.response.data.url
      // this.allImgUrl = this.allImgUrl.filter(item => item != removeUrl)
      // this.$emit('changeFileList',this.allImgUrl)
    },
    handleimageUpload(content) {
      let form = new FormData();
      form.append("file", content.file);

      // if(this.styleType == 'music'){
      //   uploadMusicFile(form)
      //     .then((res) => {
      //       console.log(res, "paramres");
      //       let result = res.data.result;
      //       this.imageUrl = result.linkUrl;
      //       this.$emit("imgUrl-imgUpload", result);
      //       this.handleUploadSuccess(content.file);
      //     })
      //     .catch((err) => {
      //       console.error(this.$t("common.previewErr"), err);
      //     });
      //   return 
      // }

      if (this.styleType) {
        form.append("type", this.styleType);
        ApiService.uploadGeneralImgApi(form,this.styleType)
          .then((res) => {
            console.log(res, "paramres");
            let result = res.data.result;
            this.imageUrl = result.linkUrl;
            this.$emit("imgUrl-imgUpload", result);
            this.handleUploadSuccess(content.file);
          })
          .catch((err) => {
            console.error(this.$t("common.previewErr"), err);
          });
      } else {
        ApiService.uploadImgApi(form)
          .then((res) => {
            console.log(res, "paramres");
            let result = res.data.result;
            this.imageUrl = result.linkUrl;
            this.$emit("imgUrl-imgUpload", result);
            this.handleUploadSuccess(content.file);
          })
          .catch((err) => {
            console.error(this.$t("common.previewErr"), err);
          });
      }
    },
    beforeAvatarUpload(file, fileList) {
      // 检查类型
      let isFormat = this.typeList.includes(file.type);
      let isBig = file.size / 1024 / 1024 < this.limitSize;
      // let isBig = true
      if (!isFormat) {
        // this.showMsg("上传头像图片只能是 image/jpeg 或者 image/png 格式!");
        this.$message.warning(this.$t("common.imgLimitAll"));
        return false;
      }
      console.log(this.limitSize, isBig);
      if (!isBig) {
        // this.showMsg(`上传头像图片大小不能超过 ${limitSize} MB!`);
        this.$message.warning(
          this.$t("common.sizeLimit", { num: this.limitSize })
        );
        return false;
      }

      if (isFormat && isBig) {
        return new Promise((resolve, reject) => {
          this.asyncCheckPix(file).then((res) => {
            if (res) {
              resolve(true);
            } else {
              reject();
            }
          });
        });
      }
    },
    handleUploadSuccess(file, fileList) {
      // console.log(file, fileList, "handleUploadSuccess");
      // let reader = new FileReader();
      // let _this = this;
      // reader.onload = function (e) {
      //   _this.imageUrl = reader.result;
      // };
      // if (file) {
      //   reader.readAsDataURL(file);
      // }
      // // 检查像素
      // this.checkPix(file);
    },
    asyncCheckPix(file) {
      console.log(file, "file===");
      let _this = this;
      let res = new Promise((resolve) => {
        let reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = function () {
          resolve(this.result);
        };
      });
      return new Promise((resolve, reject) => {
        res.then((result) => {
          let img = new Image();
          img.src = result;
          img.onload = function () {
            console.log(img.width);
            console.log(img.height);
            // if (img.width > _this.pixLimit[0] || img.height > _this.pixLimit[1]) {
            //   _this.$message.error(
            //     _this.$t("common.pxLimit", {
            //       num1: img.width,
            //       num2: img.height,
            //       num3: _this.pixLimit[0],
            //       num4: _this.pixLimit[1],
            //     })
            //   );
            //   resolve(false)
            // }else{
            //   resolve(true)
            // }
            resolve(true);
          };
        });
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.fl {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
  flex-direction: row;
}

.rowLayout {
  flex-direction: row-reverse !important;
  justify-content: flex-end !important;
}

.MultiplePicUpload {
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  flex-direction: column;

  ul {
    li {
      overflow: hidden;
      background-color: #fff;
      border: 1px solid #c0ccda;
      border-radius: 6px;
      box-sizing: border-box;
      width: 148px;
      height: 148px;
      margin: 0 8px 8px 0;
      // display: inline-block;
      position: relative;

      img {
        width: 100%;
        height: 100%;
      }

      .mask {
        font-size: 20px;
        cursor: default;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        width: 100%;
        z-index: 1;
        top: 0;
        height: 100%;
        left: 0;
        // background-color: rgba(0, 0, 0, 0.5);
        background: #54575b;
        opacity: 0;
        transition: opacity 0.3s;

        &:hover {
          opacity: 1;
        }

        i {
          color: #fff;
          cursor: pointer;
        }
      }
    }
  }
}

::v-deep .avatar-uploader {
  box-sizing: border-box;

  .iconBtn {
    font-size: 16px;
    height: 85px;
    padding-top: 45px;
    line-height: 40px;
    box-sizing: border-box;

    i {
      color: #333;
      font-size: 16px;
    }
  }

  .el-upload__tip {
    width: 150px;
    margin: 0 auto;
    text-align: center;
    font-weight: 400;
    color: #4E5969;
    line-height: 16px;
  }

  .el-upload-dragger {
    width: 163px;
    height: 163px;
    background: #FAFAFA;
    border-radius: 4px;
    border: 1px dashed #A1A7C4;
    box-sizing: border-box;
  }
}

.avatar-upload {
  &.active {
    ::v-deep .avatar-uploader .el-upload {
      border: 0;
    }
  }
}

::v-deep .avatar-uploader .el-upload {
  display: block;
  width: 164px;
  height: 164px;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  box-sizing: border-box;
  cursor: pointer;
  position: relative;
  // margin: 12px auto;
}

::v-deep .avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.el-upload:hover {
  .el-upload-list__item-actions {
    display: block;
  }
}

.el-upload-list__item-actions {
  display: none;
  width: 164px;
  height: 164px;
  // background: rgba(0, 0, 0, 0.5);
  background: #54575b;
  position: absolute;
  z-index: 99;

  .delete {
    font-size: 20px;
    height: 164px;
    color: #fff;
    line-height: 164px;

    .el-icon-edit {
      margin-right: 20px;
    }
  }
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 80px;
  height: 80px;
  line-height: 80px;
  text-align: center;
}

.avatar {
  width: 164px;
  height: 164px;
  display: block;
  border-radius: 4px;
}
</style>


// WEBPACK FOOTER //
// src/components/business/MultiplePicUpload.vue