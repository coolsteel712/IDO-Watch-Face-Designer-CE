<template>
  <!--国际化支持组件 不带标题`国际化支持`-->
  <div class="international-support2" v-loading="loading">
    <!--下拉列表：选择语言-->
    <div class="tabs">
      <div class="head">
        <!--顶部的语言栏-->
        <div class="button-list">
          <el-button :class="{ isActive: index === editFormData.index }" @mouseleave.native="tabTrigger(index, 'leaf')" @mouseenter.native="tabTrigger(index, 'enter')"
            v-for="(item, index) of i18" :key="item.language + '_' + index" type="text">
            <div class="language" @click="handleClickTab(index, item.description)">
              <span class="name">{{
                item.name || item.language || item.title || "无标题"
              }}</span>
              <sup :class="{ hide: hasBlueStar(item) }" class="star" title="存在未编辑内容" style="color: #ff0000">*</sup>
              <span class="default">{{
                item.defaultLanguage === true ? " (默认)" : ""
              }}</span>
              <span @click="handleDelete(index, item)" :name="'i18__close-icon--' + index" class="close-icon" title="点击删除当前语言">
                <i class="el-icon-close"></i>
              </span>
            </div>
          </el-button>
        </div>
        <!--下拉列表: 添加语言-->
        <div class="all-languages" :class="{ isDisable: isDisable }">
          <el-select :remote-method="filterAllLanguageList" :class="{'prevent-click': readonly}" @focus="focusAllLanguageList" :loading="languageLoading" value=""
            value-key="id" multiple filterable reserve-keyword remote placeholder="语言名称">
            <el-option v-for="(item, index) in showAllLanguageList" :key="index" :value="item.value">
              <div class="all-languages-item">
                <el-checkbox :label="item.name" @change="selectLanguage(item)" :value="item.select"></el-checkbox>
                <el-button v-if="item.select" type="text" @click="changeDefaultLanguage(item.value)" class="default-btn" title="点击令该语言成为默认语言">默认</el-button>
              </div>
            </el-option>
          </el-select>
          <i class="el-icon-search" style="
              position: relative;
              left: -28px;
              top: 10px;
              width: 0px;
              height: 0px;
              color: #888;
            "></i>
        </div>
      </div>
      <!--展示面板-->
      <div class="content" :class="{ isDisable: isDisable,'prevent-click': readonly}">
        <el-form :model="editFormData" ref="editFormData" :rules="rules" v-show="1" :label-width="label_width" label-position="right">
          <!-- 图片上传 -->
          <el-form-item :label="imgLabel" v-if="hasImage" :required="isImgRequired">
            <el-upload :show-file-list="false" class="avatar-uploader" ref="imgUpload" :action="actionUrl" :on-remove="handleRemove" :http-request="handleimageUpload"
              :before-upload="beforeAvatarUpload">
              <div v-if="editFormData.imageUrl" class="el-upload-list__item-actions">
                <span class="delete">
                  <i class="el-icon-edit"></i>
                  <i class="el-icon-delete" @click.stop="handleRemove"></i>
                </span>
              </div>
              <img v-if="editFormData.imageUrl" :src="editFormData.imageUrl" class="avatar" />
              <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              <div slot="tip" class="el-upload__tip" style="line-height: 1">
                {{ img_uploadTip }}
              </div>
            </el-upload>
          </el-form-item>

          <!-- pdf文件上传 -->
          <!-- <el-form-item label=" " v-if="showPDF">
            <pdf-upload class="square oneSquare" @pdfFile-imgUpload="pdfFileUpload" :pdfUrl="editFormData.pdfUrl" :pdfName="editFormData.fileName"
              :pdfSize="editFormData.pdfSize" :limitFileType="['pdf']" FileType="pdfFile" actionUrlFix="/api/image/{type}/upload" :limitFileSize="99">
            </pdf-upload>
          </el-form-item> -->

          <!-- 多图上传 -->
          <el-form-item :label="imgLabel" v-if="MultipleImage" :required="MultipleImgRequired">
            <MultiplePicUpload :styleType="FileType" :defaultInfo="defaultInfo" :avatarUrl='editFormData.imageUrlList' :isRow="true" :limitSize="999"
              :typeList="MultipleImageTypeList" @imgUrl-imgUpload="multipleUpload" @change-img="changeFileList" />
          </el-form-item>

          <!-- 单选框 -->
          <el-form-item class="editform-label" :label="radioLabel" prop="openType" v-if="radioLabel">
            <el-radio-group v-model="editFormData.radioLabel" @change="handleBlur">
              <el-radio label="1">外部浏览器打开</el-radio>
              <el-radio label="2">APP内H5打开</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item class="editform-label" :label="titleLabel" v-if="isTitle" prop="title">
            <!--标题输入框-->
            <el-input type="text" :maxlength="titleWordLimit" :value="editFormData.title" @input="(val) => (editFormData.title = val)" :placeholder="'请输入' + titleLabel"
              @blur="handleBlur" />
          </el-form-item>

          <!--副标题输入框-->
          <el-form-item class="editform-label" :label="subtitleLabel" v-if="isSubTitle">
            <el-input type="text" :maxlength="subTitleLimit" :value="editFormData.subtitle" @input="(val) => (editFormData.subtitle = val)"
              :placeholder="'请输入' + subtitleLabel" @blur="handleBlur" />
          </el-form-item>

          <el-form-item class="editform-label" :label="titleLabel1" v-if="isTitle1" prop="title">
            <!--标题输入框- 多标题模式-->
            <el-input type="text" :maxlength="titleWordLimit1" :value="editFormData.title1" @input="(val) => (editFormData.title1 = val)"
              :placeholder="'请输入' + titleLabel1" @blur="handleBlur" />
          </el-form-item>

          <!--副标题输入框 - 多标题模式-->
          <el-form-item class="editform-label" :label="subtitleLabel1" v-if="isSubTitle1" prop="title">
            <el-input type="text" :maxlength="subTitleLimit1" :value="editFormData.subtitle1" @input="(val) => (editFormData.subtitle1 = val)"
              :placeholder="'请输入' + subtitleLabel1" @blur="handleBlur" />
          </el-form-item>

            <!--描述(富文本)输入框-->
          <!-- <el-form-item class="editform-label" :label="contentLabel" v-if="isDescription" prop="description">
            <el-input @blur="handleBlur" v-if="!isTinymce" :maxlength="descriptionWordLimit" type="textarea" :placeholder="$t('common.input')" :rows="5"
              :value="editFormData.description" @input="(val) => (editFormData.description = val)" @change="(val) => (editFormData.description = val)" />
            <tinymce :content_style="content_style" v-else :maxLength="descriptionWordLimit" :selectorId="'from-international-support2'" :key="editFormData.index"
              @content-tinymce="tinymceContentChange" :contentText="editFormData.description" :class="{'prevent-click': readonly}" />
          </el-form-item> -->

          <!-- 文本链接 -->
          <el-form-item class="editform-label" :label="textareaLabel" v-if="isTextarea" prop="description" :required="isTextareaRequired">
            <el-input type="textarea" show-word-limit :maxlength="textareaWordLimit" :value="editFormData.description" @input="(val) => (editFormData.description = val)"
              @change="(val) => (editFormData.description = val)" :placeholder="'请输入' + textareaLabel" @blur="handleBlur" />
          </el-form-item>

          <!-- 文本可与富文本同时存在 -->
          <el-form-item class="editform-label" :label="textareaInputLabel" v-if="textareaInputLabel" prop="textareaInputLabel">
            <el-input type="textarea" show-word-limit :maxlength="textareaWordLimit" :value="editFormData.textareaInput"
              @input="(val) => (editFormData.textareaInput = val)" @change="(val) => (editFormData.textareaInput = val)" :placeholder="'请输入' + textareaInputLabel"
              @blur="handleBlur" :class="{'prevent-click': readonly}" />
          </el-form-item>

          <!-- iOS / Andriod -->
          <el-form-item class="editform-label" :label="textareaLabel" v-show="osUrl">
            <div class="osItem" v-if="showIosUrl || !appType">
              <div class="osName">iOS</div>
              <div class="urlBox">
                <el-input :value="editFormData.iosLinkUrl" maxlength="255" type="text" placeholder="请输入" @input="(val) => (editFormData.iosLinkUrl = val.trim())"
                  @change="(val) => (editFormData.iosLinkUrl = val)" @blur="handleBlur" />
                <el-radio-group v-model="editFormData.iosLinkPosition" @change="handleBlur">
                  <el-radio label="1">APP内打开</el-radio>
                  <el-radio label="2">外部浏览器打开</el-radio>
                </el-radio-group>
              </div>
            </div>
            <div class="osItem" v-if="showAdrUrl || !appType">
              <div class="osName">Andriod</div>
              <div class="urlBox">
                <el-input v-model="editFormData.androidLinkUrl" maxlength="255" type="text" placeholder="请输入" @input="(val) => (editFormData.androidLinkUrl = val.trim())"
                  @change="(val) => (editFormData.androidLinkUrl = val)" @blur="handleBlur" />
                <el-radio-group v-model="editFormData.androidLinkPosition" @change="handleBlur">
                  <el-radio label="1">APP内打开</el-radio>
                  <el-radio label="2">外部浏览器打开</el-radio>
                </el-radio-group>
              </div>
            </div>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
import ImgUpload from "@/components/business/ImgUpload.vue";
import MultiplePicUpload from "@/components/business/MultiplePicUpload.vue";

import ApiService from "@/service/ApiService";

// import Tinymce from "@/components/Tinymce/index.vue";
// import PdfUpload from "@/components/PdfUpload/index.vue";
export default {
  name: "InternationalSupport",
  components: {
    MultiplePicUpload,
    ImgUpload,
    // Tinymce,
    // PdfUpload,
  },
  props: {
    label_width: {
      type: String,
      default: "120px",
    },
    i18nDescs: {
      type: Array,
    },
    // 是否有标题
    isTitle: {
      type: Boolean,
      default: true,
    },
    // 是否有副标题
    isSubTitle: {
      type: Boolean,
      default: false,
    },
    // 是否有标题
    isTitle1: {
      type: Boolean,
      default: false,
    },
    // 是否有副标题
    isSubTitle1: {
      type: Boolean,
      default: false,
    },
    // 是否文本链接
    isTextarea: {
      type: Boolean,
      default: false,
    },
    // 是否有描述(内容)
    isDescription: {
      type: Boolean,
      default: true,
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    // 点击编辑后的弹框(有的页面要富文本,有的页面要普通的输入框)(true 表示需要富文本编辑框)
    isTinymce: {
      type: Boolean,
      default: true,
    },
    languageLabel: {
      type: String,
      default: "语言名称",
    },
    // 标题 label
    titleLabel: {
      type: String,
      default: "标题",
    },
    // 副标题 label
    subtitleLabel: {
      type: String,
      default: "副标题",
    },
    // 标题 label
    titleLabel1: {
      type: String,
      default: "标题",
    },
    // 副标题 label
    subtitleLabel1: {
      type: String,
      default: "副标题",
    },
    textareaLabel: {
      type: String,
      default: "链接地址",
    },
    // 单选框
    radioLabel: {
      type: String,
      default: "",
    },
    // 内容的label
    contentLabel: {
      type: String,
      default: "内容",
    },
    // 富文本的编辑区样式
    content_style: {
      type: String,
      default: "",
    },
    // 标题的字符长度限制
    titleWordLimit: {
      type: String,
      default: "",
    },
    // 副标题文字限制
    subTitleLimit: {
      type: String,
      default: "",
    },
    // 标题的字符长度限制
    titleWordLimit1: {
      type: String,
      default: "",
    },
    // 副标题文字限制
    subTitleLimit1: {
      type: String,
      default: "",
    },
    // 富文本/描述的字符长度限制
    descriptionWordLimit: {
      type: String,
      default: "",
    },
    textareaWordLimit: {
      type: Number,
      default: 200,
    },
    // true: 禁用本组件;
    isDisable: {
      type: Boolean,
      default: false,
    },
    // `内容`是否必填
    isContentRequired: {
      type: Boolean,
      default: true,
    },
    // `图片`是否必填
    isImgRequired: {
      type: Boolean,
      default: true,
    },
    // `多图上传`是否必填
    MultipleImgRequired: {
      type: Boolean,
      default: true,
    },
    // `textArea`是否必填
    isTextareaRequired: {
      type: Boolean,
      default: false,
    },
    // 是否上传图片
    hasImage: {
      type: Boolean,
      default: false,
    },
    // 是否多张图片上传
    MultipleImage: {
      type: Boolean,
      default: false,
    },
    // 多图支持类型(不传默认使用内置类型)
    MultipleImageTypeList: {
      type: Array,
      default() {
        return [];
      },
    },
    imgLabel: {
      type: String,
      default: "预览图",
    },
    osUrl: {
      type: Boolean,
      default: false,
    },
    showIosUrl: {
      type: Boolean,
      default: true,
    },
    showAdrUrl: {
      type: Boolean,
      default: true,
    },
    appType: {},
    img_uploadTip: {
      type: String,
      default: "支持png、jpg格式，大小不超过1M，建议尺寸：311*124 ",
    },
    defaultInfo: {
      type: String,
      default: "支持jpg、png格式，至少上传一张",
    },
    FileType: {
      type: String,
      default: "theme",
    },
    textareaInputLabel: {
      type: String,
      default: "",
    },
    showPDF: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    i18: {
      get() {
        if (!this.i18nDescs || this.i18nDescs.length === 0) {
          let defaultI18 = [
            {
              defaultLanguage: true,
              description: "",
              textareaInput: "",
              title: "",
              subtitle: "",
              title1: "",
              subtitle1: "",
              textarea: "",
              language: "en",
              name: "英语",
              id: 1000948,
              originalLanguage: "English",
              imageUrl: "",
              androidLinkUrl: "",
              androidLinkPosition: "",
              iosLinkUrl: "",
              iosLinkPosition: "",
              imageUrlList: [],
              pdfUrl: "",
              fileName: "",
              pdfSize: "",
              radioLabel: "",
            },
          ];
          this.$emit("update-i18nDescs", defaultI18);
          return defaultI18;
        } else if (this.i18nDescs[0].defaultLanguage !== true) {
          let temp = this.i18nDescs.map((item) => Object.assign({}, item));
          let hasDefaultItem = false;
          for (let i = 0; i < temp.length; i++) {
            if (temp[i].defaultLanguage === true) {
              hasDefaultItem = true;
              temp.splice(0, 0, temp.splice(i, 1)[0]);
              break;
            }
          }
          if (!hasDefaultItem) {
            temp[0].defaultLanguage = true;
          }
          this.$emit("update-i18nDescs", temp);
          return temp;
        } else {
          let newI18 = this.i18nDescs.map((item) => Object.assign({}, item));
          return newI18;
        }
      },
      set(newVal) {
        return newVal;
      },
    },
  },
  watch: {
    i18nDescs: {
      handler: function (val, oldVal) {
        // 判断i18 是否更新了(app问题-编辑页,切换`选择问题`), 若更新,则更新 富文本
        if (val && val.reuseStatus) {
          this.tabIndex = 0;
          this.editFormData.index = 0;
        }
        let i18_index = this.editFormData.index;
        try {
          // if (oldVal && val[i18_index] === oldVal[i18_index]) {
          //   this.editFormData.androidLinkUrl = val[i18_index].androidLinkUrl
          //   this.editFormData.androidLinkPosition = val[i18_index].androidLinkPosition
          //   this.editFormData.iosLinkUrl = val[i18_index].iosLinkUrl
          //   this.editFormData.iosLinkPosition = val[i18_index].iosLinkPosition
          //   this.editFormData.imageUrl = this.i18[i18_index].imageUrl;
          //   this.editFormData.imageUrlList = this.i18[i18_index].imageUrlList;
          // }
          // if (!oldVal || oldVal.length !== val.length || (val[0].title !== oldVal[0].title) || (val[0].description !== oldVal[0].description)) {
          //   this.editFormData.title = this.i18[i18_index].title;
          //   this.editFormData.subtitle = this.i18[i18_index].subtitle;
          //   this.editFormData.title1 = this.i18[i18_index].title1;
          //   this.editFormData.subtitle1 = this.i18[i18_index].subtitle1;
          //   this.editFormData.description = this.i18[i18_index].description;
          //   this.editFormData.textareaInput = this.i18[i18_index].textareaInput;
          //   this.editFormData.imageUrl = this.i18[i18_index].imageUrl;
          //   this.editFormData.imageUrlList = this.i18[i18_index].imageUrlList;
          //   this.editFormData.textarea = this.i18[i18_index].textarea;
          //   this.editFormData.androidLinkUrl = this.i18[i18_index].androidLinkUrl;
          //   this.editFormData.androidLinkPosition = this.i18[i18_index].androidLinkPosition;
          //   this.editFormData.iosLinkUrl = this.i18[i18_index].iosLinkUrl;
          //   this.editFormData.iosLinkPosition = this.i18[i18_index].iosLinkPosition;
          // }
          console.log(val);

          if (val) {
            this.editFormData.title = this.i18[i18_index] && this.i18[i18_index].title;
            this.editFormData.subtitle = this.i18[i18_index] && this.i18[i18_index].subtitle;
            this.editFormData.title1 = this.i18[i18_index] && this.i18[i18_index].title1;
            this.editFormData.subtitle1 = this.i18[i18_index] && this.i18[i18_index].subtitle1;
            this.editFormData.description = this.i18[i18_index] && this.i18[i18_index].description;
            this.editFormData.textareaInput =
              this.i18[i18_index] && this.i18[i18_index].textareaInput;
            this.editFormData.imageUrl = this.i18[i18_index] && this.i18[i18_index].imageUrl;
            this.editFormData.imageUrlList = this.i18[i18_index] && this.i18[i18_index].imageUrlList;
            this.editFormData.pdfUrl = this.i18[i18_index] && this.i18[i18_index].pdfUrl;
            this.editFormData.fileName = this.i18[i18_index] && this.i18[i18_index].fileName;
            this.editFormData.pdfSize = this.i18[i18_index] && this.i18[i18_index].pdfSize;
            this.editFormData.textarea = this.i18[i18_index] && this.i18[i18_index].textarea;
            this.editFormData.androidLinkUrl =
              this.i18[i18_index] && this.i18[i18_index].androidLinkUrl;
            this.editFormData.androidLinkPosition =
              this.i18[i18_index] && this.i18[i18_index].androidLinkPosition;
            this.editFormData.iosLinkUrl = this.i18[i18_index] && this.i18[i18_index].iosLinkUrl;
            this.editFormData.iosLinkPosition =
              this.i18[i18_index] && this.i18[i18_index].iosLinkPosition;
            this.editFormData.radioLabel = this.i18[i18_index] && this.i18[i18_index].radioLabel;
          }
          this.handleClickTab(i18_index, val[i18_index].description);
        } catch (err) {
          console.log(err, 444);
        }
      },
      deep: true,
    },
  },
  data() {
    return {
      disabled: false,
      rules: {
        title: [
          {
            required: true,
            trigger: "blur",
            validator: function (rule, value, callback) {
              callback();
            },
          },
        ],
        content: [
          {
            required: this.isContentRequired,
            trigger: "blur",
            validator: function (rule, value, callback) {
              callback();
            },
          },
        ],
      },
      // 整个`国际化支持`组件的loading
      loading: false,
      // 当前选中的 tab
      tabLanguage: "",
      // 所有的语言
      allLanguageList: [],
      // 语言列表的加载
      languageLoading: false,
      // 语言列表的可选项
      showAllLanguageList: [],
      // 被选中的语言
      selectedLanguage: [],
      // 编辑的弹窗
      editFormData: {
        index: 0,
        textarea: "",
        title: "",
        subtitle: "",
        title1: "",
        subtitle1: "",
        description: "",
        textareaInput: "",
        imageUrl: "",
        androidLinkUrl: "",
        androidLinkPosition: "",
        iosLinkUrl: "",
        radioLabel: "",
        iosLinkPosition: "",
        pdfUrl: "",
        fileName: "",
        pdfSize: "",
        imageUrlList: [],
      },
      tabIndex: 0,
      actionUrl: "/consolApiPrefix/api/image/device/upload",
      imgValid: false,
      pixLimit: [9660, 9660],
    };
  },
  mounted() {
    this.$root.$on("tinymce-blur", () => {
      this.handleBlur();
    });
    if (this.i18) {
      this.initEditForm();
      console.log("this.initEditForm>>>", this.editFormData);
    }
  },
  methods: {
    initEditForm() {
      this.editFormData.title = this.i18[0].title;
      this.editFormData.subtitle = this.i18[0].subtitle;
      this.editFormData.title1 = this.i18[0].title1;
      this.editFormData.subtitle1 = this.i18[0].subtitle1;
      this.editFormData.description = this.i18[0].description;
      this.editFormData.textareaInput = this.i18[0].textareaInput;
      this.editFormData.imageUrl = this.i18[0].imageUrl;
      this.editFormData.imageUrlList = this.i18[0].imageUrlList;
      this.editFormData.pdfUrl = this.i18[0].pdfUrl;
      this.editFormData.fileName = this.i18[0].fileName;
      this.editFormData.pdfSize = this.i18[0].pdfSize;
      this.editFormData.textarea = this.i18[0].textarea;
      this.editFormData.androidLinkUrl = this.i18[0].androidLinkUrl;
      this.editFormData.androidLinkPosition = this.i18[0].androidLinkPosition;
      this.editFormData.iosLinkUrl = this.i18[0].iosLinkUrl;
      this.editFormData.radioLabel = this.i18[0].radioLabel;
      this.editFormData.iosLinkPosition = this.i18[0].iosLinkPosition;
    },
    // tab栏：当tab栏的语言项超出宽度, 在tab栏左右的按钮可调节滚动条的位置
    changeScrollLeft(type) {
      const lineEl = document.querySelector(".button-list");
      const step = 60;
      if (type === "left") {
        lineEl.scrollLeft -= step;
      } else if (type === "right") {
        lineEl.scrollLeft += step;
      }
    },

    changeFileList(i) {
      this.editFormData.imageUrlList.splice(i, 1);
    },
    // 上传PDF
    pdfFileUpload(res) {
      this.editFormData.pdfUrl = res.linkUrl;
      this.i18[this.tabIndex].pdfUrl = this.editFormData.pdfUrl;
      this.editFormData.fileName = res.fileName;
      this.i18[this.tabIndex].fileName = this.editFormData.fileName;
      this.editFormData.pdfSize = res.fileSize;
      this.i18[this.tabIndex].pdfSize = this.editFormData.pdfSize;
      this.$emit("update-i18nDescs", this.i18);
    },
    // 上传多图
    multipleUpload(e) {
      this.editFormData.imageUrlList.push(e.linkUrl);
    },

    // 单张图片上传
    handleImgUpload(res) {
      this.editFormData.imageUrl = res.linkUrl;
      this.i18[this.tabIndex].imageUrl = this.editFormData.imageUrl;
      this.$emit("update-i18nDescs", this.i18);
    },
    handleClearImg() {
      this.$refs.productImgUpload.handleClaer();
    },
    handleRemove() {
      this.$refs.imgUpload.clearFiles();
      this.editFormData.imageUrl = "";
      this.i18[this.tabIndex].imageUrl = "";
      this.$emit("update-i18nDescs", this.i18);
    },
    handleimageUpload(content) {
      let form = new FormData();
      form.append("file", content.file);
      ApiService.uploadImgApi(form)
        .then((res) => {
          let result = res.data.result;
          this.editFormData.imageUrl = result.linkUrl;
          this.i18[this.tabIndex].imageUrl = result.linkUrl;
          this.$emit("update-i18nDescs", this.i18);
          this.handleUploadSuccess(content.file);
        })
        .catch((err) => {
          console.error("图片上传失败.\n", err);
        });
    },
    beforeAvatarUpload(file) {
      let limitSize = 1;
      let isFormat = file.type === "image/jpeg" || file.type === "image/png";
      let isBig = file.size / 1024 / 1024 < limitSize;

      // isFormat = true;
      if (!isFormat) {
        // this.showMsg("上传头像图片只能是 image/jpeg 或者 image/png 格式!");
        this.$message.warning("上传图片只能是 jpg / png 格式!");
        return false;
      }
      if (!isBig) {
        // this.showMsg(`上传头像图片大小不能超过 ${limitSize} MB!`);
        this.$message.warning(`上传图片大小不能超过 ${limitSize} MB!`);
        return false;
      }
      return isFormat && isBig;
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
      this.handleSave();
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
            _this.$message.error(
              `所上传的图片的像素是${this.width} * ${this.height}, 但要求的像素是${_this.pixLimit[0]} * ${_this.pixLimit[1]}`
            );
            this.imgValid = false;
            _this.editFormData.imageUrl = "";
            _this.i18[this.tabIndex].imageUrl = "";
            // _this.deleteUrl();
          } else {
            this.imgValid = true;
          }
        };
      };
      if (file) {
        reader.readAsDataURL(file);
      }
    },
    tabTrigger(index, action) {
      if (this.isDisable) {
        // APP问题 - 编辑页, 当选择 `关联` 时, 不能点击`关闭`
        return;
      }
      let el = document.querySelector(`[name=i18__close-icon--${index}]`);
      el.style.display = action === "leaf" ? "none" : "block";
    },
    // 下拉列表：输入文本, 筛选语言 | 每一次改变 下拉列表的选项时,也会调用这个方法
    filterAllLanguageList(query = "") {
      if (query !== "") {
        this.showAllLanguageList = this.allLanguageList.filter((item) => {
          let arr1 =
            item.language.toLowerCase().indexOf(query.toLowerCase()) > -1;
          let arr2 = item.name.toLowerCase().indexOf(query.toLowerCase()) > -1;
          return arr1 || arr2;
        });
      } else {
        this.showAllLanguageList = this.allLanguageList.map((item) =>
          Object.assign({}, item)
        );
      }
      this.checkLanguageListSelect();
    },
    focusAllLanguageList(evt) {
      let query = evt.target.value;
      if (this.allLanguageList.length < 1) {
        this.requestAllLanguages();
      } else if (query === "") {
        this.filterAllLanguageList("");
      }
    },
    // 下拉列表： 获取全部语言
    requestAllLanguages() {
      let obj = {};
      this.languageLoading = true;
      ApiService.allAppCodeListApi(obj, false)
        .then((res) => {
          let { resStatus, message, result } = res;
          if (resStatus !== 200) throwError(resStatus, message);
          if (!result) {
            this.allLanguageList = [];
            return;
          }
          let items = result;
          for (let i = 0; i < items.length; i++) {
            // 语言代码 如 cn
            items[i].value = items[i].language = items[i].code;
            // 语言是否选中
            items[i].select = false;
            for (let j = 0; j < this.i18.length; j++) {
              if (
                this.i18[j].language === items[i].language ||
                this.i18[j].name === items[i].name
              ) {
                items[i].select = true;
                break;
              }
            }
            items[i].title = "";
            items[i].androidLinkUrl = "";
            items[i].androidLinkPosition = "";
            items[i].iosLinkUrl = "";
            items[i].radioLabel = "";
            items[i].iosLinkPosition = "";
            items[i].imageUrlList = [];
            items[i].pdfUrl = "";
            items[i].fileName = "";
            items[i].pdfSize = "";
          }
          this.allLanguageList = items;
          this.showAllLanguageList = JSON.parse(JSON.stringify(items));
          this.languageLoading = false;
        })
        .catch((err) => {
          console.error(err);
          this.languageLoading = false;
        });
    },
    // 下拉列表：点击下拉列表的选项则触发下面的回调(若新值为true：选择添加哪一语言,添加至tabs)
    selectLanguage(item) {
      let i18 = this.i18;
      // 必须要有1个语言
      if (i18.length <= 1 && item.name === i18[0].name) return;
      item.select = !item.select;
      if (item.select) {
        // 表示：选择(添加)一个语言
        for (let i of this.allLanguageList) {
          if (i.name === item.name) {
            i.title = i.description = "";
            i18.push(Object.assign({}, i));
            break;
          }
        }
      } else {
        // 表示：取消选择一个语言
        for (let i = 0; i < i18.length; i++) {
          if (i18[i].name === item.name || i.language === item.language) {
            i18.splice(i, 1);
            break;
          }
        }
      }
      this.$emit("update-i18nDescs", i18);
    },
    // 下拉列表：改变默认语言
    changeDefaultLanguage(languageCode) {
      let i18 = this.i18;
      for (let i = 0; i < i18.length; i++) {
        if (i18[i].defaultLanguage) {
          i18[i].defaultLanguage = false;
          break;
        }
      }
      for (let i = 0; i < i18.length; i++) {
        if (i18[i].language === languageCode) {
          i18[i].defaultLanguage = true;
          break;
        }
      }
      this.$emit("update-i18nDescs", i18);
    },
    tinymceContentChange(val) {
      this.editFormData.description = val;
    },
    getDialogList() {
      this.dialogLanguages = JSON.parse(JSON.stringify(this.allLanguages));
      // 挑出已经添加过的语言
      for (let i = 0; i < this.i18.length; i++) {
        for (let j = 0; j < this.allLanguages.length; j++) {
          if (this.allLanguages[j].language == this.i18[i].language) {
            this.dialogLanguages[j].show = false;
            break;
          }
        }
      }
    },
    handleBlur(num) {
      this.handleSave();
    },
    handleSave() {
      this.i18[this.editFormData.index].title = this.editFormData.title;
      this.i18[this.editFormData.index].subtitle = this.editFormData.subtitle;
      this.i18[this.editFormData.index].title1 = this.editFormData.title1;
      this.i18[this.editFormData.index].subtitle1 = this.editFormData.subtitle1;
      this.i18[this.editFormData.index].textareaInput =
        this.editFormData.textareaInput;
      this.i18[this.editFormData.index].description =
        this.editFormData.description;
      this.i18[this.editFormData.index].textarea = this.editFormData.textarea;
      this.i18[this.editFormData.index].imageUrl = this.editFormData.imageUrl;
      this.i18[this.editFormData.index].imageUrlList =
        this.editFormData.imageUrlList;
      this.i18[this.editFormData.index].pdfUrl = this.editFormData.pdfUrl;
      this.i18[this.editFormData.index].fileName = this.editFormData.fileName;
      this.i18[this.editFormData.index].pdfSize = this.editFormData.pdfSize;
      this.i18[this.editFormData.index].androidLinkUrl =
        this.editFormData.androidLinkUrl;
      this.i18[this.editFormData.index].androidLinkPosition =
        this.editFormData.androidLinkPosition;
      this.i18[this.editFormData.index].iosLinkUrl =
        this.editFormData.iosLinkUrl;
      this.i18[this.editFormData.index].iosLinkPosition =
        this.editFormData.iosLinkPosition;
      this.i18[this.editFormData.index].radioLabel =
        this.editFormData.radioLabel;
      this.$emit("update-i18nDescs", this.i18);
    },
    // 点击顶部的 tabs 后
    handleClickTab(index, description) {
      this.tabIndex = index;
      this.editFormData.index = index;
      this.editFormData.title = this.i18[index].title;
      this.editFormData.subtitle = this.i18[index].subtitle;
      this.editFormData.title1 = this.i18[index].title1;
      this.editFormData.subtitle1 = this.i18[index].subtitle1;
      this.editFormData.textareaInput = this.i18[index].textareaInput;
      this.editFormData.description = this.i18[index] && this.i18[index].description || "";
      this.editFormData.textarea = this.i18[index].textarea;
      this.editFormData.imageUrl = this.i18[index].imageUrl;
      this.editFormData.imageUrlList = this.i18[index].imageUrlList;
      this.editFormData.pdfUrl = this.i18[index].pdfUrl;
      this.editFormData.fileName = this.i18[index].fileName;
      this.editFormData.pdfSize = this.i18[index].pdfSize;
      this.editFormData.androidLinkUrl = this.i18[index].androidLinkUrl;
      this.editFormData.androidLinkPosition =
        this.i18[index].androidLinkPosition;
      this.editFormData.iosLinkUrl = this.i18[index].iosLinkUrl;
      this.editFormData.iosLinkPosition = this.i18[index].iosLinkPosition;
      this.editFormData.radioLabel = this.i18[index].radioLabel;
    },
    // 删除行
    handleDelete(index, row) {
      if (this.i18.length <= 1) {
        this.$notify({
          type: "info",
          title: "温馨提示",
          message: "`国际化支持`至少需要选择一条记录",
          customClass: "my-el-notify",
        });
        return;
      }

      let tip =
        row.defaultLanguage === true
          ? "必须选择新的默认语言才可以删除当前语言!"
          : "是否确认删除配置语言?";
      this.$confirm(tip, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        showCancelButton: !row.defaultLanguage,
      }).then(() => {
        if (!row.defaultLanguage) {
          let i18 = JSON.parse(JSON.stringify(this.i18));
          i18.splice(index, 1);
          this.$emit("update-i18nDescs", i18);
          this.checkLanguageListSelect();
          // this.$message({ type: 'success', message: '删除成功!'});
          if (this.editFormData.index === index) {
            this.handleClickTab(0, this.i18[0].description);
          }
        }
      });
    },
    // 点击单选框
    handleRadioChange(index, row) {
      clearRadioSelect(this.i18);
      row.defaultLanguage = true;
      this.handleChange();
      function clearRadioSelect(i18) {
        for (let i = 0; i < i18.length; i++) {
          i18[i].defaultLanguage = false;
        }
      }
    },
    // 表格的选择事件
    handleSelectionChange(val, row) {
      this.$refs.internationalTable.clearSelection();
      this.$refs.internationalTable.toggleRowSelection(row);
    },
    // 输入描述
    handleChange() {
      this.$emit("update-i18nDescs", this.i18);
    },
    // 新增一种语言(弹框里的确认)
    addLanguage(index, row) {
      for (let i of this.dialogLanguages) {
        try {
          if (i.select) {
            let obj = {
              defaultLanguage: false,
              description: "",
              language: i.language,
              name: i.name,
            };
            this.i18.push(obj);
          }
        } catch (err) {
          console.error("Error!\n国际化支持组件(2)添加新纪录时发生错误", err);
        }
      }
      this.$emit("update-i18nDescs", this.i18);
    },
    // 从编辑弹框中添加一行到语言中
    addRow(index, row) {
      row.select = true;
      row.show = false;
      let obj = {
        defaultLanguage: false,
        description: "",
        language: row.language,
        name: row.name,
      };
      let i18 = JSON.parse(JSON.stringify(this.i18));
      i18.push(obj);
      this.$emit("update-i18nDescs", i18);
    },
    // 从语言中移除一行
    deleteRow(index, row) {
      let i18 = JSON.parse(JSON.stringify(this.i18));
      if (i18.length <= 1) {
        this.$notify({
          type: "info",
          title: "温馨提示",
          message: "`国际化支持`至少需要选择一条记录",
          customClass: "my-el-notify",
        });
        return;
      }

      row.select = false;
      row.show = true;

      for (let i = 0; i < i18.length; i++) {
        if (i18[i].language === row.language || i18[i].name === row.name) {
          i18.splice(i, 1);
          break;
        }
      }
      this.$emit("update-i18nDescs", i18);
    },
    // 是否展示蓝色上标(判断是否有未填写的项)
    hasBlueStar(item) {
      if (this.isTitle && !item.title) {
        return false;
      }
      if (this.isDescription && !item.description) {
        return false;
      }
      return true;
    },
    // 通过比对i18，校对下拉列表的select是否选择
    checkLanguageListSelect() {
      for (let i of this.showAllLanguageList) {
        for (let j of this.i18) {
          if (i.name === j.name || i.language === j.language) {
            i.select = true;
            break;
          } else {
            i.select = false;
          }
        }
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.international-support2 {
  margin-bottom: 20px;

  .tabs {
    .head {
      display: flex;
      flex-flow: row nowrap;
      justify-content: flex-start;
      background-color: #fafafa;
      border: 1px solid #e8e8e8;
      border-radius: 6px;
      width: 97.2%;
      min-height: 56px;
      padding-left: 10px;

      .scroll-box {
        height: 30px;
        width: 30px;
        transform: translate(0, 13px);
        display: flex;
        justify-content: center;
        align-items: center;
        color: #ccc;
        font-size: 32px;
        opacity: 0;
        transition: opacity 0.5s ease;

        &:hover {
          opacity: 0.5;
        }
      }

      .button-list {
        flex-grow: 1;
        line-height: 40px;
        overflow-y: hidden;
        overflow-x: auto;
        display: flex;
        flex-flow: row wrap;

        &::-webkit-scrollbar {
          width: 10px;
        }

        &::-webkit-scrollbar-thumb {
          height: 0px;
          background: transparent;
        }

        button {
          min-width: 100px;
          border-radius: 0;
          padding: 0;
          height: 56px;

          &:first-child {
            margin-left: 10px;
          }

          .language {
            display: flex;
            height: 56px;
            line-height: 56px;

            .star {
              color: blue;
              font-weight: 700;
              font-size: 14px;
            }

            .hide {
              opacity: 0;
            }
          }

          &.isActive {
            border-bottom: 1px solid red;
          }

          &:hover {
            background: rgba(200, 200, 200, 0.2);
          }

          // `默认`标识
          .default {
            color: #888;
            font-size: 12px;
          }

          // `关闭`按钮
          .close-icon {
            display: none;
            margin-left: 4px;

            &:hover {
              color: red;
            }
          }
        }
      }

      .all-languages {
        min-width: 200px;
        width: 200px;
        height: 32px;
        margin-left: 20px;
        transform: translate(-10px, 8px);
        display: flex;
        justify-content: flex-end;
      }
    }

    .content {
      margin-top: 20px;
      height: auto;
      width: 100%;

      .editform-label {
        width: calc(98% - 120px) !important;
      }

      .inital-area {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 98%;
        height: 700px;
        border-radius: 8px;
        color: #888;
        background-color: #efefef;

        div:hover {
          color: #f97828;
        }
      }
    }
  }

  // 禁用组件
  .isDisable {
    pointer-events: none;
    filter: grayscale(100%);

    &:before {
      content: '';
      position: absolute;
      bottom: 0;
      top: 0;
      left: 0;
      right: 10;
      background: rgba(0, 0, 0, 0.1);
      height: 100%;
      z-index: 1000;
    }
  }
}

::v-deep .avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

::v-deep .el-upload__tip {
  margin-top: -2px;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

::v-deep .el-upload:hover {
  .el-upload-list__item-actions {
    display: block;
  }
}

.el-upload-list__item-actions {
  display: none;
  width: 80px;
  height: 80px;
  background: rgba(0, 0, 0, 0.5);
  position: absolute;
  z-index: 99;

  .delete {
    font-size: 18px;
    height: 80px;
    color: #fff;
    line-height: 80px;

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
  width: 80px;
  height: 80px;
  display: block;
}

.osItem {
  display: flex;

  .osName {
    width: 80px;
    font-weight: bold;
  }

  .urlBox {
    flex: 1;
  }
}

.prevent-click {
  pointer-events: none;
}
::v-deep .head{
  background: #b9b0b0 !important;
}
::v-deep .el-input__count{
    background: #494040;
}
</style>



// WEBPACK FOOTER //
// src/components/business/InternationalSupport.vue