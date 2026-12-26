<template>
  <div class="panel">
    <el-col :span="24">
      <div class="panel-content">
        <span class="panel-title" style="margin-right:20px;">{{$t('panelFolder.sfqybj')}}</span>
        <el-radio @change="changeShow" v-model="backgroundConfig.show" :label="1">{{$t('panelFolder.shi')}}</el-radio>
        <el-radio @change="changeShow" v-model="backgroundConfig.show" :label="0">{{$t('panelFolder.fou')}}</el-radio>
      </div>
    </el-col>
    <el-col :span="24" v-if="backgroundConfig.show">
      <div class="panel-title">{{$t('panelFolder.bjlx')}}</div>
      <div class="panel-content">
        <el-select clearable v-model="backgroundConfig.bgType" @change="bgTypeChange" style="width: 100%">
          <el-option :label="$t('panelFolder.csbj')" :value="0"></el-option>
          <el-option :label="$t('panelFolder.ttbj')" :value="1"></el-option>
          <el-option :label="$t('panelFolder.rcrlbj')" :value="2"></el-option>
          <el-option :label="$t('panelFolder.zxbj')" :value="3" v-if="project.watchInfo.projectType == 3"></el-option>
          <!-- <el-option :label="$t('panelFolder.gifbj')" :value="4" v-if="project.watchInfo.projectType == 3"></el-option> -->
        </el-select>
      </div>
    </el-col>
    <template v-if="project.watchInfo.projectType == 3 && backgroundConfig.show && backgroundConfig.bgType">
      <el-col :span="24">
        <div class="panel-title">{{$t('panelFolder.zuobiao')}}</div>
      </el-col>
      <el-col :span="12" style="margin-bottom:10px;">
        <div class="panel-content">
          <div class="items-label">
            <span>x</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="backgroundConfig.x" @change="changeStore()" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12" style="margin-bottom:10px;">
        <div class="panel-content">
          <div class="items-label">
            <span>y</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="backgroundConfig.y" @change="changeStore()" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-content">
          <div class="items-label">
            <span>w</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="backgroundConfig.w" @change="changeStore('editWOrH')" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="panel-content">
          <div class="items-label">
            <span>h</span>
          </div>
          <div class="items-value">
            <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="backgroundConfig.h" @change="changeStore('editWOrH')" @focus="onInput()" @blur="onBlur()" />
            <span class="unit">px</span>
          </div>
        </div>
      </el-col>
    </template>
    <el-col :span="24" v-if="project.watchInfo.projectType == 3">
      <div class="panel-title">{{$t('panelFolder.btmd')}}</div>
      <div class="panel-content" style="height:50px;">
        <el-slider :max="100" v-model="backgroundConfig.opa" @change="changeStore" style="margin:0 20px;" :marks="marks"></el-slider>
      </div>
    </el-col>
    <el-col :span="24" v-if="backgroundConfig.bgType == 3 || backgroundConfig.bgType == 4">
      <div class="panel-title">{{$t('panelFolder.bfms')}}</div>
      <div class="panel-content">
        <el-select clearable v-model="backgroundConfig.mode" @change="changeStore" style="width: 100%">
          <el-option :label="$t('panelFolder.xhms')" :value="0"></el-option>
          <el-option :label="$t('panelFolder.dcms')" :value="1"></el-option>
          <el-option :label="$t('panelFolder.jhms')" :value="2" v-if="backgroundConfig.bgType == 3"></el-option>
        </el-select>
      </div>
    </el-col>
    <el-col :span="24" v-if="backgroundConfig.bgType == 3 || backgroundConfig.bgType == 4">
      <div class="panel-title">{{$t('panelFolder.bfjg')}}</div>
      <div class="panel-content">
        <el-input oninput="value=value.replace(/[^\d]/g,'')" v-model="backgroundConfig.freq" @change="changeStore()" />
      </div>
    </el-col>
    <el-col :span="24" v-if="backgroundConfig.bgType === 0">
      <div class="panel-title">{{$t('panelFolder.bjys')}}</div>
      <div class="panel-content">
        <HtColor :selectValue="backgroundConfig.bgcolor" @change="changeColor" />
      </div>
    </el-col>
    <el-col :span="24" v-show="[1,3,4].includes(backgroundConfig.bgType)">
      <div class="panel-title">{{$t('panelFolder.bjt')}}</div>
      <div class="panel-content">
        <!-- <el-upload v-show="!backgroundConfig.imgs.length" ref="refs_background" drag action="upload" :auto-upload="false"
          :on-change="(file) => handelChange(file, 'background')" :show-file-list="false" style="height: 100px" accept=".jpeg,.jpg,.png,.bmp">
          <i class="el-icon-upload"></i>
          <div class="el-upload__text">
            <span style="color: #fff">{{$t('panelFolder.djsc')}}</span> /
            <span>{{$t('panelFolder.htddcqy')}}</span>
          </div>
        </el-upload>
        <div v-if="backgroundConfig.imgs.length">
          <div class="upload-file-item-single" v-for="(file, index) in backgroundConfig.imgs" :key="index">
            <div class="img">
              <img :src="$store.state.files[file.srcKey]" alt="" />
            </div>
            <div class="img-detail">
              <div class="img-detail_name">{{ file.name }}</div>
              <div class="img-detail_size">{{$t('panelFolder.wenjaindaxiao')}}：{{ file.formatSize }}</div>
              <div class="img-detail_date">{{$t('panelFolder.shangchuanriqi')}}：{{ file.date }}</div>
              <div class="img-detail_btn">
                <span @click="reUpload('background')">{{$t('panelFolder.chongxinshangchuan')}}</span>
                <span @click="deleteFile('background')">{{$t('panelFolder.shanchu')}}</span>
              </div>
            </div>
          </div>
        </div> -->
        <el-upload
          v-show="(!backgroundConfig.imgs.length && [1,4].includes(backgroundConfig.bgType)) || ([3].includes(backgroundConfig.bgType) && backgroundConfig.imgs.length < backgroundConfig.limit)"
          ref="refs_background" drag action="upload" :multiple="backgroundConfig.limit > 1" :auto-upload="false" :on-change="(file) => handelChange(file, 'background')"
          :show-file-list="false" style="height: 100px" accept=".jpeg,.jpg,.png,.bmp,.gif">
          <i class="el-icon-upload"></i>
          <div class="el-upload__text">
            <span style="color: #fff">{{$t('htupload.djsc')}}</span> / <span>{{$t('htupload.htddcqy')}}</span>
            <div v-if="this.backgroundConfig.imgs.length > 0 && this.backgroundConfig.imgs.length != this.backgroundConfig.limit && backgroundConfig.limit != 1000"
              class="uoload-tips">
              {{$t('htupload.qjxscsc',{num:backgroundConfig.limit - backgroundConfig.imgs.length})}}
            </div>
          </div>
        </el-upload>
        <div class="upload-file-list" :class="{ more: backgroundConfig.limit != 1 }" v-if="backgroundConfig.imgs.length">
          <template v-if="backgroundConfig.limit == 1">
            <div class="upload-file-item-single" v-for="(file, index) in backgroundConfig.imgs" :key="index">
              <div class="img">
                <img :src="$store.state.files[file.srcKey]" alt="" />
              </div>
              <div class="img-detail">
                <div class="img-detail_name">{{ file.name }}</div>
                <div class="img-detail_size">{{$t('htupload.wenjiandaxiao')}}：{{ file.formatSize }}</div>
                <div class="img-detail_date">{{$t('htupload.scrq')}}：{{ file.date }}</div>
                <div class="img-detail_btn">
                  <span @click.stop="reUpload('background')">{{$t('htupload.cxsc')}}</span>
                  <span @click.stop="deleteFile('background')">{{$t('htupload.sc')}}</span>
                </div>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="upload-file-item-more" v-for="(file, index) in backgroundConfig.imgs" :key="index" draggable="true" @dragstart="handleDragStart($event, file)"
              @dragover.prevent="handleDragOver($event, file)" @dragenter="handleDragEnter($event, file)" @dragend="handleDragEnd($event, file)">
              <div class="img">
                <img :src="$store.state.files[file.srcKey]" alt="" />
              </div>
              <div class="img-detail_name">{{ file.name }}</div>
              <div class="img-detail_btn" @click.stop="deleteFile('background',file)">{{$t('htupload.sc')}}</div>
              <div class="img-detail_size">{{$t('htupload.wenjiandaxiao')}}：{{ file.formatSize }}</div>
            </div>
          </template>
        </div>
        <el-button size="mini" @click.stop="reUploadAll('background')" type="primary" style="margin-top: 10px" v-if="
        (backgroundConfig.limit == backgroundConfig.imgs.length && backgroundConfig.limit > 1) ||
        (backgroundConfig.imgs.length && backgroundConfig.limit == 1000)
      ">{{$t('htupload.cxsc')}}
        </el-button>
        <el-button size="mini" @click.stop="removeAll('background')" type="text" style="color: #fff; font-size: 14px; margin-top: 10px" v-if="
        (backgroundConfig.imgs.length > 1 && backgroundConfig.limit > 1) || (backgroundConfig.imgs.length && backgroundConfig.limit == 1000)
      ">{{$t('htupload.yjianshanchu')}}
        </el-button>
      </div>
    </el-col>
    <el-col :span="24" v-show="backgroundConfig.bgType == 2">
      <div v-for="(item, i) in backgroundConfig.sunswitch" :key="i">
        <div class="panel-title">{{ item.name }}</div>
        <div class="panel-content">
          <el-upload v-show="!item.imgs.length" :ref="'refs_sunswitch' + i" drag action="upload" :auto-upload="false"
            :on-change="(file) => handelChange(file, 'sunswitch', i)" :show-file-list="false" style="height: 100px" accept=".jpeg,.jpg,.png,.bmp">
            <i class="el-icon-upload"></i>
            <div class="el-upload__text">
              <span style="color: #fff">{{$t('panelFolder.djsc')}}</span> /
              <span>{{$t('panelFolder.htddcqy')}}</span>
            </div>
          </el-upload>
          <div v-if="item.imgs.length">
            <div class="upload-file-item-single" @click="addActive(i)" :class="{ 'activeStyle': item.active }" v-for="(file, index) in item.imgs" :key="index">
              <div class="img">
                <img :src="$store.state.files[file.srcKey]" alt="" />
              </div>
              <div class="img-detail">
                <div class="img-detail_name">{{ file.name }}</div>
                <div class="img-detail_size">
                  {{$t('panelFolder.wenjaindaxiao')}}：{{ file.formatSize }}
                </div>
                <div class="img-detail_date">{{$t('panelFolder.shangchuanriqi')}}：{{ file.date }}</div>
                <div class="img-detail_btn">
                  <span @click="reUpload('sunswitch' + i)">{{$t('panelFolder.chongxinshangchuan')}}</span>
                  <span @click="deleteFile('sunswitch' + i, i)">{{$t('panelFolder.shanchu')}}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </el-col>
    <el-col :span="24">
      <div class="panel-title">{{$t('panelFolder.yulantu')}}</div>
      <div class="panel-content">
        <el-upload v-show="!previewConfig" ref="refs_preview" drag action="upload" :auto-upload="false" :on-change="(file) => handelChange(file, 'preview')"
          :show-file-list="false" style="height: 100px" accept=".jpeg,.jpg,.png,.bmp">
          <i class="el-icon-upload"></i>
          <div class="el-upload__text">
            <span style="color: #fff">{{$t('panelFolder.djsc')}}</span> /
            <span>{{$t('panelFolder.htddcqy')}}</span>
          </div>
        </el-upload>
        <div v-if="previewConfig">
          <div class="upload-file-item-single" v-for="(file, index) in [previewConfig]" :key="index">
            <div class="img">
              <img :src="$store.state.files[file.srcKey]" alt="" />
            </div>
            <div class="img-detail">
              <div class="img-detail_name">{{ file.name }}</div>
              <div class="img-detail_size">{{$t('panelFolder.wenjaindaxiao')}}：{{ file.formatSize }}</div>
              <div class="img-detail_date">{{$t('panelFolder.shangchuanriqi')}}：{{ file.date }}</div>
              <div class="img-detail_btn">
                <span @click="reUpload('preview')">{{$t('panelFolder.chongxinshangchuan')}}</span>
                <span @click="deleteFile('preview')">{{$t('panelFolder.shanchu')}}</span>
              </div>
            </div>
            <div style="
                position: absolute;
                top: 120px;
                text-align: center;
                width: 100%;
              ">
              <img style="width: 100%" :src="$store.state.files[file.srcKey]" alt="" />
            </div>
          </div>
        </div>
      </div>
    </el-col>
    <el-dialog :title="$t('panelFolder.jiequtupian')" :visible.sync="dialogVisible" width="80%" @close="closeDialog">
      <Cropper v-if="imageData" :imageData="imageData" @change="handelCropperImage" />
    </el-dialog>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
import ResourceService from "@/service/ResourceService";
import HtColor from "@/components/common/HtColor";
import HtUpload from "@/components/common/HtUpload";
import Cropper from "@/components/Cropper.vue";
export default {
  name: "BackgroundPanel",
  components: { HtColor, HtUpload, Cropper },
  data() {
    return {
      dialogVisible: false,
      bgTypeIndex: 0,
      imageData: null,
      nums: 0,
      backgroundConfig: {
        limit: 1,
        bgcolor: null,
        bgType: 1,
        show: 1,
        x: 0,
        y: 0,
        w: 0,
        h: 0,
        imgs: [],
        sunswitchImgs: [],
        sunswitch: [
          {
            name: this.$t("panelFolder.beijingturichu"),
            type: "sunrise",
            show: true,
            active: null,
            config: {
              x: 0,
              y: 0,
              w: 0,
              h: 0,
              font: "sunswitch",
              align: "left",
              fgcolor: "#fff",
              content: "icon",
            },
            imgs: [],
          },
          {
            name: this.$t("panelFolder.beijingturiluo"),
            type: "sunset",
            show: true,
            active: null,
            config: {
              x: 0,
              y: 0,
              w: 0,
              h: 0,
              font: "sunswitch",
              align: "left",
              fgcolor: "#fff",
              content: "icon",
            },
            imgs: [],
          },
        ],
        opa:100,
      },
      previewConfig: null,
      marks: {
        0: {
          style: {
            color: "#fff",
          },
          label: this.$createElement("strong", "0"),
        },
        100: {
          style: {
            color: "#fff",
          },
          label: this.$createElement("strong", "100"),
        },
      },
    };
  },
  props: {
    panelSetting: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  computed: {
    project() {
      return this.$store.state.project;
    },
    setting() {
      return this.$store.state.setting;
    },
  },
  watch: {
    project(val) {
      if (val.bkg) {
        this.backgroundConfig = val.bkg;
        if (!this.backgroundConfig) {
          this.backgroundConfig = {};
        }
        if (!this.backgroundConfig.w || this.backgroundConfig.w == 0) {
          this.backgroundConfig.w = val.watchInfo.resolutionRatioWide;
          this.backgroundConfig.h = val.watchInfo.resolutionRatioHigh;
        }
        this.nums = this.backgroundConfig.imgs.length;
        if (!val.bkg.sunswitch) {
          this.$set(this.backgroundConfig, "sunswitch", [
            {
              name: this.$t("panelFolder.beijingturichu"),
              type: "sunrise",
              show: true,
              active: null,
              config: {
                x: 0,
                y: 0,
                w: 0,
                h: 0,
                font: "sunswitch",
                align: "left",
                fgcolor: "0xFFFFFFFF",
                content: "icon",
                opa:100,
              },
              imgs: [],
            },
            {
              name: this.$t("panelFolder.beijingturiluo"),
              type: "sunset",
              show: true,
              active: null,
              config: {
                x: 0,
                y: 0,
                w: 0,
                h: 0,
                font: "sunswitch",
                align: "left",
                fgcolor: "0xFFFFFFFF",
                content: "icon",
                opa:100,
              },
              imgs: [],
            },
          ]);
        }
      }
      this.previewConfig = val.previewImg;
    },
    "$store.state.user.language"() {
      if (this.backgroundConfig.sunswitch) {
        this.backgroundConfig.sunswitch[0].name = this.$t(
          "panelFolder.beijingturichu"
        );
        this.backgroundConfig.sunswitch[1].name = this.$t(
          "panelFolder.beijingturiluo"
        );
      } else {
        this.$set(this.backgroundConfig, "sunswitch", [
          {
            name: this.$t("panelFolder.beijingturichu"),
            type: "sunrise",
            show: true,
            active: null,
            config: {
              x: 0,
              y: 0,
              w: 0,
              h: 0,
              font: "sunswitch",
              align: "left",
              fgcolor: "0xFFFFFFFF",
              content: "icon",
              opa:100,
            },
            imgs: [],
          },
          {
            name: this.$t("panelFolder.beijingturiluo"),
            type: "sunset",
            show: true,
            active: null,
            config: {
              x: 0,
              y: 0,
              w: 0,
              h: 0,
              font: "sunswitch",
              align: "left",
              fgcolor: "0xFFFFFFFF",
              content: "icon",
              opa:100,
            },
            imgs: [],
          },
        ]);
      }
    },
  },
  created() {
    this.init();
  },
  methods: {
    bgTypeChange(val) {
      if (val == 1) {
        this.$set(this.backgroundConfig, "limit", 1);
      } else if (val == 3) {
        this.$set(this.backgroundConfig, "limit", 10);
      } else if (val == 4) {
        this.$set(this.backgroundConfig, "limit", 1);
      }
      if (val != 0) {
        this.backgroundConfig.bgcolor = "";
      }
      this.$set(this.backgroundConfig, "imgs", []);
      this.changeStore("bgType");
    },
    addActive(index) {
      this.backgroundConfig.sunswitch.forEach((item, i) => {
        item.active = false;
        if (i == index) {
          item.active = true;
        }
      });
      this.changeStore({
        bkg: this.backgroundConfig,
      });
    },
    closeDialog() {
      let self = this;
      this.dialogVisible = false;
      this.nums -= 1;
      if (this.backgroundConfig.bgType == 2) {
        self.$nextTick(() => {
          self.$refs["refs_sunswitch" + self.bgTypeIndex][0].clearFiles();
        });
      } else {
        self.$nextTick(() => {
          self.$refs.refs_background.clearFiles();
        });
      }
    },
    removeAll(type) {
      this.$refs["refs_" + type].clearFiles();
      this.backgroundConfig.imgs = [];
      this.nums = 0;
      this.changeStore();
    },
    // 从重新传
    reUploadAll(type) {
      this.$refs["refs_" + type].clearFiles();
      this.backgroundConfig.imgs = [];
      this.$refs["refs_" + type].$refs["upload-inner"].handleClick();
      this.nums = 0;
      this.changeStore();
    },
    reUpload(type) {
      if (type.includes("sunswitch")) {
        this.$refs["refs_" + type][0].clearFiles();
        this.$refs["refs_" + type][0].$refs["upload-inner"].handleClick();
      } else {
        this.$refs["refs_" + type].clearFiles();
        this.$refs["refs_" + type].$refs["upload-inner"].handleClick();
      }
    },
    deleteFile(type, fileOrIndex) {
      if (type.includes("sunswitch")) {
        this.$refs["refs_" + type][0].clearFiles();
      } else {
        this.$refs["refs_" + type].clearFiles();
      }
      if (type == "background" && this.backgroundConfig.bgcolor) {
        ResourceService.drawBkgImageToImageResult(
          this.project.watchInfo.resolutionRatioWide,
          this.project.watchInfo.resolutionRatioHigh
        ).then((res) => {
          const _key = "files" + this.$store.state.files.index;
          this.$store.dispatch("addFiles", { [_key]: res.base64 });
          delete res.base64;
          const data = {
            ...res,
            srcKey: _key,
            id: _key,
          };
          this.$store.dispatch("setBgFiles", { ...data });
          if (type == "background") {
            this.backgroundConfig.imgs = [];
            this.changeStore({
              bkg: this.backgroundConfig,
            });
          } else {
            this.previewConfig = null;
            this.changeStore({
              previewImg: this.previewConfig,
            });
          }
        });
      } else {
        if (type == "background") {
          if (this.bgType != 3) {
            this.$refs["refs_" + type].clearFiles();
            this.backgroundConfig.imgs = [];
            this.changeStore({
              bkg: this.backgroundConfig,
            });
            this.nums -= 1;
          } else {
            this.$refs["refs_" + type].clearFiles();
            this.backgroundConfig.imgs = this.backgroundConfig.imgs.filter(
              (el) => el.id != fileOrIndex.id
            );
            this.nums -= 1;
            this.changeStore({
              bkg: this.backgroundConfig,
            });
          }
        } else if (type.includes("sunswitch")) {
          this.backgroundConfig.sunswitch[fileOrIndex].imgs = [];
          this.backgroundConfig.sunswitchImgs =
            this.backgroundConfig.sunswitch.map((item) => item.imgs[0]);
          this.changeStore({
            bkg: this.backgroundConfig,
          });
        } else {
          this.previewConfig = null;
          this.changeStore({
            previewImg: this.previewConfig,
          });
        }
      }
    },
    handelChange(file, type, bgTypeIndex) {
      this.bgTypeIndex = bgTypeIndex;
      if (type == "background") {
        this.$store.dispatch("setBgFiles", {});
      }
      let fileType = "";
      if (file.raw.type.indexOf("png") > -1) {
        fileType = "png";
      } else if (file.raw.type.indexOf("gif") > -1) {
        fileType = "gif";
      } else if (file.raw.type.indexOf("jpg") > -1) {
        fileType = "jpg";
      } else if (file.raw.type.indexOf("jpeg") > -1) {
        fileType = "jpeg";
      } else {
        fileType = "bmp";
      }
      if (type == "background") {
        if (this.nums == this.backgroundConfig.limit) {
          this.$message(
            this.$t("settingPanel.zdznscnzt", {
              num: this.backgroundConfig.limit,
            })
          );
          return;
        }
        this.nums += 1;
      }

      if (file.raw.type == "jpeg" || file.raw.type == "jpg") {
        ResourceService.imageFileToYuv420JpgImageResult(
          file.raw,
          file.raw.type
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
      } else {
        ResourceService.imageFileToBmpImageResult(file.raw, fileType).then(
          (res) => {
            let data = res;
            if (
              (type == "background" || type == "sunswitch") &&
              (res.width > this.project.watchInfo.resolutionRatioWide ||
                res.height > this.project.watchInfo.resolutionRatioHigh)
            ) {
              this.dialogVisible = true;
              this.imageData = JSON.parse(
                JSON.stringify({
                  res: data,
                  file: file,
                })
              );
            } else {
              this.handelImage(data, type, bgTypeIndex);
            }
          }
        );
      }
    },
    handelCropperImage(data) {
      if (this.backgroundConfig.bgType == 2) {
        this.handelImage(data.res, "sunswitch", this.bgTypeIndex);
      } else {
        this.handelImage(data.res, "background");
      }
    },
    handelImage(data, type, bgTypeIndex) {
      this.dialogVisible = false;
      const _key = "files" + this.$store.state.files.index;
      this.$store.dispatch("addFiles", { [_key]: data.base64 });

      delete data.base64;

      if (type == "background") {
        if ([1, 4].includes(this.backgroundConfig.bgType)) {
          this.backgroundConfig.imgs = [
            {
              ...data,
              srcKey: _key,
              id: _key,
              formatSize: (data.size / 1024).toFixed(2) + "KB",
            },
          ];
          this.changeStore({
            bkg: this.backgroundConfig,
          });
        } else if (this.backgroundConfig.bgType == 3) {
          this.backgroundConfig.imgs.push({
            ...data,
            srcKey: _key,
            id: _key,
            formatSize: (data.size / 1024).toFixed(2) + "KB",
          });
          if (this.backgroundConfig.imgs.length > 0) {
            this.backgroundConfig.imgs.sort((f1, f2) => {
              let name1 = f1.name.substring(0, f1.name.lastIndexOf("."));
              let name2 = f2.name.substring(0, f2.name.lastIndexOf("."));
              if (!isNaN(Number(name1)) && !isNaN(Number(name2))) {
                name1 = Number(name1);
                name1 = Number(name1);
              }
              if (name1 < name2) {
                return -1;
              } else if (name1 > name2) {
                return 1;
              } else {
                return 0;
              }
            });
          }
          this.changeStore({
            bkg: this.backgroundConfig,
          });
        }
      } else if (type == "sunswitch") {
        this.backgroundConfig.sunswitch[bgTypeIndex].config.w =
          this.project.watchInfo.resolutionRatioWide;
        this.backgroundConfig.sunswitch[bgTypeIndex].config.h =
          this.project.watchInfo.resolutionRatioHigh;
        this.backgroundConfig.sunswitch[bgTypeIndex].imgs = [
          {
            ...data,
            name:
              bgTypeIndex == 0
                ? "en_sunrise." + data.name.split(".")[1]
                : "en_sunset." + data.name.split(".")[1],
            srcKey: _key,
            id: _key,
            formatSize: (data.size / 1024).toFixed(2) + "KB",
          },
        ];
        this.backgroundConfig.sunswitchImgs =
          this.backgroundConfig.sunswitch.map((item) => item.imgs[0]);
        this.changeStore({
          bkg: this.backgroundConfig,
        });
      } else {
        this.previewConfig = {
          ...data,
          srcKey: _key,
          id: _key,
          formatSize: (data.size / 1024).toFixed(2) + "KB",
        };
        this.changeStore({
          previewImg: this.previewConfig,
        });
      }
    },
    changeShow() {
      if (this.backgroundConfig.show) {
        this.$set(this.backgroundConfig, "x", 0);
        this.$set(this.backgroundConfig, "y", 0);
        this.$set(this.backgroundConfig, "w", this.project.watchInfo.resolutionRatioWide);
        this.$set(this.backgroundConfig, "h", this.project.watchInfo.resolutionRatioHigh);
      }
      this.changeStore({
        bkg: this.backgroundConfig,
      });
    },
    changeColor(color) {
      this.backgroundConfig.bgcolor = color;
      if (!color) {
        this.$store.dispatch("setBgFiles", {});
      }
      // 特殊处理 => 如果选择背景颜色需要生成一张纯色图
      if (
        this.backgroundConfig.show &&
        this.backgroundConfig.bgcolor &&
        !Object.keys(this.$store.state.bgFiles).length
      ) {
        ResourceService.drawBkgImageToImageResult(
          this.project.watchInfo.resolutionRatioWide,
          this.project.watchInfo.resolutionRatioHigh
        ).then((res) => {
          const _key = "files" + this.$store.state.files.index;
          this.$store.dispatch("addFiles", { [_key]: res.base64 });
          delete res.base64;
          const data = {
            ...res,
            srcKey: _key,
            id: _key,
          };
          this.$store.dispatch("setBgFiles", { ...data });
          this.changeStore({
            bkg: this.backgroundConfig,
          });
        });
      } else {
        this.changeStore({
          bkg: this.backgroundConfig,
        });
      }
    },
    init() {
      if (this.project.bkg) {
        this.backgroundConfig = this.project.bkg;
        if (!this.backgroundConfig.w) {
          this.backgroundConfig.w = this.project.watchInfo.resolutionRatioWide;
          this.backgroundConfig.h = this.project.watchInfo.resolutionRatioHigh;
        }
        if (!this.project.bkg.sunswitch) {
          this.$set(this.backgroundConfig, "sunswitch", [
            {
              name: this.$t("panelFolder.beijingturichu"),
              type: "sunrise",
              show: true,
              active: null,
              config: {
                x: 0,
                y: 0,
                w: 0,
                h: 0,
                font: "sunswitch",
                align: "left",
                fgcolor: "0xFFFFFFFF",
                content: "icon",
              },
              imgs: [],
            },
            {
              name: this.$t("panelFolder.beijingturiluo"),
              type: "sunset",
              show: true,
              active: null,
              config: {
                x: 0,
                y: 0,
                w: 0,
                h: 0,
                font: "sunswitch",
                align: "left",
                fgcolor: "0xFFFFFFFF",
                content: "icon",
              },
              imgs: [],
            },
          ]);
        }
      }
      this.previewConfig = this.project.previewImg;
    },
    changeStore(params) {
      // 思澈项目背景可以设置whxy，所以需要设定最大范围
      if (this.project.watchInfo.projectType != 3) {
        this.backgroundConfig.w = this.project.watchInfo.resolutionRatioWide;
        this.backgroundConfig.h = this.project.watchInfo.resolutionRatioHigh;
      } else {
        this.backgroundConfig.x =
          this.backgroundConfig.x >
          this.project.watchInfo.resolutionRatioWide - this.backgroundConfig.w
            ? this.project.watchInfo.resolutionRatioWide -
              this.backgroundConfig.w
            : this.backgroundConfig.x < 0
            ? 0
            : this.backgroundConfig.x;
        this.backgroundConfig.y =
          this.backgroundConfig.y >
          this.project.watchInfo.resolutionRatioHigh - this.backgroundConfig.h
            ? this.project.watchInfo.resolutionRatioHigh -
              this.backgroundConfig.h
            : this.backgroundConfig.y < 0
            ? 0
            : this.backgroundConfig.y;
      }
      if (params == "bgType") {
        if (this.backgroundConfig.bgType == 1) {
          this.backgroundConfig.limit = 1;
        } else if (this.backgroundConfig.bgType == 3) {
          this.backgroundConfig.limit = 10;
        }
      } else {
        this.$store.dispatch("createProject", params);
      }

      this.$store.dispatch("createProject", {
        resSize: UIService.countZipSize(this.$store.state),
      });
      this.$store.dispatch("setHistory", this.$store.state);
    },
    onInput() {
      this.$store.dispatch("setKeyboard", false);
    },
    onBlur() {
      this.$store.dispatch("setKeyboard", true);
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
      const newItems = [...this.backgroundConfig.imgs];
      const src = newItems.indexOf(this.dragging);
      const dst = newItems.indexOf(item);

      newItems.splice(dst, 0, ...newItems.splice(src, 1));

      this.backgroundConfig.imgs = newItems;
    },
  },
};
</script>

<style lang="scss" scoped>
.panel {
  position: absolute;
  top: 35px;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: auto;
  .panel-title {
    line-height: 40px;
    font-size: 14px;
    color: #cccccc;
  }
  .panel-content {
    margin-bottom: 10px;
    position: relative;
    // overflow: hidden;
    .items-label {
      width: 30px;
      line-height: 30px;
      text-align: center;
      float: left;
      font-size: 14px;
      color: #666;
    }
    .items-value {
      float: left;
      width: calc(100% - 30px);
      ::v-deep .el-input__inner {
        padding: 0 25px 0 5px;
      }
    }
    .unit {
      position: absolute;
      right: 10px;
      top: 8px;
      color: #666;
    }
  }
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

.more {
  background: #353535;
  border-radius: 5.58px;
  border: 1px dashed #666666;
}

.upload-file-item-single {
  cursor: pointer;
  background: #353535;
  border: 1px dashed #666666;
  border-radius: 4px;
  width: 100%;
  color: #666;
  line-height: 1.5;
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
.activeStyle {
  cursor: pointer;
  border: 1px dashed #409eff !important;
}
</style>



// WEBPACK FOOTER //
// src/components/Panel/BackgroundPanel.vue