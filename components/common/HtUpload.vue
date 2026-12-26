<template>
  <div ref="child" class="ht-upload" v-loading="loading">
    <!-- 多语言 -->
    <el-tabs type="card" v-model="copyConfig.language" v-if="copyConfig && copyConfig.language" @tab-click="changeLang">
      <el-tab-pane v-for="(lang, _lang) in languages" :key="_lang" :label="lang.label" :name="lang.value"></el-tab-pane>
    </el-tabs>
    <div class="stock" v-if="
        (edit.type == 'data') &&
        edit.config.dataItem === '' &&
        edit.config.dataType !== 0
      " @click="stopUpload"></div>
    <div class="stock" v-if="
    edit.type == 'combine_widget' &&
        edit.config.dataItem === '' &&
        edit.config.dataType !== 0
    " @click="stopUpload"></div>
    <div class="stock" v-if="
        edit.type == 'anima' &&
        edit.config.dataItem === '' &&
        edit.config.dataType !== 0
      " @click="stopUpload"></div>
    <div class="stock" v-if="
        edit.type == 'image' &&
        edit.tag == 'shortcut' &&
        edit.config.funcCode === ''
      " @click="stopUpload1"></div>
    <div class="stock" v-if="
        edit.type == 'weather' &&
        edit.config.dataType === ''
      " @click="stopUpload2"></div>
    <!-- 上传 -->
    <el-upload :ref="refs" v-show="fileList.length < limit" drag action="upload" :multiple="limit > 1" :auto-upload="false" :on-change="handelChange"
      :show-file-list="false" style="height: 100px" :accept="accept">
      <!-- :accept="accept" -->
      <i class="el-icon-upload"></i>
      <div class="el-upload__text">
        <span style="color: #fff">{{$t('htupload.djsc')}}</span> / <span>{{$t('htupload.htddcqy')}}</span>
        <div v-if="!status && limit != 1000" class="uoload-tips">
          {{$t('htupload.qjxscsc',{num:limit - fileList.length})}}
        </div>
      </div>
    </el-upload>
    <div class="upload-file-list" :class="{ more: limit != 1 }" v-if="fileList.length">
      <template v-if="limit == 1">
        <div class="upload-file-item-single" v-for="(file, index) in fileList" :key="index">
          <div class="img">
            <img :src="$store.state.files[file.srcKey]" alt="" />
          </div>
          <div class="img-detail">
            <div class="img-detail_name">{{ file.name }}</div>
            <div class="img-detail_size">{{$t('htupload.wenjiandaxiao')}}：{{ file.formatSize }}</div>
            <div class="img-detail_date">{{$t('htupload.scrq')}}：{{ file.date }}</div>
            <div class="img-detail_btn">
              <span @click.stop="reUpload(file)">{{$t('htupload.cxsc')}}</span>
              <span @click.stop="deleteFile(file)">{{$t('htupload.sc')}}</span>
            </div>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="upload-file-item-more" v-for="(file, index) in fileList" :key="index" draggable="true" @dragstart="handleDragStart($event, file)"
          @dragover.prevent="handleDragOver($event, file)" @dragenter="handleDragEnter($event, file)" @dragend="handleDragEnd($event, file)">
          <div class="img">
            <img :src="$store.state.files[file.srcKey]" alt="" />
          </div>
          <div class="img-detail_name">{{ file.name }}</div>
          <div class="img-detail_btn" @click.stop="deleteFile(file)">{{$t('htupload.sc')}}</div>
          <div class="img-detail_size">{{$t('htupload.wenjiandaxiao')}}：{{ file.formatSize }}</div>
        </div>
      </template>
    </div>
    <el-button size="mini" @click.stop="reUploadAll" type="primary" style="margin-top: 10px" v-if="
        (limit == fileList.length && limit > 1) ||
        (fileList.length && limit == 1000)
      ">{{$t('htupload.cxsc')}}
    </el-button>
    <el-button size="mini" @click.stop="removeAll" type="text" style="color: #fff; font-size: 14px; margin-top: 10px" v-if="
        (fileList.length > 1 && limit > 1) || (fileList.length && limit == 1000)
      ">{{$t('htupload.yjianshanchu')}}
    </el-button>
    <el-button size="mini" @click.stop="downALlImage" type="text" style="color: #fff; font-size: 14px; margin-top: 10px" v-if=" edit.type == 'anima' && 
        ((fileList.length > 1 && limit > 1) || (fileList.length && limit == 1000))
      ">{{$t('htupload.xiazaitupian')}}
    </el-button>
    <el-dialog :title="$t('htupload.jiequtupian')" :visible.sync="dialogVisible" width="80%" @close="closeDialog">
      <Cropper v-if="imageData" :imageData="imageData" @change="handelImage" />
    </el-dialog>
  </div>
</template>

<script>
import moment from "moment";
import ResourceService from "@/service/ResourceService";
import Cropper from "@/components/Cropper.vue";
import axios from "axios";
import JSZip from "jszip";
import { saveAs } from "file-saver";

export default {
  name: "HtUpload",
  components: { Cropper },
  data() {
    return {
      refs: "upload_" + Math.random(),
      fileList: [],
      animaGifFileList: [],
      dragging: null,
      fileType: "",
      status: true,
      nums: 0,
      imgGroup: null,
      dialogVisible: false,
      imageData: null,
      copyConfig: null,
      languages: [
        { label: this.$t("htupload.yingyu"), value: "en" },
        { label: this.$t("htupload.zhongwen"), value: "cn" },
        { label: this.$t("htupload.fayu"), value: "fr" },
        { label: this.$t("htupload.deyu"), value: "gm" },
        { label: this.$t("htupload.yidaliyu"), value: "it" },
        { label: this.$t("htupload.xibanyayu"), value: "sp" },
        { label: this.$t("htupload.feilvbingyu"), value: "ph" },
        { label: this.$t("htupload.miandanyu"), value: "bu" },
        { label: this.$t("htupload.yingdiyu"), value: "hi" },
        { label: this.$t("htupload.yingniyu"), value: "in" },
        { label: this.$t("htupload.yuenanyu"), value: "vi" },
        { label: this.$t("htupload.fantizhongwen"), value: "tc" },
        { label: this.$t("htupload.bolanyu"), value: "pl" },
        { label: this.$t("htupload.jiekeyu"), value: "cz" },
        { label: this.$t("htupload.helanyu"), value: "du" },
        { label: this.$t("htupload.tuerqiyu"), value: "tu" },
        { label: this.$t("htupload.eyu"), value: "ru" },
        { label: this.$t("htupload.hanyu"), value: "ko" },
        { label: this.$t("htupload.putaoyayu"), value: "po" },
      ],
      loading: false,
      activeIndex: 0,
      // isReload: false,
    };
  },
  props: {
    accept: {
      type: String,
      default: ".jpeg,.jpg,.png,.bmp",
    },
    customConfig: {
      type: Object,
      default: {},
    },
    customIndex: {
      type: Number,
      default: 0,
    },
    limit: {
      type: Number,
      default: 1,
    },
  },
  computed: {
    project() {
      return this.$store.state.project;
    },
    edit() {
      return this.$store.state.edit;
    },
    weatherArr() {
      if (this.$store.state.setting.weather) {
        return this.$store.state.setting.weather.map((item) => item.value);
      } else {
        return [];
      }
    },
  },
  watch: {
    customConfig: function (val) {
      this.imageData = null;
      if (val.language) {
        this.fileList = val.languageImgs.filter(
          (el) => el.language == val.language
        );
      } else {
        this.fileList = val.imgs;
      }
      this.nums = this.fileList.length;
      this.fileType = "";
      this.imgGroup = val.imgGroup;
    },
  },
  methods: {
    stopUpload() {
      this.$message(this.$t("htupload.qxxzsjlxhsctp"));
    },
    stopUpload1() {
      this.$message(this.$t("htupload.qxxztblxhsctp"));
    },
    stopUpload2() {
      this.$message(this.$t("htupload.qxxzsjylhsctp"));
    },
    stopUpload3() {
      this.$message(this.$t("htupload.qxxzdhlxhsctp"));
    },
    changeLang(lang) {
      this.copyConfig.language = lang.name;
      this.fileList = this.copyConfig.languageImgs.filter(
        (el) => el.language == lang.name
      );
      this.nums = this.fileList.length;
      this.changeStore();
    },
    closeDialog() {
      this.nums = 0;
      this.dialogVisible = false;
      this.$refs[this.refs].clearFiles();
    },
    handleDragStart(e, item) {
      this.dragging = item;
    },
    handleDragEnd() {
      this.dragging = null;
      this.changeStore();
    },
    handleDragOver(e) {
      e.dataTransfer.dropEffect = "move"; // e.dataTransfer.dropEffect="move";//在dragenter中针对放置目标来设置!
    },
    handleDragEnter(e, item) {
      e.dataTransfer.effectAllowed = "move"; //为需要移动的元素设置dragstart事件
      if (item === this.dragging) {
        return;
      }
      const newItems = [...this.fileList];
      const src = newItems.indexOf(this.dragging);
      const dst = newItems.indexOf(item);

      newItems.splice(dst, 0, ...newItems.splice(src, 1));

      this.fileList = newItems;
    },
    reUploadAll() {
      this.$refs[this.refs].clearFiles();
      if (this.copyConfig.languageImgs) {
        this.copyConfig.languageImgs = this.copyConfig.languageImgs.filter(
          (el) => el.language != this.copyConfig.language
        );
      }
      this.fileList = [];
      this.fileType = "";
      this.$refs[this.refs].$refs["upload-inner"].handleClick();
      this.imageData = null;
      this.nums = 0;
      this.changeStore();
    },
    // 下载所有图片
    async downALlImage() {
      const zip = new JSZip(); // 创建 ZIP 实例
      const promises = this.fileList.map((file, index) => {
        // 从文件名中提取文件扩展名
        const fileExtension = file.srcKey.split(".").pop();
        const fileName = file.name || `image${index + 1}.${fileExtension}`;
        return axios
          .get(this.$store.state.files[file.srcKey], { responseType: "blob" }) // 请求图片数据
          .then((response) => {
            const blob = new Blob([response.data], {
              type: `image/${fileExtension}`,
            });
            zip.file(fileName, blob); // 将图片添加到 ZIP 文件
          })
          .catch((error) => {
            console.error(`下载文件 ${fileName} 时出错：`, error);
            return null; // 返回 null 表示该文件下载失败
          });
      });

      try {
        await Promise.all(promises); // 等待所有图片下载完成
        const content = await zip.generateAsync({ type: "blob" }); // 生成 ZIP 文件
        saveAs(content, "images.zip"); // 保存 ZIP 文件
      } catch (error) {
        console.error("下载失败：", error);
      }
    },
    removeAll() {
      this.$refs[this.refs].clearFiles();
      if (this.copyConfig.languageImgs) {
        this.copyConfig.languageImgs = this.copyConfig.languageImgs.filter(
          (el) => el.language != this.copyConfig.language
        );
      }
      this.fileList = [];
      this.fileType = "";
      // this.$refs[this.refs].$refs["upload-inner"].handleClick();
      this.imageData = null;
      this.nums = 0;
      this.changeStore();
    },
    // 从重新传
    reUpload(file) {
      // this.isReload = true;
      this.$refs[this.refs].clearFiles();
      this.fileList = this.fileList.filter((el) => el.id != file.id);
      if (this.copyConfig.languageImgs) {
        this.copyConfig.languageImgs = this.copyConfig.languageImgs.filter(
          (el) => el.id != file.id
        );
      }
      this.$refs[this.refs].$refs["upload-inner"].handleClick();
      if (this.fileList.length == 0) {
        this.fileType = "";
      }
      this.imageData = null;
      this.nums -= 1;
      this.changeStore();
    },
    // 删除图片
    deleteFile(file) {
      this.$refs[this.refs].clearFiles();
      this.fileList = this.fileList.filter((el) => el.id != file.id);
      if (this.copyConfig.languageImgs) {
        this.copyConfig.languageImgs = this.copyConfig.languageImgs.filter(
          (el) => el.id != file.id
        );
      }
      if (this.fileList.length == 0) {
        this.fileType = "";
      }
      this.nums -= 1;
      this.changeStore();
    },
    // 上传图片
    handelChange(file) {
      if (!this.fileType) {
        if (file.raw.type.indexOf("png") != -1) {
          this.fileType = "png";
        } else if (file.raw.type.indexOf("gif") != -1) {
          this.fileType = "gif";
        } else if (file.raw.type.indexOf("bmp") != -1) {
          this.fileType = "bmp";
        } else if (file.raw.type.indexOf("jpg") != -1) {
          this.fileType = "jpg";
        } else if (file.raw.type.indexOf("jpeg") != -1) {
          this.fileType = "jpeg";
        }
      }
      if (this.edit.type == "weather" && file.name.split(".").length > 0) {
        if (
          this.project.watchInfo.projectType != 3 &&
          !this.weatherArr.includes(file.name.split(".")[0])
        ) {
          this.$message(this.$t("settingPanel.qscfhmmgzdtp"));
          return;
        }
        if (this.project.watchInfo.projectType == 3) {
          let arr = Array.from({ length: 20 }, (_, i) => i);
          if (!arr.includes(Number(file.name.split(".")[0]))) {
            this.$message(this.$t("settingPanel.qscfhmmgzdtp"));
            return;
          }
        }
      }

      if (
        file.raw.type != "image/" + this.fileType ||
        (this.fileType == "jpg" &&
          (file.raw.type != "image/jpeg" || file.raw.type != "image/jpg"))
      ) {
        this.$message(this.$t("settingPanel.znscyzggdtp"));
        return;
      }
      if (this.nums == this.limit) {
        this.$message(this.$t("settingPanel.zdznscnzt", { num: this.limit }));
        return;
      }
      this.nums += 1;

      if (this.fileType == "gif") {
        if (
          this.edit.type == "background" &&
          this.project.watchInfo &&
          this.project.watchInfo.projectType == 3
        ) {
          ResourceService.imageFileToBmpImageResult(
            file.raw,
            this.fileType,
            this.$store.state.edit.config.toBmp
          ).then((res) => {
            if (
              this.edit.type == "background" &&
              (res.width > this.project.watchInfo.resolutionRatioWide ||
                res.height > this.project.watchInfo.resolutionRatioHigh)
            ) {
              this.dialogVisible = true;
              this.imageData = {
                res: res,
                file: file,
              };
            } else {
              let format = this.$store.state.edit.config.toBmp
                ? "bmp"
                : this.fileType;
              this.handelImage({ file, res }, format);
            }
          });
        } else {
          this.loading = true;
          ResourceService.gifImageFileToImageResults(file.raw).then((res) => {
            this.loading = false;
            res.forEach((el, index) => {
              const _key = "files" + this.$store.state.files.index;
              this.$store.dispatch("addFiles", { [_key]: el.base64 });
              this.fileList.push({
                id: _key,
                name: el.name,
                size: el.size,
                formatSize: (el.size / 1000).toFixed(2) + "KB",
                date: el.date,
                srcKey: _key,
                bpp: el.bpp,
                format: el.format,
                width: el.width,
                height: el.height,
              });
              if (!index) {
                this.imgGroup = {
                  name: "g" + this.$store.state.files.groupIndex,
                  bpp: el.bpp,
                  format: el.format,
                };
              }
            });
            // 如果是思澈平台，还需要保存一份gif用于导出
            if (this.project.watchInfo.projectType == 3) {
              ResourceService.imageFileToBmpImageResult(
                file.raw,
                this.fileType,
                this.$store.state.edit.config.toBmp
              ).then((res) => {
                let data = { file, res };
                let format = this.fileType;
                const _key = "files" + this.$store.state.files.index;
                this.$store.dispatch("addFiles", { [_key]: data.res.base64 });
                this.animaGifFileList.push({
                  id: _key,
                  name: data.res.name,
                  size: data.res.size,
                  md5b64: data.res.md5b64,
                  formatSize: (data.res.size / 1000).toFixed(2) + "KB",
                  date: moment(data.file.uid).format("MM-DD HH:mm:ss"),
                  srcKey: _key,
                  bpp: data.res.bpp,
                  format: format,
                  width: data.res.width,
                  height: data.res.height,
                });
                this.changeStore();
              });
            } else {
              this.changeStore();
            }
          });
        }
        return;
      }
      if (this.fileType == "jpg" || this.fileType == "jpeg") {
        ResourceService.imageFileToYuv420JpgImageResult(
          file.raw,
          this.fileType
        ).then((res) => {
          if (
            this.edit.type == "background" &&
            (res.width > this.project.watchInfo.resolutionRatioWide ||
              res.height > this.project.watchInfo.resolutionRatioHigh)
          ) {
            this.dialogVisible = true;
            this.imageData = {
              res: res,
              file: file,
            };
          } else {
            this.handelImage({ file, res }, "jpg");
          }
        });
      }
      if (this.fileType == "png" || this.fileType == "bmp") {
        ResourceService.imageFileToBmpImageResult(
          file.raw,
          this.fileType,
          this.$store.state.edit.config.toBmp
        ).then((res) => {
          if (
            this.edit.type == "background" &&
            (res.width > this.project.watchInfo.resolutionRatioWide ||
              res.height > this.project.watchInfo.resolutionRatioHigh)
          ) {
            this.dialogVisible = true;
            this.imageData = {
              res: res,
              file: file,
            };
          } else {
            let format = this.$store.state.edit.config.toBmp
              ? "bmp"
              : this.fileType;
            this.handelImage({ file, res }, format);
          }
        });
      }
    },
    handelImage(data, format) {
      this.dialogVisible = false;
      this.imageData = null;
      const _key = "files" + this.$store.state.files.index;
      this.$store.dispatch("addFiles", { [_key]: data.res.base64 });
      this.fileList.push({
        id: _key,
        name: data.res.name,
        size: data.res.size,
        md5b64: data.res.md5b64,
        formatSize: (data.res.size / 1000).toFixed(2) + "KB",
        date: moment(data.file.uid).format("MM-DD HH:mm:ss"),
        srcKey: _key,
        bpp: data.res.bpp,
        format: format,
        width: data.res.width,
        height: data.res.height,
      });
      
      console.log(data, format , _key, this.$store.state.files.index,this.fileList,1111)
      this.imgGroup =
        this.limit == 1
          ? null
          : {
              name: "g" + this.$store.state.files.groupIndex,
              bpp: ["jpg", "jpeg"].includes(format)
                ? 24
                : data.res.bpp === 8
                ? 4
                : data.res.bpp,
              format: format,
            };
      if (this.fileList.length > 0 && this.fileList.length != this.limit) {
        this.status = false;
      } else {
        this.status = true;
      }

      if (this.fileList.length > 0) {
        this.fileList.sort((f1, f2) => {
          // 提取文件名（不包括扩展名）
          let name1 = f1.name.substring(0, f1.name.lastIndexOf("."));
          let name2 = f2.name.substring(0, f2.name.lastIndexOf("."));

          // 检测文件名是否包含下划线
          let num1 = name1.split("_")[0]; // 提取下划线前的部分
          let num2 = name2.split("_")[0]; // 提取下划线前的部分

          // 尝试将提取的部分转换为数字
          num1 = Number(num1);
          num2 = Number(num2);

          // 如果转换为数字成功（即不为NaN），则按数字比较
          if (!isNaN(num1) && !isNaN(num2)) {
            if (num1 < num2) {
              return -1;
            } else if (num1 > num2) {
              return 1;
            } else {
              return 0;
            }
          }

          // 如果转换为数字失败（即包含非数字字符），则按字符串比较
          if (name1 < name2) {
            return -1;
          } else if (name1 > name2) {
            return 1;
          } else {
            return 0;
          }
        });
        // this.fileList.sort((f1, f2) => {
        //   let name1 = f1.name.substring(0, f1.name.lastIndexOf("."));
        //   let name2 = f2.name.substring(0, f2.name.lastIndexOf("."));
        //   if (!isNaN(Number(name1)) && !isNaN(Number(name2))) {
        //     name1 = Number(name1);
        //     name1 = Number(name1);
        //   }
        //   if (name1 < name2) {
        //     return -1;
        //   } else if (name1 > name2) {
        //     return 1;
        //   } else {
        //     return 0;
        //   }
        // });
      }
      this.changeStore();
    },
    changeStore() {
      // 多语言添加图片
      if (this.copyConfig.language) {
        // let includesImgs = this.copyConfig.languageImgs.map((el) => el.id);
        this.copyConfig.languageImgs = this.copyConfig.languageImgs
          .filter((el) => el.language != this.copyConfig.language)
          .concat(
            this.fileList.map((item) => {
              return {
                ...item,
                language: this.copyConfig.language,
              };
            })
          );
      }
      if (this.fileList.length > 0 && this.fileList.length != this.limit) {
        this.status = false;
      } else {
        this.status = true;
      }
      let _edit = JSON.parse(JSON.stringify(this.$store.state.edit));
      console.log(_edit,111111111)
      // 多样式表盘的文件上传回填
      if (this.$store.state.isLvgl && _edit.multiple_style) {
        _edit.multiStyleDial.map((item) => {
          if (item.active) {
            item.customArr = item.customArr.map((el, index) => {
              return index == this.customIndex
                ? {
                    ...el,
                    imgs: this.fileList,
                    imgGroup: this.imgGroup,
                    languageImgs: this.copyConfig.languageImgs,
                    language: this.copyConfig.language,
                  }
                : el;
            });
            _edit.custom = item.customArr;
          }
        });
      } else {
        if (
          this.project.watchInfo.projectType == 3 &&
          _edit.type == "anima" &&
          _edit.config.imageType == "gif"
        ) {
          _edit[_edit.active] = _edit[_edit.active].map((el, index) => {
            return index == this.customIndex
              ? {
                  ...el,
                  imgs: this.fileList,
                  imgGroup: this.imgGroup,
                  languageImgs: this.copyConfig.languageImgs,
                  language: this.copyConfig.language,
                  gifImgs: this.animaGifFileList,
                  gifImgGroup: null,
                }
              : el;
          });
        } else {
          _edit[_edit.active] = _edit[_edit.active].map((el, index) => {
            return index == this.customIndex
              ? {
                  ...el,
                  imgs: this.fileList,
                  imgGroup: this.imgGroup,
                  languageImgs: this.copyConfig.languageImgs,
                  language: this.copyConfig.language,
                }
              : el;
          });
        }
      }

      // 指针控件特殊处理
      if (_edit.type == "pointer" && this.project.watchInfo.projectType != 2) {
        _edit[_edit.active].forEach((el) => {
          el.config.cx = el.imgs.length && Math.round(el.imgs[0].width / 2);
          el.config.cy =
            el.imgs.length && Math.round(el.imgs[0].height - el.config.y);
        });
      }
      // 图形控件特殊处理
      if (
        _edit.type == "dataPointer" &&
        this.project.watchInfo.projectType != 2
      ) {
        _edit[_edit.active].forEach((el) => {
          if (el.type == "image") {
            if (el.imgs.length) {
              // _edit.config.w = el.imgs[0].width + 2;
              // _edit.config.h = el.imgs[0].height + 2;
              _edit.config.w = el.imgs[0].width;
              _edit.config.h = el.imgs[0].height;
              if (
                el.imgs[0].width > this.project.watchInfo.resolutionRatioWide
              ) {
                _edit.config.w = this.project.watchInfo.resolutionRatioWide;
                _edit.config.x = 0;
              }
              if (
                el.imgs[0].height > this.project.watchInfo.resolutionRatioHigh
              ) {
                _edit.config.h = this.project.watchInfo.resolutionRatioHigh;
                _edit.config.y = 0;
              }
            }
            if (el.type == "multimeter") {
              el.config.pcenterx =
                el.imgs.length && Math.round(el.imgs[0].width / 2);
              el.config.pcentery =
                el.imgs.length && Math.round(el.imgs[0].height - el.config.y);
            }
          }
        });
      }
      // 特殊处理 数字、图标、表盘刻度、数字时钟、日期、动画、自定义进度根据图片宽高调整控件宽度
      _edit[_edit.active].forEach((el, index) => {
        if (el.imgs.length) {
          if (
            _edit.type == "image" ||
            _edit.type == "weather" ||
            _edit.type == "scale" ||
            _edit.type == "anima" ||
            _edit.type == "customProgress"
          ) {
            _edit.config.w = el.imgs[0].width;
            _edit.config.h = el.imgs[0].height;
            if (el.imgs[0].width > this.project.watchInfo.resolutionRatioWide) {
              _edit.config.w = this.project.watchInfo.resolutionRatioWide;
              _edit.config.x = 0;
            }
            if (
              el.imgs[0].height > this.project.watchInfo.resolutionRatioHigh
            ) {
              _edit.config.h = this.project.watchInfo.resolutionRatioHigh;
              _edit.config.y = 0;
            }
          }
          if (_edit.type == "clock" || _edit.type == "date") {
            // el.config.h = el.imgs[0].height + 2;
            el.config.h = el.imgs[0].height;
            if (el.show) {
              if (el.type == "hms") {
                //时分秒
                if (el.imgs.length > 10) {
                  el.config.w = el.imgs[0].width * 6 + el.imgs[10].width * 2;
                } else {
                  el.config.w = el.imgs[0].width * 8;
                }
              } else if (el.type == "time" || el.type == "date") {
                if (el.imgs.length > 10) {
                  // el.config.w = el.imgs[0].width * 4 + el.imgs[10].width + 2;
                  el.config.w = el.imgs[0].width * 4 + el.imgs[10].width;
                } else {
                  // el.config.w = el.imgs[0].width * 5 + 2;
                  el.config.w = el.imgs[0].width * 5;
                }
                _edit.config.w = el.config.w;
                _edit.config.h = el.config.h;
              } else if (
                el.type == "month" ||
                el.type == "week" ||
                el.type == "apm"
              ) {
                // el.config.w = el.imgs[0].width + 2;
                el.config.w = el.imgs[0].width;
              } else if (el.type == "year") {
                // el.config.w = el.imgs[0].width * 4 + 2;
                el.config.w = el.imgs[0].width * 4;
              } else {
                // el.config.w = el.imgs[0].width * 2 + 2;
                el.config.w = el.imgs[0].width * 2;
              }

              if (_edit.type == "date" && _edit.config.sjgs == 6) {
                if (el.type == "combine_widget_ri") {
                  el.config.x =
                    Number(_edit[_edit.active][5].config.x) +
                    Number(_edit.config.icon_num_internal1) +
                    Number(_edit[_edit.active][5].config.w);
                }
                if (el.type == "week") {
                  el.config.x =
                    Number(_edit[_edit.active][6].config.x) +
                    Number(_edit.config.icon_num_internal2) +
                    Number(_edit[_edit.active][6].config.w);
                }
              }
              _edit.config.w = el.config.w;
              _edit.config.h = el.config.h;
            }
          }
          if (_edit.type == "data") {
            // 数据--特殊处理，数据由多张数字组成，宽度由多张的计算（follow为1则number子控件需要加上单位的宽度，即number宽度直接等于父控件宽度，不为1的时候则不需要）
            if (el.type == "number") {
              _edit.config.w =
                el.imgs[0].width * String(_edit.config.yl).length +
                _edit[_edit.active].filter((item) => item.type == "units")[0]
                  .config.w;
              _edit.config.h = el.imgs[0].height;
              if (_edit.config.follow == 1) {
                el.config.w = _edit.config.w;
                el.config.h = _edit.config.h;
              } else {
                el.config.w = el.imgs[0].width * String(_edit.config.yl).length;
                el.config.h = _edit.config.h;
              }
              if (_edit.config.w > this.project.watchInfo.resolutionRatioWide) {
                _edit.config.w = this.project.watchInfo.resolutionRatioWide;
                _edit.config.x = 0;
                el.config.w = this.project.watchInfo.resolutionRatioWide;
                el.config.x = 0;
              }
              if (_edit.config.h > this.project.watchInfo.resolutionRatioHigh) {
                _edit.config.h = this.project.watchInfo.resolutionRatioHigh;
                _edit.config.y = 0;
                el.config.h = this.project.watchInfo.resolutionRatioHigh;
                el.config.y = 0;
              }
            }
            if (el.type == "units") {
              let length = _edit[_edit.active].filter(
                (item) => item.type == "number"
              )[0].imgs.length;
              _edit.config.w =
                _edit[_edit.active].filter((item) => item.type == "number")[0]
                  .imgs[0].width *
                  String(_edit.config.yl).length +
                el.imgs[0].width;
              if (_edit.config.follow == 1) {
                if (length > 0) {
                  _edit[_edit.active].forEach((item) => {
                    if (item.type == "number") {
                      item.config.w = _edit.config.w;
                    }
                  });
                } else {
                  _edit.config.w = 140;
                  _edit.config.h = 32;
                }
              } else {
                el.config.w = el.imgs[0].width;
                el.config.h = el.imgs[0].height;
              }
              if (_edit.config.w > this.project.watchInfo.resolutionRatioWide) {
                _edit.config.w = this.project.watchInfo.resolutionRatioWide;
                _edit.config.x = 0;
                el.config.w = this.project.watchInfo.resolutionRatioWide;
                el.config.x = 0;
              }
              if (_edit.config.h > this.project.watchInfo.resolutionRatioHigh) {
                _edit.config.h = this.project.watchInfo.resolutionRatioHigh;
                _edit.config.y = 0;
                el.config.h = this.project.watchInfo.resolutionRatioHigh;
                el.config.y = 0;
              }
            }
          }
          if (_edit.type == "combine_widget") {
            // 数字组合控件特殊处理
            if (el.type == "number") {
              _edit.config.w =
                el.imgs[0].width * String(_edit.config.yl).length +
                _edit[_edit.active].filter((item) => item.type == "icon")[0]
                  .config.w;
              // 非思澈只有icon+图标，没有单位；思澈有单位
              // follow 为-1的时候，表示隐藏单位；为1时是跟随单位（宽度计算到number子控件里），为0时是固定单位（宽度单独计算）
              if (this.project.watchInfo.projectType == 3) {
                if(_edit.config.follow != -1){
                  _edit.config.w = _edit.config.w + _edit[_edit.active].filter((item) => item.type == "units")[0].config.w;
                  if(_edit.config.follow == 1){
                    el.config.w = el.imgs[0].width * String(_edit.config.yl).length + _edit[_edit.active].filter((item) => item.type == "units")[0].config.w;
                  }else{
                    el.config.w = el.imgs[0].width * String(_edit.config.yl).length;
                  }
                }
              }
              _edit.config.h = el.imgs[0].height;
              el.config.h = _edit.config.h;

              if (_edit.config.w > this.project.watchInfo.resolutionRatioWide) {
                _edit.config.w = this.project.watchInfo.resolutionRatioWide;
                _edit.config.x = 0;
                el.config.w = this.project.watchInfo.resolutionRatioWide;
                el.config.x = 0;
              }
              if (_edit.config.h > this.project.watchInfo.resolutionRatioHigh) {
                _edit.config.h = this.project.watchInfo.resolutionRatioHigh;
                _edit.config.y = 0;
                el.config.h = this.project.watchInfo.resolutionRatioHigh;
                el.config.y = 0;
              }
            }
            if (el.type == "icon") {
              let length = _edit[_edit.active].filter(
                (item) => item.type == "number"
              )[0].imgs.length;
              if (length > 0) {
                _edit.config.w =
                  _edit[_edit.active].filter((item) => item.type == "number")[0]
                    .imgs[0].width *
                    String(_edit.config.yl).length +
                  el.imgs[0].width;
                // 非思澈只有icon+图标，没有单位；思澈有单位
                // follow 为-1的时候，表示隐藏单位；为1时是跟随单位（宽度计算到number子控件里），为0时是固定单位（宽度单独计算）
                if (this.project.watchInfo.projectType == 3) {
                  if(_edit.config.follow != -1){
                    _edit.config.w = _edit.config.w + _edit[_edit.active].filter((item) => item.type == "units" )[0].config.w;
                  }
                }
                el.config.w = el.imgs[0].width;
              } else {
                _edit.config.w = 50;
                _edit.config.h = 32;
              }
              if (_edit.config.w > this.project.watchInfo.resolutionRatioWide) {
                _edit.config.w = this.project.watchInfo.resolutionRatioWide;
                _edit.config.x = 0;
                el.config.w = this.project.watchInfo.resolutionRatioWide;
                el.config.x = 0;
              }
              if (_edit.config.h > this.project.watchInfo.resolutionRatioHigh) {
                _edit.config.h = this.project.watchInfo.resolutionRatioHigh;
                _edit.config.y = 0;
                el.config.h = this.project.watchInfo.resolutionRatioHigh;
                el.config.y = 0;
              }
            }
            if (this.project.watchInfo.projectType == 3 && el.type == "units") {
              if (_edit.config.follow == 1) {
                let length = _edit[_edit.active].filter(
                  (item) => item.type == "number"
                )[0].imgs.length;
                if (length > 0 && _edit.config.follow != -1) {
                  _edit.config.w =
                    _edit[_edit.active].filter(
                      (item) => item.type == "number"
                    )[0].imgs[0].width *
                      String(_edit.config.yl).length +
                    _edit[_edit.active].filter((item) => item.type == "icon")[0]
                      .config.w +
                    el.imgs[0].width;
                  _edit[_edit.active].forEach((item) => {
                    if (item.type == "number") {
                      item.config.w = _edit.config.w;
                    }
                  });
                } else {
                  _edit.config.w = 120;
                  _edit.config.h = 32;
                }
              } else {
                _edit.config.w =
                  _edit[_edit.active].filter((item) => item.type == "number")[0]
                    .config.w +
                  _edit[_edit.active].filter((item) => item.type == "icon")[0]
                    .config.w;
                el.config.w = el.imgs[0].width;
                el.config.h = el.imgs[0].height;
              }
              if (_edit.config.w > this.project.watchInfo.resolutionRatioWide) {
                _edit.config.w = this.project.watchInfo.resolutionRatioWide;
                _edit.config.x = 0;
                el.config.w = this.project.watchInfo.resolutionRatioWide;
                el.config.x = 0;
              }
              if (_edit.config.h > this.project.watchInfo.resolutionRatioHigh) {
                _edit.config.h = this.project.watchInfo.resolutionRatioHigh;
                _edit.config.y = 0;
                el.config.h = this.project.watchInfo.resolutionRatioHigh;
                el.config.y = 0;
              }
            }
          }
        } else {
          if (_edit.type == "data") {
            if (el.type == "number") {
              _edit.config.w = 140;
              _edit.config.h = 32;
              el.config.w = 140;
              el.config.h = 32;
            }
            if (el.type == "units") {
              el.config.w = 70;
              el.config.h = 32;
            }
          }
          if (_edit.type == "combine_widget") {
            if (el.type == "number") {
              _edit.config.w = 120;
              _edit.config.h = 32;
              el.config.w = 70;
              el.config.h = 32;
            }
            if (el.type == "icon") {
              el.config.w = 50;
              el.config.h = 32;
            }
          }
        }
      });
      // LVGL项目，日期新增的MM+DD+WEEK选项时combine_widget_yue和combine_widget_ri时的处理
      if (_edit.type == "date" && _edit.config.sjgs == 6) {
        _edit.config.w =
          _edit[_edit.active][5].config.w +
          _edit[_edit.active][6].config.w +
          _edit[_edit.active][7].config.w;
      }

      this.$store.dispatch("changeLayer", _edit);
      this.$store.dispatch("changeEdit", _edit);
    },
  },
  created() {
    this.copyConfig = Object.assign({}, this.customConfig);
    this.fileList = this.copyConfig.imgs;
    this.nums = this.fileList.length;
    this.imgGroup = this.copyConfig.imgGroup;
  },
};
</script>

<style lang="scss" scoped>
.ht-upload {
  position: relative;
  width: 100%;

  ::v-deep .el-tabs__item {
    color: #fff;
  }

  ::v-deep .el-tabs--card ::v-deep .el-tabs__header {
    border: none;
  }

  ::v-deep .el-tabs--card ::v-deep .el-tabs__header .el-tabs__nav {
    border: 1px solid #454545;
  }

  ::v-deep .el-tabs--card ::v-deep .el-tabs__header .el-tabs__item {
    border-left: 1px solid #454545;
  }

  ::v-deep .el-tabs--card ::v-deep .el-tabs__header .el-tabs__item.is-active {
    color: #409eff;
    border-bottom: none;
  }

  ::v-deep .el-tabs--card ::v-deep .el-tabs__header .el-tabs__item:first-child {
    border: none;
  }

  ::v-deep .el-tabs__item {
    height: 32px;
    line-height: 32px;
  }

  ::v-deep .el-tabs__nav-next,
  ::v-deep .el-tabs__nav-prev {
    line-height: 32px;
  }

  .stock {
    position: absolute;
    width: 100%;
    height: 100%;
    z-index: 1;
  }

  // .language-tab {
  //   position: relative;
  //   margin-bottom: 10px;
  //   .tab {
  //     color: #fff;
  //     border: 1px solid #ccc;
  //     border-radius: 5px;
  //     display: inline-block;
  //     padding: 5px 8px;
  //     cursor: pointer;
  //     margin-right: 5px;
  //     margin-bottom: 5px;
  //   }
  //   .checked {
  //     border: 1px solid #409eff;
  //     color: #409eff;
  //   }
  // }
  .upload-file-list {
    position: relative;
    margin-top: 10px;

    .upload-file-item-single {
      background: #353535;
      border: 1px dashed #666666;
      border-radius: 4px;
      width: 100%;
      color: #666;
      line-height: 1.5;
      margin-top: 10px;
      height: 100px;
      position: relative;

      .img {
        width: 100px;
        text-align: center;
        padding: 10px;
        height: 100px;
        position: absolute;
        top: 0;
        left: 0;

        img {
          height: 100%;
          width: 100%;
          object-fit: contain;
        }
      }

      .img-detail {
        width: 195px;
        color: #999999;
        font-size: 12px;
        padding: 8px 5px;
        position: absolute;
        right: 0;
        top: 0;

        .img-detail_name {
          color: #ccc;
          font-size: 14px;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        .img-detail_date {
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        .img-detail_btn {
          color: #fff;
          font-size: 13px;
          margin-top: 7px;

          span {
            margin-right: 10px;
            cursor: pointer;
          }
        }
      }
    }

    .upload-file-item-more {
      padding: 5px;
      overflow: hidden;

      .img {
        width: 30px;
        height: 30px;
        float: left;

        img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
      }

      .img-detail_name {
        float: left;
        width: 115px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        line-height: 30px;
        color: #cccccc;
        font-size: 13px;
      }

      .img-detail_size {
        font-size: 12px;
        line-height: 30px;
        float: right;
        color: #cccccc;
      }

      .img-detail_btn {
        font-size: 14px;
        margin-left: 10px;
        color: #fff;
        float: right;
        cursor: pointer;
        line-height: 30px;
      }
    }
  }

  .more {
    background: #353535;
    border-radius: 5.58px;
    border: 1px dashed #666666;
  }

  ::v-deep .el-upload-dragger {
    background: #353535;
    border: 1px dashed #666666;
    border-radius: 4px;
    line-height: 100px;
    height: 100px;
    width: 100%;
    color: #666;
  }

  .el-icon-upload {
    display: none;
  }

  .el-upload__text {
    font-size: 12px;
  }

  ::v-deep .el-upload {
    width: 100% !important;
  }

  .uoload-tips {
    color: #f34a4a;
    margin-top: 10px;
    height: 30px;
    position: absolute;
    top: 15px;
    width: 100%;
  }
}
</style>



// WEBPACK FOOTER //
// src/components/common/HtUpload.vue