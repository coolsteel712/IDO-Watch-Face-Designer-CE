<template>
  <div class="setting-panel" id="setting">
    <div class="setting project-info">
      <div class="setting-title">
        {{ $t('settingPanel.biaopanxinxi') }}{{ project.watchInfo.projectType == 2 ? $t('settingPanel.huidingxiangmu') :
        "" }}
      </div>
      <div class="setting-config">
        <div class="project-pic">
          <img :src="project.watchInfo.imageUrl" alt="" />
        </div>
        <div class="project-detail">
          <div class="project-detail_index">{{ $t('settingPanel.biaopanmingcheng') }}</div>
          <div class="project-detail_value">
            <el-tooltip class="item" effect="dark" :content="project.dialName" placement="top">
              <div class="name" v-show="!editStatus">
                {{ project.dialName }}
              </div>
            </el-tooltip>
            <el-input oninput="value=value.replace(/[\u4e00-\u9fa5\s]/ig,'')" v-show="editStatus"
              v-model="project.dialName" @blur="editName" @input="onInput()" @focus="onFocus" maxlength="20"></el-input>
            <i class="el-icon-edit" v-show="!editStatus" @click="editStatus = true"></i>
          </div>
          <div class="project-detail_index">{{ $t('settingPanel.fenbianlv') }}</div>
          <div class="project-detail_value">
            {{ project.watchInfo.resolutionRatio }}
          </div>
        </div>
        <div class="project-detail">
          <div class="project-detail_index">{{ $t('settingPanel.shebeixinghao') }}</div>
          <div class="project-detail_value">
            <span>{{ project.watchInfo.deviceName }}</span>
            <i class="el-icon-edit" @click="openDiallog"></i>
          </div>
          <div class="project-detail_index">{{ $t('settingPanel.biaopandaxiao') }}</div>
          <div class="project-detail_value">
            {{ project.resSize }}KB/{{ project.watchInfo.dialUnzipSize }}KB
          </div>
        </div>
      </div>
      <div class="setting-authorInfo">
        <div class="oneRow">
          <span>
            <span class="label">{{ $t('settingPanel.zuozhe') }}</span>
            <span>{{ project.author }}</span>
          </span>
          <span>
            <span class="label">{{ $t('settingPanel.banben') }}</span>
            <span>{{ project.versionMsg }}</span>
            <i class="el-icon-edit curson" @click="openWatchInfoDialog"></i>
          </span>
        </div>
        <div class="row">
          <span class="label">{{ $t('settingPanel.miaosuxinxi') }}</span>
          <p class="desc">{{ project.remark }}</p>
        </div>
      </div>
      <!-- 编译状态 -->
      <div class="compileBox" v-if="project.watchInfo.projectType == 3">
        <div class="compileBox-title">{{ $t('settingPanel.bianyizhuangtai') }}</div>
        <div class="compileBox-content">
          <div class="compileBox-item blueBg" v-if="compileStatus == 0">
            <p>
              <span>{{ compileName.wby }}</span>
              <img src="@/assets/icon/icon_wby.svg" alt="">
            </p>
            <el-button size='mini' disabled>{{ $t('settingPanel.xq') }}</el-button>
          </div>
          <div class="compileBox-item yellowBg" v-if="compileStatus == 'PROCESS'">
            <p>
              <span>{{ compileName.byz }}</span>
              <img src="@/assets/icon/icon_byz.svg" alt="">
            </p>
            <el-button size='mini' @click="openCompileDialog">{{ $t('settingPanel.xq') }}</el-button>
          </div>
          <div class="compileBox-item greenBg" v-if="compileStatus == 'SUCCESS'">
            <p>
              <span>{{ compileName.bycg }}</span>
              <img src="@/assets/icon/icon_bysb.svg" alt="">
            </p>
            <el-button size='mini' @click="openCompileDialog">{{ $t('settingPanel.xq') }}</el-button>
          </div>
          <div class="compileBox-item redBg" v-if="compileStatus == 'FAIL' || compileStatus == 'UNDO'">
            <p>
              <span>{{ compileName.bysb }}</span>
              <img src="@/assets/icon/icon_bycg.svg" alt="">
            </p>
            <el-button size='mini' @click="openCompileDialog">{{ $t('settingPanel.xq') }}</el-button>
          </div>
        </div>
      </div>
    </div>

    <div class="setting set-up" :class="{ 'set-up-siche': project.watchInfo.projectType == 3 }"
      v-if="!currentEdit.type || currentEdit.type == 'sunswitch'">
      <div class="setting-title">{{ $t('settingPanel.biaopanshuxing') }}</div>
      <BackgroundPanel :panelSetting="dialConfig" />
    </div>

    <div class="setting set-up" :class="{ 'set-up-siche': project.watchInfo.projectType == 3 }"
      v-if="currentEdit && currentEdit.type && currentEdit.type != 'sunswitch'">
      <div class="setting-title">{{ $t('settingPanel.bainjikongjian') }}</div>
      <div class="setting-config">
        <div class="setting-tabs">
          <div class="setting-tabs-item" :class="{ active: settingTab == 1 }" @click="settingTabChange(1)">
            {{ $t('settingPanel.kongjianneirong') }}
          </div>
          <div class="setting-tabs-item" :class="{ active: settingTab == 2 }" @click="settingTabChange(2)">
            {{ $t('settingPanel.shuxingtiaozheng') }}
          </div>
        </div>
        <div class="menu-config" v-if="
          settingTab == 1 &&
          currentEdit.type != 'ring3' &&
          currentEdit.type != 'ring' &&
          currentEdit.type != 'meter' &&
          currentEdit.type != 'progressbar'
        ">
          <div class="menu-tabs">
            <div class="tabs-item" @click="changeType('custom')">
              <div class="item" style="width:100px;" :class="{ actived: currentEdit.active == 'custom' }">
                {{ $t('settingPanel.zidingyi') }}
              </div>
            </div>
            <div class="tabs-item" @click="changeType('default')">
              <div class="item" style="width:100px;" :class="{ actived: currentEdit.active == 'default' }">
                {{ $t('settingPanel.sucaiku') }}
              </div>
            </div>
          </div>
          <!-- custom -->
          <div class="config-content" v-if="currentEdit.active == 'custom'">
            <div style="dispaly:flex;align-items:center;"
              v-if="$store.state.isLvgl && (['image', 'pointer'].includes(currentEdit.type) || (currentEdit.type == 'anima' && currentEdit.config.animatype == 'animaclicknext') || (currentEdit.type == 'date' && currentEdit.config.sjgs == 4) || (currentEdit.type == 'date' && currentEdit.config.week))">
              <el-checkbox style="height:32px;line-height:32px;color: #fff;margin-right:5px;" label="link"
                v-model="currentEdit.multiple_style"
                @change="selectedMultipleStyle">{{ $t('settingPanel.sfszdysbp') }}</el-checkbox>
              <i @click="addMultipleStyle" class="el-icon-plus"
                style="height:32px;line-height:32px;color: #fff;font-weight:900;cursor: pointer;"></i>
            </div>
            <template v-if="currentEdit.multiple_style">
              <div style="margin-bottom:10px;cursor: pointer;" :class="{ activeStyle: multiStyleDialItem.active }"
                @click="addMultipleStyleActive(multiStyleDialIndex)"
                v-for="(multiStyleDialItem, multiStyleDialIndex) in currentEdit.multiStyleDial"
                :key="multiStyleDialIndex">
                <div style="color:#fff;
                            display:flex;
                            align-items:center;
                            justify-content:space-between;
                            background: #404040;
                            border-radius: 4px;
                            margin-bottom:10px;
                            padding: 10px;">
                  <span>{{ multiStyleDialItem.name }}</span>
                  <span @click="deleteMultiStyleDialItem(multiStyleDialItem, multiStyleDialIndex)"
                    style="curson:pointer;">{{ $t('settingPanel.shanchu') }}</span>
                </div>
                <div class="config-item" :class="{ 'curson': currentEdit.type == 'status' }" v-show="item.show"
                  v-for="(item, index) in multiStyleDialItem.customArr" :key="index">
                  <div class="icon-name" v-if="item.name" @click="showIconGroup(item)">
                    {{ changeName[item.type] || item.name }}
                    {{ getTip(currentEdit.type, item.type) }}
                    <i :class="{
                      'el-icon-caret-bottom': item.hide,
                      'el-icon-caret-top': !item.hide,
                    }"></i>
                    <span class="lookBtn" v-if="currentEdit.type == 'weather'"
                      @click="weatherDialogVisible = true">{{ $t('settingPanel.ckmmgz') }}</span>
                  </div>
                  <HtUpload :key="item.id + JSON.stringify(currentEdit.config)" :customConfig="item"
                    :customIndex="index"
                    :limit="currentEdit.type == 'weather' ? (project.watchInfo.projectType == 3 ? 20 : setting.weather.length) : item.limit"
                    :accept="project.watchInfo.projectType == 3 ? '.jpeg,.jpg,.png,.gif' : '.jpeg,.jpg,.png,.bmp,.gif'"
                    v-show="currentEdit.active && item.hide && !(item.type == 'link2')
                      " />
                </div>
              </div>
            </template>
            <template v-if="!currentEdit.multiple_style">
              <div style="margin-bottom:10px;" class="config-item" :class="{ 'curson': currentEdit.type == 'status' }"
                @click="addActive(index)" v-show="item.show" v-for="(item, index) in currentEdit.custom" :key="index">
                <div class="icon-name" v-if="item.name" @click="showIconGroup(item)">
                  {{ changeName[item.type] || item.name }}
                  {{ getTip(currentEdit.type, item.type) }}
                  <i :class="{
                    'el-icon-caret-bottom': item.hide,
                    'el-icon-caret-top': !item.hide,
                  }"></i>
                  <span class="lookBtn" v-if="currentEdit.type == 'weather'"
                    @click="weatherDialogVisible = true">{{ $t('settingPanel.ckmmgz') }}</span>
                </div>
                <HtUpload :key="item.id + JSON.stringify(currentEdit.config)" :customConfig="item" :customIndex="index"
                  :limit="currentEdit.type == 'weather' ? (project.watchInfo.projectType == 3 ? 20 : setting.weather.length) : item.limit"
                  :accept="project.watchInfo.projectType == 3 ? '.jpeg,.jpg,.png,.gif' : '.jpeg,.jpg,.png,.bmp,.gif'"
                  v-show="currentEdit.active && item.hide && !(item.type == 'link2')
                    " />
                <!-- :accept="item.type == 'background' ? '.bmp' : '.png,.bmp'" -->
              </div>
            </template>
            <div class="noText" v-if="currentEdit.type == 'status' && currentEdit.config.funcCode == 'red_point'">
              {{ $t('settingPanel.hdwxsctp') }}
            </div>
            <div class="noText" v-else-if="
              currentEdit.type == 'status' &&
              currentEdit.custom.every((item) => !item.show)
            ">
              {{ $t('settingPanel.qxzbpzt') }}
            </div>
          </div>
          <!-- default -->
          <div class="config-content" v-if="currentEdit.active == 'default'">
            <template v-if="currentEdit.type == 'image'">
              <div class="config-item" v-for="(item, index) in setting.icon" :key="index">
                <div class="icon-name" @click="item.hide = !item.hide">
                  {{ $t('settingPanel.qita') }}
                  <i :class="{
                    'el-icon-caret-bottom': item.hide,
                    'el-icon-caret-top': !item.hide,
                  }"></i>
                </div>
                <div v-show="item.hide" class="icon-box" v-for="(icon, _icon) in item.images" :key="_icon"
                  :class="{ selected: _icon == currentEdit.default[0].active }"
                  @click="selectIcon(index, _icon, icon, currentEdit.type)">
                  <img :src="icon.url[0]" alt="" />
                  <span>{{ icon.fileName }}</span>
                </div>
              </div>
            </template>
            <template v-else-if="currentEdit.type == 'weather'">
              <div class="config-item" v-for="(item, index) in currentEdit.default" :key="index" v-show="item.show">
                <div class="icon-name" v-if="item.name" @click="showIconGroup(item)">
                  {{ changeName[item.type] || item.name }}
                  <i :class="{
                    'el-icon-caret-bottom': item.hide,
                    'el-icon-caret-top': !item.hide,
                  }"></i>
                </div>
                <div class="icon-box" v-for="(icon, _icon) in setting.weatherIcon" :key="_icon"
                  :class="{ selected: icon.active }" @click="selectWeatherIcon(index, _icon)">
                  <img :src="icon.url" alt="" />
                </div>
              </div>
            </template>
            <template v-else>
              <div class="config-item" v-for="(item, index) in currentEdit.default" :key="index" v-show="item.show">
                <div class="icon-name" v-if="item.name" @click="showIconGroup(item)">
                  {{ changeName[item.type] || item.name }}
                  <i :class="{
                    'el-icon-caret-bottom': item.hide,
                    'el-icon-caret-top': !item.hide,
                  }"></i>
                </div>
                <div class="icon-box" v-for="(icon, _icon) in imgSource(item)" :key="_icon"
                  :class="{ selected: _icon == item.active }" @click="selectIcon(index, _icon, icon, item.type)">
                  <img :src="icon.url" alt="" />
                </div>
              </div>
            </template>
          </div>
        </div>
        <template v-if="settingTab == 2">
          <div class="setting-items">
            <el-row :gutter="10">
              <PointerPanel :panelSetting="currentEdit" v-if="currentEdit.type == 'pointer'" />

              <ScalePanel :panelSetting="currentEdit" v-if="currentEdit.type == 'scale'" />

              <ClockPanel :panelSetting="currentEdit" v-if="currentEdit.type == 'clock'" />

              <DatePanel :panelSetting="currentEdit" v-if="currentEdit.type == 'date'" />

              <DataPanel :panelSetting="currentEdit" v-if="currentEdit.type == 'data'" />

              <CombineWidgetPanel :panelSetting="currentEdit" v-if="currentEdit.type == 'combine_widget'" />

              <DataPointerPanel :panelSetting="currentEdit" v-if="currentEdit.type == 'dataPointer'" />

              <ImagePanel :panelSetting="currentEdit" v-if="currentEdit.type == 'image'" />

              <WeatherPanel :panelSetting="currentEdit" v-if="currentEdit.type == 'weather'" />
              <!-- 自定义进度 -->
              <CustomProgressPanel :panelSetting="currentEdit" v-if="currentEdit.type == 'customProgress'" />

              <AnimaPanel :panelSetting="currentEdit" v-if="currentEdit.type == 'anima'" />
              <!-- 环形进度 -->
              <RingPanel :panelSetting="currentEdit" v-if="currentEdit.type == 'ring'" />

              <!-- 刻度进度 -->
              <MeterPanel :panelSetting="currentEdit" v-if="currentEdit.type == 'meter'" />

              <ProgressbarPanel :panelSetting="currentEdit" v-if="currentEdit.type == 'progressbar'" />

              <Ring3Panel :panelSetting="currentEdit" v-if="currentEdit.type == 'ring3'" />

              <StatusPanel :panelSetting="currentEdit" v-if="currentEdit.type == 'status'" />
            </el-row>
          </div>
        </template>

        <div class="defalut-menu" v-if="
          settingTab == 1 &&
          (currentEdit.type == 'ring' ||
            currentEdit.type == 'meter' ||
            currentEdit.type == 'ring3' ||
            currentEdit.type == 'progressbar')
        ">
          <img src="@/assets/icon/radio_1.svg" alt="" />
          {{ $t('settingPanel.moren') }}
        </div>
      </div>

      <div class="setting-preview" v-if="!currentEdit">
        <!-- <el-upload
          class="upload-demo"
          drag
          action="https://jsonplaceholder.typicode.com/posts/"
          multiple
        >
          <i class="el-icon-upload"></i>
          <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
        </el-upload> -->
      </div>
    </div>

    <!-- 切换设备型号弹窗 -->
    <el-dialog width="25%" custom-class="dialog" :title="$t('mainPage.qxzyqhdsbxh')" :show-close="true"
      :append-to-body="false" :modal-append-to-body="false" :close-on-click-modal="false" :visible.sync="dialogVisible">
      <el-form :model="dialogForm" v-if="dialogVisible">
        <el-form-item :label="$t('mainPage.zcsbxh')" prop="firmwareId" required>
          <el-select v-model="dialogForm.firmwareId" @change="changeDevice" style="width: 100%;" popper-class="custom"
            filterable>
            <el-option v-for="(item, index) in modelList" :key="index" :label="item.newLabel" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item class="btnBox">
          <el-button size="small" type="primary" @click="handleConfirm">{{ $t('mainPage.queding') }}</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <!-- 编辑表盘信息弹窗 -->
    <el-dialog width="25%" custom-class="watchInfoDialog" :title="$t('mainPage.biaopanxinxi')" :show-close="true"
      :append-to-body="false" :modal-append-to-body="false" :close-on-click-modal="false"
      :visible.sync="watchInfoDialogVisible">
      <el-form :model="watchInfoDialogForm" v-if="watchInfoDialogVisible" label-position="left" label-width="100px">
        <el-form-item :label="$t('mainPage.banben')" required>
          <el-input v-model="watchInfoDialogForm.versionMsg" maxlength="20" show-word-limit
            :placeholder="$t('mainPage.qsrbpmczccz20zf')" />
        </el-form-item>
        <el-form-item :label="$t('mainPage.zuozhe')" required>
          <el-input v-model="watchInfoDialogForm.author" maxlength="20" show-word-limit
            :placeholder="$t('mainPage.qsrzzxx')" />
        </el-form-item>
        <el-form-item :label="$t('mainPage.miaosuxinxi')">
          <el-input v-model="watchInfoDialogForm.remark" type="textarea" :rows="5"
            :placeholder="$t('mainPage.qsrmsxx')" />
        </el-form-item>
        <el-form-item class="btnBox">
          <el-button size="small" @click="watchInfoHandleCancel">{{ $t('mainPage.quxiao') }}</el-button>
          <el-button size="small" type="primary" @click="watchInfoHandleConfirm">{{ $t('mainPage.baocun') }}</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <!-- 查看天气命名规则 -->
    <el-dialog width="25%" custom-class="dialog" :title="$t('mainPage.tqtbmmgz')" :show-close="true"
      :append-to-body="false" :modal-append-to-body="false" :close-on-click-modal="false"
      :visible.sync="weatherDialogVisible">
      <div class="hint">{{ $t('mainPage.qjtqtbtpycszmmhzsc') }}</div>
      <table class="table" v-if="project.watchInfo.projectType != 3 && setting.weather && setting.weather.length > 0">
        <tr v-for="item in Math.ceil(setting.weather.length / 4)" :key="item">
          <template v-for="(it, index) in setting.weather">
            <td class="oneTd" v-if="(item - 1) * 4 <= index && index < item * 4" :key="index + 'childOne'">{{ it.value }}：
            </td>
            <td class="twoTd" v-if="(item - 1) * 4 <= index && index < item * 4" :key="index + 'childTwo'">{{ it.label }}</td>
          </template>
        </tr>
      </table>
      <table class="table" v-if="project.watchInfo.projectType == 3">
        <tr v-for="item in Math.ceil(weatherList.length / 4)" :key="item">
          <template v-for="(it, index) in weatherList">
            <td class="oneTd" v-if="(item - 1) * 4 <= index && index < item * 4" :key="index + 'childOne'">{{ it.value }}：
            </td>
            <td class="twoTd" v-if="(item - 1) * 4 <= index && index < item * 4" :key="index + 'childTwo'">{{ it.label }}</td>
          </template>
        </tr>
      </table>
      <div class="footerBox">
        <el-button size="small" type="primary"
          @click="weatherDialogVisible = false">{{ $t('mainPage.zhidaol') }}</el-button>
      </div>
    </el-dialog>

    <!-- 自动编译 -->
    <el-dialog width="50%" :title="$t('settingPanel.byrz')" :visible.sync="autoCompileVisible" class="autoCompileBox">
      <div class="autoCompileContent">
        <div class="oneRow row">
          <div class="label">{{ $t('settingPanel.zxbysj') }}</div>
          <div class="value">{{ autoCompileForm.jsonDate }}</div>
        </div>
        <div class="twoRow row">
          <div class="label">{{ $t('settingPanel.byrz') }}</div>
          <div class="value">
            <el-steps direction="vertical" :space="100" :align-center="true"
              :active="autoCompileForm.compiledFileUrl ? 4 : 3">
              <el-step :title="$t('settingPanel.jsonmbsc')">
                <template slot="description">
                  <div class="descBox">
                    <p>{{ $t('settingPanel.sccg') }} {{ autoCompileForm.jsonDate }}</p>
                    <span class="btn" @click="downJsonFile">{{ $t('settingPanel.xzjson') }}</span>
                  </div>
                </template>
              </el-step>
              <el-step :title="$t('settingPanel.bpdmsc')">
                <template slot="description">
                  <div class="descBox">
                    <p v-if="autoCompileForm.codeStatus == 'SUCCESS'">{{ $t('settingPanel.sccg') }}
                      {{ autoCompileForm.codeDate }}</p>
                    <p v-if="autoCompileForm.codeStatus == 'FAIL'">{{ $t('settingPanel.scsb') }}
                      {{ autoCompileForm.codeDate }}</p>
                    <span v-if="autoCompileForm.codeStatus == 'SUCCESS'" class="btn"
                      @click="downCFile">{{ $t('settingPanel.xzdm') }}</span>
                    <span v-if="autoCompileForm.codeStatus == 'FAIL'"
                      class="des">{{ autoCompileForm.codeErrorMsg }}</span>
                  </div>
                </template>
              </el-step>
              <el-step :title="$t('settingPanel.bpzybsc')">
                <template slot="description">
                  <div class="descBox">
                    <p v-if="autoCompileForm.codeStatus == 'SUCCESS'">{{ $t('settingPanel.sccg') }}
                      {{ autoCompileForm.compileDate }}</p>
                    <p v-if="autoCompileForm.codeStatus == 'FAIL'" class="des">{{ $t('settingPanel.scsb') }}
                      {{ autoCompileForm.compileDate }}</p>
                    <span v-if="autoCompileForm.codeStatus == 'SUCCESS' && autoCompileForm.orgFileUrl" class="btn"
                      @click="downZipFile">{{ $t('settingPanel.xzzip') }}</span>
                  </div>
                </template>
              </el-step>
              <el-step :title="$t('settingPanel.bpbby')">
                <template slot="description">
                  <div class="descBox">
                    <p v-if="compileStatus == 0">{{ $t('settingPanel.wks') }}</p>
                    <p v-if="compileStatus == 'PROCESS'">{{ $t('settingPanel.byz') }}</p>
                    <p v-if="compileStatus == 'SUCCESS'">{{ $t('settingPanel.bycg') }} <span
                        v-if="autoCompileForm.actualFaceFileSize">（{{ autoCompileForm.actualFaceFileSize }}KB）</span></p>
                    <p v-if="compileStatus == 'FAIL'">{{ $t('settingPanel.bysb') }}</p>
                    <span v-if="compileStatus == 'SUCCESS'" class="btn"
                      @click="downFinallFile">{{ $t('settingPanel.xzbpb') }}</span>
                    <span v-if="compileStatus == 'FAIL'" class="des">{{ autoCompileForm.message }}</span>
                  </div>
                </template>
              </el-step>
            </el-steps>
          </div>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="autoCompileVisible = false"
          class="confirmBtn">{{ $t('settingPanel.gb') }}</el-button>
      </span>
    </el-dialog>

  </div>
</template>

<script>
import saveAs from "file-saver";
import fetch from "cross-fetch";
import WatchConfig from "@/utils/WacthConfig/index.js";
import HtColor from "@/components/common/HtColor";
import HtUpload from "@/components/common/HtUpload";
import UIService from "@/service/UIService";
import BackgroundPanel from "@/components/Panel/BackgroundPanel";
import PointerPanel from "@/components/Panel/PointerPanel";
import ScalePanel from "@/components/Panel/ScalePanel";
import ClockPanel from "@/components/Panel/ClockPanel";
import DataPanel from "@/components/Panel/DataPanel";
import CombineWidgetPanel from "@/components/Panel/CombineWidgetPanel";
import DataPointerPanel from "@/components/Panel/DataPointerPanel";
import ImagePanel from "@/components/Panel/ImagePanel";
import WeatherPanel from "@/components/Panel/WeatherPanel";
import DatePanel from "@/components/Panel/DatePanel";
import CustomProgressPanel from "@/components/Panel/CustomProgressPanel";
import AnimaPanel from "@/components/Panel/AnimaPanel";
import RingPanel from "@/components/Panel/RingPanel";
import MeterPanel from "@/components/Panel/MeterPanel";
import ProgressbarPanel from "@/components/Panel/ProgressbarPanel";
import Ring3Panel from "@/components/Panel/Ring3Panel";
import StatusPanel from "@/components/Panel/StatusPanel";
import ApiService from "@/service/ApiService";
export default {
  name: "settingsPanel",
  components: {
    HtColor,
    HtUpload,
    BackgroundPanel,
    ScalePanel,
    ClockPanel,
    PointerPanel,
    DataPanel,
    CombineWidgetPanel,
    DataPointerPanel,
    ImagePanel,
    DatePanel,
    CustomProgressPanel,
    AnimaPanel,
    RingPanel,
    MeterPanel,
    Ring3Panel,
    ProgressbarPanel,
    StatusPanel,
    WeatherPanel,
  },
  data() {
    return {
      dialConfig: {},
      editStatus: false,
      settingTab: 2,
      currentEdit: null,
      changeName: {
        zb: this.$t("settingPanel.zb"),
        hour: this.$t("settingPanel.shizhen"),
        minute: this.$t("settingPanel.fenzhen"),
        second: this.$t("settingPanel.miaozhen"),
        bgt: this.$t("settingPanel.beijingtu"),
        bgc: this.$t("settingPanel.beijingse"),
        yl: this.$t("settingPanel.yulanshijian"),
        sjgs: this.$t("settingPanel.shujugeshi"),
        sjxx: this.$t("settingPanel.shijianxuanxiang"),
        pc: this.$t("settingPanel.zhizhenyanse"),
        sc: this.$t("settingPanel.keduyanse"),
        fc: this.$t("settingPanel.zitiyanse"),
        tbc: this.$t("settingPanel.tubiaoyanse"),
        link1: this.$t("settingPanel.lianjiefu"),
        apm: "AMPM",
      },
      dialogVisible: false,
      dialogType: "", //点击历史项目  1   导入旧项目 2
      dialogFile: "",
      dialogForm: {},
      modelList: [],
      weatherDialogVisible: false,

      watchInfoDialogVisible: false,
      watchInfoDialogForm: {},

      autoCompileVisible: false,
      autoCompileForm: {},
      compileStatus: 0,
      compileName: {
        wby: this.$t("settingPanel.wby"),
        byz: this.$t("settingPanel.byz"),
        bycg: this.$t("settingPanel.bycg"),
        bysb: this.$t("settingPanel.bysb"),
      },
      timer: null,
      weatherList: [
        {
          label: "未知",
          value: 0,
        },
        {
          label: "晴天",
          value: 1,
        },
        {
          label: "多云",
          value: 2,
        },
        {
          label: "阴天",
          value: 3,
        },
        {
          label: "雨天",
          value: 4,
        },
        {
          label: "暴雨",
          value: 5,
        },
        {
          label: "雷阵雨",
          value: 6,
        },
        {
          label: "雪",
          value: 7,
        },
        {
          label: "雨夹雪",
          value: 8,
        },
        {
          label: "台风",
          value: 9,
        },
        {
          label: "沙尘暴",
          value: 10,
        },
        {
          label: "夜间晴朗",
          value: 11,
        },
        {
          label: "夜间多云",
          value: 12,
        },
        {
          label: "炎热",
          value: 13,
        },
        {
          label: "寒冷",
          value: 14,
        },
        {
          label: "轻风",
          value: 15,
        },
        {
          label: "大风",
          value: 16,
        },
        {
          label: "雾霾",
          value: 17,
        },
        {
          label: "阵雨",
          value: 18,
        },
        {
          label: "多云转晴",
          value: 19,
        },
      ],
    };
  },
  computed: {
    edit() {
      return this.$store.state.edit;
    },
    layer() {
      return this.$store.state.isAodDial && this.$store.state.aodDialActive == 2 ? this.$store.state.aodLayer : this.$store.state.layer;
    },
    project() {
      return this.$store.state.project;
    },
    setting() {
      return this.$store.state.setting;
    },
    otaFaceId() {
      return this.$store.state.otaFaceId;
    },
  },
  watch: {
    edit: function (val) {
      if (this.currentEdit.id != val.id) {
        this.settingTab = 2;
      }
      // this.currentEdit.active = null;
      setTimeout(() => {
        this.currentEdit = {
          ...val,
          default:
            val.default &&
            val.default.map((el) => {
              return {
                ...el,
                hide: true,
              };
            }),
          custom: !val.multiple_style
            ? val.custom &&
            val.custom.map((el) => {
              return {
                ...el,
                hide: true,
              };
            })
            : this.currentEdit.multiStyleDial &&
            this.currentEdit.multiStyleDial
              .filter((item) => item.active)
              .map((item) => item.customArr)[0],
          multiStyleDial:
            val.multiStyleDial &&
            val.multiStyleDial.map((item) => {
              return {
                ...item,
                customArr:
                  item.customArr &&
                  JSON.parse(
                    JSON.stringify(
                      item.customArr.map((el, i) => {
                        if (el.languageImgs) {
                          el.languageImgs = el.languageImgs;
                          el.language = el.language;
                        }
                        return {
                          ...val.custom[i], //panel的数据需要用到custom当中的，除imgs之外
                          imgs: el.imgs,
                          imgGroup: el.imgGroup,
                          hide: true,
                        };
                      })
                    )
                  ),
              };
            }),
        };
      }, 0);
      this.$forceUpdate();
    },
    settingTab: function (val) {
      // this.changeType(this.edit.active);
    },
    "$store.state.user.language"() {
      this.changeName = {
        zb: this.$t("settingPanel.zb"),
        hour: this.$t("settingPanel.shizhen"),
        minute: this.$t("settingPanel.fenzhen"),
        second: this.$t("settingPanel.miaozhen"),
        bgt: this.$t("settingPanel.beijingtu"),
        bgc: this.$t("settingPanel.beijingse"),
        yl: this.$t("settingPanel.yulanshijian"),
        sjgs: this.$t("settingPanel.shujugeshi"),
        sjxx: this.$t("settingPanel.shijianxuanxiang"),
        pc: this.$t("settingPanel.zhizhenyanse"),
        sc: this.$t("settingPanel.keduyanse"),
        fc: this.$t("settingPanel.zitiyanse"),
        tbc: this.$t("settingPanel.tubiaoyanse"),
        link1: this.$t("settingPanel.lianjiefu"),
        apm: "AMPM",
      };
    },
    "$store.state.autoCompileLoading"(nVal) {
      // 点击自动编译按钮后，查询编译状态
      if (!nVal) {
        // setTimeout(() => {
        this.queryCompileStatus();
        // }, 2000);
      }
    },
  },
  created() {
    this.dialConfig = {
      ...WatchConfig.background.getConfig(
        this.project.watchInfo.resolutionRatioWide,
        this.project.watchInfo.resolutionRatioHigh
      ),
    };
    this.currentEdit = {
      ...this.edit,
      default:
        this.edit.default &&
        this.edit.default.map((el) => {
          return {
            ...el,
            hide: true,
          };
        }),
      custom:
        this.edit.custom &&
        this.edit.custom.map((el) => {
          return {
            ...el,
            hide: true,
          };
        }),
      multiStyleDial:
        this.edit.multiStyleDial &&
        this.edit.multiStyleDial.map((item) => {
          return {
            ...item,
            customArr:
              item.customArr &&
              item.customArr.map((el, i) => {
                if (el.languageImgs) {
                  el.languageImgs = el.languageImgs;
                  el.language = el.language;
                }
                return {
                  ...this.edit.custom[i], //panel的数据需要用到custom当中的，除imgs之外
                  imgs: el.imgs,
                  imgGroup: el.imgGroup,
                  hide: true,
                };
              }),
          };
        }),
    };
  },
  mounted() {
    // 每次进入页面，新建轮询
    if (this.project.watchInfo.projectType == 3) {
      this.queryCompileStatus();
    }
  },
  methods: {
    changeDevice() {
      // 先给设备型号赋值
      let obj = this.modelList.find(
        (el) => el.value == this.dialogForm.firmwareId
      );
      let firmwareName = obj.firmwareName;
      // 再请求表盘信息
      UIService.getDialDevice(obj.label).then((res) => {
        if (res.success) {
          if (res.result) {
            UIService.syncDevicePlatformFlags(res.result, firmwareName);
          } else {
            this.$message(this.$t("mainPage.whqdbpxx"));
          }
        } else {
          this.$message(res.message);
        }
      });
    },
    // 查询自动编译状态和日志
    queryCompileStatus() {
      let self = this;
      this.$store.dispatch("changeCompileStatus", "");
      // 每次进来先终止之前的定时器
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }

      let params = {
        projectId: this.$store.state.project.projectId,
      };
      ApiService.queryCompilationResult(params).then((res) => {
        if (res.httpStatus === 200 && res.result) {
          this.compileStatus = res.result.status || 0;
          this.autoCompileForm = res.result;
          this.$store.dispatch("changeCompileStatus", this.compileStatus);
          if (this.compileStatus == "SUCCESS") {
            this.$store.dispatch(
              "changeWatchFiles",
              this.autoCompileForm.compiledFileUrl
            );
            this.$store.dispatch(
              "changeSiCheZipFile",
              this.autoCompileForm.orgFileUrl
            );
          }
          if (this.compileStatus == "PROCESS") {
            self.timer = setTimeout(() => {
              // if (this.$store.state.autoCompileLoading) {
              self.queryCompileStatus();
              // }
            }, 30000);
          } else {
            if (this.timer) {
              clearTimeout(this.timer);
              this.timer = null;
            }
          }
        } else {
          if (res.result) {
            this.$message(res.result.message);
          }
        }
      });
    },
    openCompileDialog() {
      this.autoCompileVisible = true;
    },
    downJsonFile() {
      let blob = new Blob([this.autoCompileForm.jsonObj], {
        type: "application/json",
      });
      let url = URL.createObjectURL(blob);
      let downloadElement = document.createElement("a");
      downloadElement.href = url;
      downloadElement.download = "wf_" + this.project.dialName + ".json";
      downloadElement.setAttribute("target", "_blank");
      document.body.appendChild(downloadElement);
      downloadElement.click(); //点击下载
      document.body.removeChild(downloadElement); //下载完成移除元素
      // window.open(this.autoCompileForm.jsonFileUrl, "_blank");
    },
    downCFile() {
      // 使用FileSaver.js
      fetch(this.autoCompileForm.codeFileUrl)
        .then((response) => response.blob())
        .then((blob) => {
          saveAs(blob, "wf_" + this.project.dialName + ".c");
        })
        .catch((error) => console.error("Error downloading file:", error));
    },
    downZipFile() {
      if (!this.autoCompileForm.orgFileUrl) {
        return false;
      }
      // 使用FileSaver.js
      fetch(this.autoCompileForm.orgFileUrl)
        .then((response) => response.blob())
        .then((blob) => {
          saveAs(blob, "wf_" + this.project.dialName + ".zip");
        })
        .catch((error) => console.error("Error downloading file:", error));
    },
    downFinallFile() {
      // 使用FileSaver.js
      fetch(this.autoCompileForm.compiledFileUrl)
        .then((response) => response.blob())
        .then((blob) => {
          saveAs(blob, "wf_" + this.project.dialName + ".watch");
        })
        .catch((error) => console.error("Error downloading file:", error));
    },
    // 选中和取消都清空一下上传的图片
    selectedMultipleStyle(val) {
      if (!val) {
        this.currentEdit = {
          ...this.currentEdit,
          multiple_style: this.currentEdit.multiple_style ? 1 : 0,
          custom:
            this.currentEdit.multiStyleDial &&
            this.currentEdit.multiStyleDial
              .filter((item) => item.active)
              .map((item) => item.customArr)[0]
              .map((it) => {
                if (it.languageImgs) {
                  it.languageImgs = [];
                  it.language = "en";
                }
                return {
                  ...it,
                  imgs: [],
                  imgGroup: {},
                };
              }),
        };
      }
      // else {
      //   this.currentEdit = {
      //     ...this.currentEdit,
      //     multiple_style: this.currentEdit.multiple_style,
      //     multiStyleDial:
      //       this.currentEdit.multiStyleDial &&
      //       this.currentEdit.multiStyleDial.map((item) => {
      //         return {
      //           ...item,
      //           customArr:
      //             item.customArr &&
      //             JSON.parse(
      //               JSON.stringify(
      //                 item.customArr.map((it, i) => {
      //                   if (it.languageImgs) {
      //                     it.languageImgs = [];
      //                     it.language = "en";
      //                   }
      //                   return {
      //                     ...this.currentEdit.custom[i],
      //                     imgs: [],
      //                     imgGroup: {},
      //                   };
      //                 })
      //               )
      //             ),
      //         };
      //       }),
      //   };
      // }
      this.changeStore();
    },
    addMultipleStyleActive(index) {
      this.currentEdit.multiStyleDial.forEach((item, i) => {
        item.active = false;
        if (i == index) {
          item.active = true;
        }
      });
      this.currentEdit = {
        ...this.currentEdit,
        multiple_style: this.currentEdit.multiple_style,
        custom:
          this.currentEdit.multiStyleDial &&
          this.currentEdit.multiStyleDial
            .filter((item) => item.active)
            .map((item) => item.customArr)[0],
      };
      this.changeStore();
    },
    addMultipleStyle() {
      this.currentEdit.multiStyleDial.push({
        name: this.$t("watchConfig.dystt", {
          num: this.currentEdit.multiStyleDial.length + 1,
        }),
        active: false,
        customArr: this.currentEdit.customTemplate,
      });
      this.changeStore();
    },
    deleteMultiStyleDialItem(val, index) {
      if (this.currentEdit.multiStyleDial.length > 1) {
        this.currentEdit.multiStyleDial.splice(index, 1);
      } else {
        this.$message.info(this.$t("mainPage.zsblyz"));
      }
    },
    settingTabChange(index) {
      this.settingTab = index;
      if (index == 1) {
        this.changeType(this.currentEdit.active);
      }
    },
    openDiallog() {
      this.dialogVisible = true;
      this.getDialAllDeviceList();
    },
    openWatchInfoDialog() {
      this.watchInfoDialogVisible = true;
    },
    // 获取当前用户拥有的设备列表
    getDialAllDeviceList() {
      let params = {
        resolutionRatioWide: this.project.watchInfo.resolutionRatioWide,
        resolutionRatioHigh: this.project.watchInfo.resolutionRatioHigh,
        dialShape: this.project.watchInfo.dialShape,
      };
      UIService.getDialAllDeviceList(params).then((res) => {
        if (res.success) {
          const data = res.result ? res.result.items : [];
          this.modelList = data.map((el) => {
            return {
              newLabel: el.deviceId + "（" + el.firmwareName + "）",
              label: el.deviceId, //设备型号
              value: el.firmwareId, //固件id
              firmwareName: el.firmwareName,
            };
          });
        } else {
          this.$message(res.message);
        }
      });
    },
    watchInfoHandleCancel() {
      this.watchInfoDialogVisible = false;
    },
    watchInfoHandleConfirm() {
      if (!this.watchInfoDialogForm.versionMsg) {
        this.$message(this.$t("mainPage.qsrbbxx"));
        return;
      }
      if (!this.watchInfoDialogForm.author) {
        this.$message(this.$t("mainPage.qsrzzxx"));
        return;
      }
      // if (!this.watchInfoDialogForm.remark) {
      //   this.$message(this.$t("mainPage.qsrmsxx"));
      //   return;
      // }
      this.$store.dispatch("createProject", {
        ...this.watchInfoDialogForm,
      });
      // 在这里更新数据
      UIService.updateProject(this.$store.state).then((res) => {
        if (res.success) {
          this.$message(this.$t("navigation.baocunchengong"));
          this.watchInfoDialogVisible = false;
        } else {
          UIService.uiMessageError(res);
        }
      });
    },
    // 切换设备
    handleConfirm() {
      let obj = this.modelList.find(
        (item) => item.value == this.dialogForm.firmwareId
      );
      this.dialogVisible = false;
      // 第一步，调用接口获取分辨率和比例
      UIService.getDialInfo({ deviceId: obj.label }).then((res) => {
        if (res.success) {
          // 更改设备型号，固件id,缩放后的x,w
          let oldW = this.project.watchInfo.resolutionRatioWide;
          let oldH = this.project.watchInfo.resolutionRatioHigh;
          let newW = res.result.resolutionRatioWide;
          let newH = res.result.resolutionRatioHigh;
          let ratio = newW / oldW;
          let itemArr = this.project.items.map((item) => {
            return {
              ...item,
              w: Math.round(item.w * ratio),
              x: Math.round(item.x * ratio),
              config: {
                ...item.config,
                w: Math.round(item.config.w * ratio),
                x: Math.round(item.config.x * ratio),
              },
            };
          });

          // 更新面板正在编辑的控件数据
          Object.keys(this.currentEdit).forEach((item) => {
            if (["x", "w"].includes(item)) {
              let newItem = Math.round(this.currentEdit[item] * ratio);
              this.$set(this.currentEdit, item, newItem);
            } else if (item == "config") {
              let newW = Math.round(this.currentEdit[item].w * ratio);
              let newX = Math.round(this.currentEdit[item].x * ratio);

              this.$set(this.currentEdit[item], "w", newW);
              this.$set(this.currentEdit[item], "x", newX);
            }
          });
          // 更新layer的数据
          JSON.parse(JSON.stringify(this.layer)).forEach((item) => {
            let obj = {
              ...item,
              config: {
                ...item.config,
                w: item.config.w ? Math.round(item.config.w * ratio) : 0,
                x: item.config.x ? Math.round(item.config.x * ratio) : 0,
              },
              custom: item.custom.map((it) => {
                return {
                  ...it,
                  w:
                    it.config && it.config.w
                      ? Math.round(it.config.w * ratio)
                      : 0,
                  x:
                    it.config && it.config.x
                      ? Math.round(it.config.x * ratio)
                      : 0,
                };
              }),
              default: item.default.map((it) => {
                return {
                  ...it,
                  w:
                    it.config && it.config.w
                      ? Math.round(it.config.w * ratio)
                      : 0,
                  x:
                    it.config && it.config.x
                      ? Math.round(it.config.x * ratio)
                      : 0,
                };
              }),
            };
            this.$store.dispatch("changeLayer", obj);
          });
          this.$store.dispatch("changeEdit", this.currentEdit);
          this.$store.dispatch("createProject", {
            bkg: {
              ...this.project.bkg,
              w: newW,
              h: newH,
              x: 0,
              y: 0,
              imgs: !this.project.bkg ? [] : this.project.bkg.imgs,
              show: res.result.projectType == 3 ? 1 : null,
            },
            items: itemArr,
            watchInfo: {
              ...res.result,
              deviceId: obj.label,
              deviceName: obj.newLabel,
              firmwareId: obj.value,
              firmwareName: obj.firmwareName,
            },
          });
          const loading = this.$loading({
            lock: true,
            text: this.$t("navigation.zzbcwj"),
            spinner: "el-icon-loading",
            background: "rgba(0, 0, 0, 0.7)",
          });
          // 调用保存接口
          UIService.updateProject(this.$store.state).then((res) => {
            if (res.success) {
              this.$router.go(0);
              // this.$forceUpdate();
            } else {
              UIService.uiMessageError(res);
            }
            loading.close();
          });
        } else {
          UIService.uiMessageError(res);
        }
      });
    },
    addActive(index) {
      this.currentEdit.custom.forEach((item, i) => {
        item.active = false;
        if (i == index) {
          item.active = true;
        }
      });
      this.changeStore();
    },
    getTip(editType, type) {
      let tips = "";
      switch (editType) {
        case "pointer":
          if (this.project.watchInfo.projectType == 2) {
            tips = "(" + this.$t("settingPanel.sc15zzz") + ")";
          }
          break;
        case "dataPointer":
          if (this.project.watchInfo.projectType == 3 && type == "image") {
            tips = "(" + this.$t("settingPanel.fbx") + ")";
          }
          break;
        case "clock":
          if (type == "time" || type == "hms") {
            if (['sunrise', 'sunset'].includes(this.currentEdit.config.szlx)) {
              tips = "(" + this.$t("settingPanel.sc10gszj1gfgfqtj1gkjjqt") + ")";
            } else {
              tips = "(" + this.$t("settingPanel.sc10gszj1gfgfqt") + ")";
            }
          } else if (type == "apm") {
            tips = "(" + this.$t("settingPanel.scampm2zqt") + ")";
          } else {
            tips = "(" + this.$t("settingPanel.scszqt") + ")";
          }
          break;
        case "date":
          if (type == "date") {
            tips = "(" + this.$t("settingPanel.sc10gszj1gfgfqt") + ")";
          } else if (type == "week") {
            tips = "(" + this.$t("settingPanel.sc7gxqqt") + ")";
          } else if (type == "month") {
            tips = "(" + this.$t("settingPanel.sc12gyfqt") + ")";
          } else {
            tips = "(" + this.$t("settingPanel.sc10gszqt") + ")";
          }
          break;
        case "data":
          if (type == "number") {
            if (this.currentEdit.config.dataItem == "distance") {
              tips = "(" + this.$t("settingPanel.sc10gszqth1gxsdqt") + ")";
            } else if (
              this.project.watchInfo.projectType == 3 &&
              ["temprature", "min_temp", "max_temp"].includes(
                this.currentEdit.config.dataItem
              )
            ) {
              tips = "(" + this.$t("settingPanel.sc10gszqth1gfhqt") + ")";
            } else if (
              [
                "heartrate",
                "heart_rate",
                "stress",
                "blood_oxygen",
                // 以下为思澈2025-10-20日新增
                "sunrise",// 11+1（前者为数字图片+冒号图片的数量，后者为单位的数量）
                "sunset",// 11+1（前者为数字图片+冒号图片的数量，后者为单位的数量）
                "max_hr", // 11+1（前者为数字图片+空数据图片的数量，后者为单位的数量）
                "min_hr", // 11+1
                "min_stress", // 11
                "max_stress", // 11
                "max_blo_oxy", // 11+1
                "min_blo_oxy", // 11+1
                "aqi", // 11
                "uvindex", // 11
                "humidity", // 11+1
                // 以下为lvgl 2025-10-27日新增
                "altitude",// 11
                "real_time_slope",// 11
                "VO2_max",// 11
                "wind",// 11
                "atmospheric",// 11
                "POP",// 11
              ].includes(this.currentEdit.config.dataItem)
            ) {
              if (this.currentEdit.config.dataItem == "POP") {
                tips = "(" + this.$t("settingPanel.sc10gszqth1gksjqt") + ")";
              } else {
                tips = "(" + this.$t("settingPanel.sc10gszqth1gksjqt") + ")";
              }
            } else {
              tips = "(" + this.$t("settingPanel.sc10gszqt") + ")";
            }
          } else {
            if (
              this.currentEdit.config.dataItem === 'weather' &&
              this.project.watchInfo.projectType != 3
            ) {
              tips = "(" + this.$t("settingPanel.scksj3gqt") + ")";
            } else if (this.currentEdit.config.dataItem == "distance") {
              tips = "(" + this.$t("settingPanel.sckmmi2gqt") + ")";
            } else if (
              this.project.watchInfo.projectType == 3 &&
              ["temprature", "min_temp", "max_temp"].includes(
                this.currentEdit.config.dataItem
              )
            ) {
              if (this.currentEdit.config.unitFormat == 1) {
                tips = "(" + this.$t("settingPanel.scwendu1gqt") + ")";
              } else {
                tips = "(" + this.$t("settingPanel.scwendu2gqt") + ")";
              }
            } else if (
              this.project.watchInfo.projectType == 3 &&
              [
                "heartrate",
                "heart_rate",
                "blood_oxygen",
                "sunrise",// 11+1（前者为数字图片+冒号图片的数量，后者为单位的数量）
                "sunset",// 11+1（前者为数字图片+冒号图片的数量，后者为单位的数量）
                "max_hr", // 11+1（前者为数字图片+空数据图片的数量，后者为单位的数量）
                "min_hr", // 11+1
                "max_blo_oxy", // 11+1
                "min_blo_oxy", // 11+1
              ].includes(this.currentEdit.config.dataItem)
            ) {
              tips = "(" + this.$t("settingPanel.sc1gdwqt") + ")";
            } else if (
              this.project.watchInfo.projectType == 3 &&
              [
                "humidity", // 11+1
              ].includes(this.currentEdit.config.dataItem)
            ) {
              tips = "(" + this.$t("settingPanel.sc1gbfbqt") + ")";
            } else {
              tips = "(" + this.$t("settingPanel.sc1gdwqt") + ")";
            }
          }
          break;
        case "combine_widget":
          if (this.project.watchInfo.projectType == 3) {
            if (type == "number") {
              if (this.currentEdit.config.dataItem == "distance") {
                tips = "(" + this.$t("settingPanel.sc10gszqth1gxsdqt") + ")";
              } else if (
                ["temprature", "min_temp", "max_temp"].includes(
                  this.currentEdit.config.dataItem
                )
              ) {
                tips = "(" + this.$t("settingPanel.sc10gszqth1gfhqt") + ")";
              } else if (
                [
                  "heartrate",
                  "heart_rate",
                  "stress",
                  "blood_oxygen",
                  // 以下为思澈2025-10-20日新增
                  "sunrise",// 11+1（前者为数字图片+冒号图片的数量，后者为单位的数量）
                  "sunset",// 11+1（前者为数字图片+冒号图片的数量，后者为单位的数量）
                  "max_hr", // 11+1（前者为数字图片+空数据图片的数量，后者为单位的数量）
                  "min_hr", // 11+1
                  "min_stress", // 11
                  "max_stress", // 11
                  "max_blo_oxy", // 11+1
                  "min_blo_oxy", // 11+1
                  "aqi", // 11
                  "uvindex", // 11
                  "humidity", // 11+1
                ].includes(this.currentEdit.config.dataItem)
              ) {
                tips = "(" + this.$t("settingPanel.sc10gszqth1gksjqt") + ")";
              } else {
                tips = "(" + this.$t("settingPanel.sc10gszqt") + ")";
              }
            } else if (type == "units") {
              // if (
              //   this.currentEdit.config.dataItem === 'weather' &&
              //   this.project.watchInfo.projectType != 3
              // ) {
              //   tips = "(" + this.$t("settingPanel.scksj3gqt") + ")";
              // } else 
              if (this.currentEdit.config.dataItem == "distance") {
                tips = "(" + this.$t("settingPanel.sckmmi2gqt") + ")";
              } else if (
                this.project.watchInfo.projectType == 3 &&
                ["temprature", "min_temp", "max_temp"].includes(
                  this.currentEdit.config.dataItem
                )
              ) {
                if (this.currentEdit.config.unitFormat == 1) {
                  tips = "(" + this.$t("settingPanel.scwendu1gqt") + ")";
                } else {
                  tips = "(" + this.$t("settingPanel.scwendu2gqt") + ")";
                }
              } else if (
                this.project.watchInfo.projectType == 3 &&
                [
                  "heartrate",
                  "heart_rate",
                  "blood_oxygen",
                  "sunrise",// 11+1（前者为数字图片+冒号图片的数量，后者为单位的数量）
                  "sunset",// 11+1（前者为数字图片+冒号图片的数量，后者为单位的数量）
                  "max_hr", // 11+1（前者为数字图片+空数据图片的数量，后者为单位的数量）
                  "min_hr", // 11+1
                  "max_blo_oxy", // 11+1
                  "min_blo_oxy", // 11+1
                ].includes(this.currentEdit.config.dataItem)
              ) {
                tips = "(" + this.$t("settingPanel.sc1gdwqt") + ")";
              } else if (
                this.project.watchInfo.projectType == 3 &&
                [
                  "humidity", // 11+1
                ].includes(this.currentEdit.config.dataItem)
              ) {
                tips = "(" + this.$t("settingPanel.sc1gbfbqt") + ")";
              } else {
                tips = "(" + this.$t("settingPanel.sc1gdwqt") + ")";
              }
            }
          } else {
            if (type == "number") {
              if (this.currentEdit.config.style == 2) {
                tips = "(" + this.$t("settingPanel.sc10gszqth1gxsdqt") + ")";
              } else {
                tips = "(" + this.$t("settingPanel.sc10gszqt") + ")";
              }
            } else {
              tips = "(" + this.$t("settingPanel.sc1gtb") + ")";
            }
          }
          break;
        case "customProgress":
          if (this.project.watchInfo.projectType == 3) {
            tips =
              "(" +
              this.$t("settingPanel.scNgqt", {
                num: this.currentEdit.config.imageNum,
              }) +
              ")";
          } else {
            tips = "(" + this.$t("settingPanel.scNgqt", { num: 11 }) + ")";
          }
          break;
        case "weather":
          tips =
            "(" +
            this.$t("settingPanel.sctqtp", {
              num:
                this.project.watchInfo.projectType == 3
                  ? 20
                  : this.setting.weather.length,
            }) +
            ")";
          break;
        case "image":
          if (
            this.project.watchInfo.projectType == 3 &&
            this.currentEdit.config.tag == "image"
          ) {
            tips = "(" + this.$t("settingPanel.imageTip") + ")";
          }
          break;
      }
      return " " + tips;
    },
    imgSource(data) {
      let imgList = [];
      let pointerImg = [];
      switch (data.type) {
        case "scale":
          imgList = [...this.setting.scale];
          break;
        case "hour":
          if (this.project.watchInfo.projectType == 2) {
            pointerImg = this.setting.hourPointer.filter(
              (el) => el.images.length == 15
            );
          } else {
            pointerImg = [...this.setting.hourPointer];
          }
          break;
        case "minute":
          if (this.project.watchInfo.projectType == 2) {
            pointerImg = this.setting.minutePointer.filter(
              (el) => el.images.length == 15
            );
          } else {
            pointerImg = [...this.setting.minutePointer];
          }
          break;
        case "second":
          if (this.project.watchInfo.projectType == 2) {
            pointerImg = this.setting.secondPointer.filter(
              (el) => el.images.length == 15
            );
          } else {
            pointerImg = [...this.setting.secondPointer];
          }
          break;
      }
      if (
        data.type == "hour" ||
        data.type == "minute" ||
        data.type == "second"
      ) {
        pointerImg.forEach((el) => {
          el.images.forEach((item, _item) => {
            if (!_item) {
              imgList.push({
                ...item,
                images: el.images,
              });
            }
          });
        });
      }
      return imgList;
    },
    onFocus() {
      this.$store.dispatch("setKeyboard", false);
    },
    onInput() {
      this.$forceUpdate();
    },
    editName() {
      this.$store.dispatch("setKeyboard", true);
      this.editStatus = false;
      this.$store.dispatch("createProject", {
        dialName: this.project.dialName,
      });
    },
    changeType(type) {
      if (!type) return;
      if (this.currentEdit[type].length == 0) {
        this.$message(this.$t("settingPanel.ckjmysck"));
        return;
      }
      if (this.currentEdit.active != type) {
        this.currentEdit.active = type;
        this.changeStore();
      }
      if (!this.setting.scale.length && this.currentEdit.type == "scale") {
        UIService.getDialScale(this.project.watchInfo.deviceId).then((res) => {
          this.$store.dispatch("setSetting", {
            scale: res.result,
          });
        });
      }
      if (
        !this.setting.hourPointer.length &&
        this.currentEdit.type == "pointer"
      ) {
        UIService.getDialHourPointer(this.project.watchInfo.deviceId).then(
          (res) => {
            this.$store.dispatch("setSetting", {
              hourPointer: res.result || [],
            });
          }
        );
      }
      if (
        !this.setting.minutePointer.length &&
        this.currentEdit.type == "pointer"
      ) {
        UIService.getDialMinutePointer(this.project.watchInfo.deviceId).then(
          (res) => {
            this.$store.dispatch("setSetting", {
              minutePointer: res.result || [],
            });
          }
        );
      }
      if (
        !this.setting.secondPointer.length &&
        this.currentEdit.type == "pointer"
      ) {
        UIService.getDialSecondPointer(this.project.watchInfo.deviceId).then(
          (res) => {
            this.$store.dispatch("setSetting", {
              secondPointer: res.result || [],
            });
          }
        );
      }
      if (
        !this.setting.weatherIcon.length &&
        this.currentEdit.type == "weather" &&
        type == "default"
      ) {
        UIService.getDialWeather().then((res) => {
          if (this.setting.weather) {
            let defaultObj = this.currentEdit[this.currentEdit.active][0]; //这里是历史保存的default
            let selectedArr = [];
            if (defaultObj.imgs && defaultObj.imgs.length > 0) {
              selectedArr = defaultObj.imgs.map((item) => item.code);
            }

            let codeArr = this.setting.weather.map((item) => item.value); //这是根据设备型号所分配的天气列表
            let filterArr = res.result //这里是过滤出素材
              .map((item) => {
                item.active = false;
                return item;
              })
              .filter((item) => {
                if (selectedArr.includes(item.code)) {
                  item.active = true;
                }
                return codeArr.includes(item.code);
              });
            this.$store.dispatch("setSetting", {
              weatherIcon: filterArr || [],
            });
          } else {
            this.$store.dispatch("setSetting", {
              weatherIcon: [],
            });
          }
        });
      }
      if (!this.setting.icon.length && this.currentEdit.type == "image") {
        UIService.getDialIcon().then((res) => {
          this.$store.dispatch("setSetting", {
            icon: res.result.map((el) => {
              return { ...el, hide: true };
            }),
          });
        });
      }
    },
    showIconGroup(item) {
      item.hide = !item.hide;
    },
    // 选择天气素材
    selectWeatherIcon(index, iconIndex) {
      if (this.currentEdit.config.dataItem !== 'weather') {
        this.$message(this.$t("htupload.qxxzsjylhzxzsc"));
        return;
      }
      let weatherIconArr = this.setting.weatherIcon;
      let it = weatherIconArr[iconIndex];
      if (it.fileKey) {
        this.$store.dispatch("removeFiles", it.fileKey);
        this.$set(
          this.currentEdit.default[index],
          "imgs",
          this.currentEdit.default[index].imgs.filter((n) => n.id != it.fileKey)
        );
        delete it.fileKey;
        this.changeStore();
      } else {
        UIService.imageUrlToImageResult(it.url).then((res) => {
          let imgGroup = null;
          const _key = "files" + this.$store.state.files.index;
          let data = {
            ...res,
            id: _key,
            srcKey: _key,
            name: it.code + ".png",
            code: it.code,
          };
          it.fileKey = _key; //记录文件索引，删除使用
          this.$store.dispatch("addFiles", { [_key]: data.base64 });
          if (!imgGroup) {
            imgGroup = {
              name: "g" + this.$store.state.files.groupIndex,
              bpp: 16,
              format: data.base64.indexOf("png") == -1 ? "bmp" : "png",
            };
          }
          delete data.base64;
          if (this.currentEdit.default[index].imgs) {
            if (
              this.currentEdit.default[index].imgs.every(
                (n) => n.name != data.code
              )
            ) {
              this.currentEdit.default[index].imgs.push(data);
              this.currentEdit.default[index].imgGroup = imgGroup;
            }
          } else {
            this.currentEdit.default[index].imgs = [data];
          }
          this.changeStore();
        });
      }
      it.active = !it.active;
    },
    // 选择默认素材
    selectIcon(index, iconIndex, item, type) {
      if (this.currentEdit.default[index].active == iconIndex) {
        this.currentEdit.default[index].active = null;
        this.currentEdit.default[index].imgs = [];
        this.changeStore();
      } else {
        this.currentEdit.default[index].active = iconIndex;
        if (
          this.project.watchInfo.projectType == 2 &&
          (type == "hour" || type == "minute" || type == "second")
        ) {
          let imgPromis = [];
          item.images.forEach((el) => {
            imgPromis.push(UIService.imageUrlToImageResult(el.url));
          });
          Promise.all(imgPromis).then((res) => {
            let imgs = [];
            let imgGroup = null;
            res.forEach((el, _el) => {
              let _key = "files" + this.$store.state.files.index;
              let data = {
                ...el,
                id: _key,
                srcKey: _key,
                name: item.images[_el].fileName,
              };
              this.$store.dispatch("addFiles", { [_key]: data.base64 });
              if (!imgGroup) {
                imgGroup = {
                  name: "g" + this.$store.state.files.groupIndex,
                  bpp: 16,
                  format: el.base64.indexOf("png") == -1 ? "bmp" : "png",
                };
              }
              delete data.base64;
              imgs.push(data);
            });
            this.currentEdit.default[index].imgs = imgs;
            this.currentEdit.default[index].imgGroup = imgGroup;
            this.changeStore();
          });
        } else {
          UIService.imageUrlToImageResult(
            type == "image" ? item.url[0] : item.url
          ).then((res) => {
            const _key = "files" + this.$store.state.files.index;
            let data = {
              ...res,
              id: _key,
              srcKey: _key,
              // name: _key,
            };
            this.$store.dispatch("addFiles", { [_key]: data.base64 });
            delete data.base64;
            this.currentEdit.default[index].imgs = [data];

            if (
              this.currentEdit.type == "pointer" &&
              this.project.watchInfo.projectType != 2
            ) {
              this.currentEdit[this.currentEdit.active].forEach((el) => {
                el.config.cx =
                  el.imgs.length && Math.round(el.imgs[0].width / 2);
                el.config.cy =
                  el.imgs.length && Math.round(el.imgs[0].height - el.config.y);
              });
            }
            if (
              this.currentEdit.type == "image"
              // this.currentEdit.type == "image" ||
              // this.currentEdit.type == "scale"
            ) {
              this.currentEdit[this.currentEdit.active].forEach((el) => {
                this.currentEdit.config.w = el.imgs[0].width + 2;
                this.currentEdit.config.h = el.imgs[0].height + 2;
              });
            }
            this.changeStore();
          });
        }
      }
    },
    changeStore() {
      this.$store.dispatch("changeLayer", this.currentEdit);
      this.$store.dispatch("changeEdit", this.currentEdit);
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/settingsPanel.scss";

.panel {
  position: relative;
  margin: 0 10px;

  .panel-title {
    line-height: 40px;
    font-size: 14px;
    color: #cccccc;
  }

  .panel-content {
    margin-bottom: 10px;
  }
}

.defalut-menu {
  background: #353535;
  border: 0.5px dashed #666666;
  border-radius: 6px;
  line-height: 32px;
  margin: 30px 10px;
  padding: 0 5px;
  color: #fff;

  img {
    float: left;
    margin: 10px 5px;
  }
}

.noText {
  width: 100%;
  height: 100px;
  text-align: center;
  line-height: 100px;
  color: #fff;
  font-size: 14px;
  border: 1px dashed #666;
}

.activeStyle {
  cursor: pointer;
  border: 1px dashed #409eff !important;
}

.curson {
  cursor: pointer;
}

.lookBtn {
  float: right;
  margin-right: 10px;
  cursor: pointer;
  color: #409eff;
}

.hint {
  color: #fff;
  margin-bottom: 20px;
}

.table {
  color: #fff;

  tr {
    line-height: 25px;
  }

  .oneTd {
    min-width: 45px;
  }

  .twoTd {
    width: 120px;
  }
}

.footerBox {
  margin-top: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.watchInfoDialog {
  .el-input {
    width: 300px !important;
  }

  .el-textarea {
    ::v-deep .el-textarea__inner {
      color: #fff !important;
      background: #404040 !important;
      border-color: #4f4f4f !important;
    }
  }
}

.btnBox {
  ::v-deep .el-form-item__content {
    display: flex;
    justify-content: flex-end;
    align-items: center;
  }
}

.autoCompileBox {
  color: #fff;

  .autoCompileContent {
    .row {
      line-height: 50px;
      display: flex;
      justify-content: flex-start;
      align-items: flex-start;
    }

    .label {
      color: #fff;
      height: 50px;
      width: 160px;
      line-height: 1;
      font-size: 14px;
    }

    .oneRow {
      line-height: 1;
    }

    .value {
      color: #fff;

      .descBox {
        width: 500px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        p {
          width: 200px;
        }

        .des {
          flex: 1;
        }
      }

      .btn {
        position: relative;
        top: -25px;
        width: 110px;
        text-align: center;
        border: 1px solid #fff;
        background: #fff;
        color: #666;
        cursor: pointer;
      }

      ::v-deep .el-step__icon {
        position: relative;
        top: -14px;
      }

      ::v-deep .is-process {
        color: #fff;
      }

      ::v-deep .el-step__head.is-process {
        color: #303133;
      }
    }
  }
}
</style>



// WEBPACK FOOTER //
// src/components/layout/SettingsPanel.vue