<template>
  <div class="cropper">
    <div class="cropper-box">
      <vueCropper ref="cropper" :img="option.img" :outputSize="option.outputSize" :outputType="option.outputType" :info="option.info" :canScale="option.canScale"
        :autoCrop="option.autoCrop" :autoCropWidth="option.autoCropWidth" :autoCropHeight="option.autoCropHeight" :fixed="option.fixed" :fixedNumber="option.fixedNumber"
        :full="option.full" :fixedBox="option.fixedBox" :canMove="option.canMove" :canMoveBox="option.canMoveBox" :original="option.original"
        :centerBox="option.centerBox" :height="option.height" :infoTrue="option.infoTrue" :maxImgSize="option.maxImgSize" :enlarge="option.enlarge" :mode="option.mode">
      </vueCropper>
    </div>
    <div style="padding-top: 20px">
      <el-button tyep="primary" @click="confirm">{{$t('panelFolder.querenqietu')}}</el-button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      option: {
        img: "", //裁剪图片的地址
        outputSize: 1, //裁剪生成图片的质量(可选0.1 - 1)
        outputType: "png", //裁剪生成图片的格式（jpeg || png || webp）
        info: true, //图片大小信息
        canScale: false, //图片是否允许滚轮缩放
        autoCrop: true, //是否默认生成截图框
        autoCropWidth: 230, //默认生成截图框宽度
        autoCropHeight: 150, //默认生成截图框高度
        fixed: true, //是否开启截图框宽高固定比例
        fixedNumber: [1.53, 1], //截图框的宽高比例
        full: true, //false按原比例裁切图片，不失真
        fixedBox: true, //固定截图框大小，不允许改变
        canMove: true, //上传图片是否可以移动
        canMoveBox: false, //截图框能否拖动
        original: false, //上传图片按照原始比例渲染
        centerBox: false, //截图框是否被限制在图片里面
        height: true, //是否按照设备的dpr 输出等比例图片
        infoTrue: false, //true为展示真实输出图片宽高，false展示看到的截图框宽高
        maxImgSize: 3000, //限制图片最大宽度和高度
        enlarge: 1, //图片根据截图框输出比例倍数
        mode: "mode", //图片默认渲染方式
      },
    };
  },
  computed: {
    project() {
      return this.$store.state.project;
    },
  },
  props: {
    imageData: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  watch: {
    imageData: function () {
      this.copyImageData = Object.assign({}, this.imageData);
      this.$set(this.option, "img", this.copyImageData.res.base64);
    },
  },
  created() {
    this.copyImageData = Object.assign({}, this.imageData);
    this.option.autoCropWidth = this.project.watchInfo.resolutionRatioWide;
    this.option.autoCropHeight = this.project.watchInfo.resolutionRatioHigh;
    this.option.fixedNumber = [
      this.project.watchInfo.resolutionRatioWide,
      this.project.watchInfo.resolutionRatioHigh,
    ];
    this.option.img = this.copyImageData.res.base64;
  },
  methods: {
    confirm() {
      this.$refs.cropper.getCropData((data) => {
        this.$emit("change", {
          res: {
            ...this.copyImageData.res,
            base64: data,
            size: this.getSize(data),
          },
          file: { ...this.copyImageData.file, size: this.getSize(data) },
        });
      });
    },

    //获取base64图片大小，返回kb数字
    getSize(base64url) {
      //把头部去掉
      let str = base64url.replace("data:image/png;base64,", "");
      // 找到等号，把等号也去掉
      let equalIndex = str.indexOf("=");
      if (str.indexOf("=") > 0) {
        str = str.substring(0, equalIndex);
      }
      // 原来的字符流大小，单位为字节
      let strLength = str.length;
      // 计算后得到的文件流大小，单位为字节
      let fileLength = Math.round(strLength - (strLength / 8) * 2);
      // 由字节转换为kb
      let size = "";
      size = fileLength;
      let sizeStr = size + ""; //转成字符串
      let index = sizeStr.indexOf("."); //获取小数点处的索引
      let dou = sizeStr.substr(index + 1, 2); //获取小数点后两位的值
      if (dou == "00") {
        //判断后两位是否为00，如果是则删除00
        return sizeStr.substring(0, index) + sizeStr.substr(index + 3, 2);
      }
      return size;
    },
  },
};
</script>

<style lang="scss">
.cropper {
  text-align: center;
  .cropper-box {
    width: 500px;
    height: 500px;
    display: inline-block;
  }
}
</style>


// WEBPACK FOOTER //
// src/components/Cropper.vue