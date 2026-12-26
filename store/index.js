import Vue from 'vue';
import Vuex from 'vuex';
import i18n from '@/lang/index.js';
import VeryFitTokenUtil from '@/utils/VeryFitTokenUtil';
Vue.use(Vuex);

// 目前设计器上支持的手表平台区分：常规（矩芯、doui）和 思澈（思澈常规版，思澈序帧版）
// projectConfig.watchInfo.projectType == 3 指的是思澈平台，除3之外的目前均归类为常规
// isLvgl == true 通常指的是常规里面的doui版本
// isSiCheSequence == true 通常指的是思澈帧序版，判断此条件的前提是projectConfig.watchInfo.projectType == 3

const store = new Vuex.Store({
  state: {
    // needAdd24BitDeviceIdArr: ['gt02', 'mp02', 'gtx03', 'gtx05', 'gtx06', 'ks2a', 'ks2b', 'gtx10', 'gtx15', 'gtx15lite', 'gtx16', 'gtx18', 'gtx19', 'realmewatchs2', 'tit20'],
    IDWDeviceIdArr: ['IDW13', 'IDW13plus', 'IDW15', 'IDW16', 'IDW17', 'IDW18', 'IDW19', 'IDW20', 'IDW21', 'IDW25', 'IDW26', 'IDS01', 'IDS03', 'GTX09'],//需要全部写大写型号，后面匹配是转大写型号匹配的
    isLvgl: false,
    isSiCheSequence: false,
    veryFitToken: VeryFitTokenUtil.getCached() || '',
    isAodDial: false, //当前表盘类型是否为aod表盘（aod类型的表盘由亮屏表盘和息屏表盘2个表盘组成，其他表盘只有一个）
    aodDialActive: 1, //isAodDial为true时可用，aod表盘当前正在编辑的是 ？ 1表示亮屏表盘，2表示息屏表盘
    socket: "",
    stepId: 0,
    user: {
      username: ''
    },
    setting: {
      color: [],
      image: [],
      progressDataType: [],
      cusProgressDataType: [],
      dataPointerDataType: [],
      ringDataType: [],
      meterDataType: [],
      hourPointer: [],
      minutePointer: [],
      secondPointer: [],
      scale: [],
      icon: [],
      weather: [],
      weatherIcon: [],
    },
    files: {
      index: 2,
      groupIndex: 2
    },
    processFiles: {},
    bgFiles: {},
    project: {
      isSave: false,
      lastSave: '',
      resSize: 0,
      previewImg: null,
      bkg: null,
      watchInfo: {}
    },
    edit: {},
    layer: [], // 亮屏表盘或者非aod表盘数据
    aodLayer: [],// 息屏表盘数据
    history: [],
    reload: true,
    scale: 100,
    preview: false,
    keyboard: true, // 编辑状态下禁止keyboard
    copyComponents: null,
    pressing: false,
    keyboardType: '',
    checkedLayer: [],
    checkedChildLayer: [],
    guide: false,
    shifting: false,
    dragging: false,
    fankuiDialogVisible: false,
    fontsArr: [
      {
        label: 'System Default',
        value: 'OPPOSans',
      },
      {
        label: 'Bebas',
        value: 'Bebas',
      },
      {
        label: 'hemi_head',
        value: 'hemi_head',
      },
      {
        label: 'MiSans-Bold',
        value: 'MiSans-Bold',
      },
      {
        label: 'MiSans-Demibold',
        value: 'MiSans-Demibold',
      },
      {
        label: 'MiSans-ExtraLight',
        value: 'MiSans-ExtraLight',
      },
      {
        label: 'MiSans-Heavy',
        value: 'MiSans-Heavy',
      },
      {
        label: 'MiSans-Light',
        value: 'MiSans-Light',
      },
      {
        label: 'MiSans-Medium',
        value: 'MiSans-Medium',
      },
      {
        label: 'MiSans-Normal',
        value: 'MiSans-Normal',
      },
      {
        label: 'MiSans-Regular',
        value: 'MiSans-Regular',
      },
      {
        label: 'MiSans-Semibold',
        value: 'MiSans-Semibold',
      },
      {
        label: 'MiSans-Thin',
        value: 'MiSans-Thin',
      },
      {
        label: 'TacticSans-Med',
        value: 'TacticSans-Med',
      },
      {
        label: 'UniSansHeavyItalic',
        value: 'UniSansHeavyItalic',
      },
      {
        label: 'RobotoMedium',
        value: 'RobotoMedium',
      },
    ],
    submitTestData: {
      dialogVisible: false,
    },
    submitTestType:1,
    autoCompileLoading: false,
    submitTestLoading: false,
    websocketIp: '',
    bindTextNew:'',
    bindLoading:false,
    compileStatus:'',
    watchFile:'',
    sicheZipFile:'',
    waitCompleteInfo: '',
    otaFaceId: '',
  },
  mutations: {
    changeOtaFaceId (state, data) {
      state.otaFaceId = data || '';
    },
    changeWaitCompleteInfo (state, data) {
      state.waitCompleteInfo = data || '';
    },
    changeWatchFiles (state, data) {
      state.watchFile = data;
    },
    changeSiCheZipFile (state, data) {
      state.sicheZipFile = data;
    },
    changeCompileStatus (state, data) {
      state.compileStatus = data;
    },
    changeWebsocketIp (state, data) {
      state.websocketIp = data;
    },
    changeBindTextNew (state, data) {
      state.bindTextNew = data;
    },
    changeBindLoading (state, data) {
      state.bindLoading = data;
    },
    changeSubmitTestData (state, data) {
      state.submitTestData = data;
    },
    changeSubmitTestType (state, data) {
      state.submitTestType = data;
    },
    changeSubmitTestDialogDialogVisible (state, data) {
      state.submitTestData.dialogVisible = data;
    },
    changeSocket (state, data) {
      state.socket = data;
    },
    changeIsLvgl (state, data) {
      state.isLvgl = data;
    },
    changeIsSiCheSequence (state, data) {
      state.isSiCheSequence = data;
    },
    changeVeryFitToken (state, data) {
      state.veryFitToken = data || '';
    },
    // 图层
    deleteLayer (state, data) {
      const targetArray = state.aodDialActive == 2 ? state.aodLayer : state.layer;

      const index = targetArray.findIndex(el => el.id === data.id);
      if (index > -1) {
        targetArray.splice(index, 1);//splice会直接修改原数组，所以这里不需要再赋值给state.layer或者state.aodLayer
      }
    },
    changeLayer (state, data) {
      const isAod = state.aodDialActive == 2; // 是否为息屏表盘
      const targetArray = isAod ? state.aodLayer : state.layer;
      const targetStateKey = isAod ? 'aodLayer' : 'layer';

      const processedArray = targetArray.map((el) => {
        return el.id == data.id ? data : { ...el, reload: false };
      });

      state[targetStateKey] = JSON.parse(JSON.stringify(processedArray));
    },
    addLayer (state, data) {
      const targetStateKey = state.aodDialActive == 2 ? 'aodLayer' : 'layer';
      state[targetStateKey].unshift(data);
    },
    // 编辑
    changeEdit (state, data) {
      state.edit = JSON.parse(JSON.stringify(data));
    },
    // 是否是AOD表盘
    changeIsAodDial (state, data) {
      state.isAodDial = JSON.parse(JSON.stringify(data));
    },
    changeAodDialActive (state, data) {
      state.aodDialActive = JSON.parse(JSON.stringify(data));
    },
    // 图片
    addFiles (state, data) {
      state.files.index += 1;
      state.files.groupIndex += 1;
      state.files = Object.assign(state.files, data);
    },
    removeFiles (state, data) {
      if (state.files[data]) {
        delete state.files[data]
      }
    },
    resetFiles (state, data) {
      state.files = Object.assign(
        { index: state.files.index, groupIndex: state.files.groupIndex },
        data
      );
    },
    // project
    createProject (state, data) {
      state.project = Object.assign(state.project, data);
    },
    setUserInfo (state, data) {
      state.user = Vue.set(state, 'user', data);
    },
    // 设置store
    resetStore (state, data) {
      state.user = data.user
        ? JSON.parse(JSON.stringify(data.user))
        : state.user;
      state.files = data.files
        ? Object.assign(
          {
            index: data.files.index || 1,
            groupIndex: data.files.groupIndex || 1
          },
          JSON.parse(JSON.stringify(data.files))
        )
        : state.files;
      state.project = data.project
        ? Object.assign(state.project, data.project)
        : state.project;
      state.layer = data.layer
        ? JSON.parse(JSON.stringify(data.layer))
        : state.layer;
      state.aodLayer = data.aodLayer
        ? JSON.parse(JSON.stringify(data.aodLayer))
        : state.aodLayer;
      state.isAodDial = data.isAodDial != undefined ? data.isAodDial : state.isAodDial;
      state.aodDialActive = data.aodDialActive ? data.aodDialActive : state.aodDialActive;
    },
    // 清空store（保留当前登录用户信息）
    clearStore (state) {
      const preservedUser = state.user;
      state.stepId = 0;
      state.setting = {
        color: [],
        image: [],
        progressDataType: [],
        cusProgressDataType: [],
        dataPointerDataType: [],
        ringDataType: [],
        meterDataType: [],
        hourPointer: [],
        minutePointer: [],
        secondPointer: [],
        scale: [],
        icon: [],
        weather: [],
        weatherIcon: []
      };
      state.files = {
        index: 0,
        groupIndex: 0
      };
      state.processFiles = {};
      state.bgFiles = {};
      state.project = {
        isSave: false,
        lastSave: '',
        resSize: 0,
        previewImg: null,
        bkg: null,
        watchInfo: {}
      };
      state.edit = {};
      state.isAodDial = false;
      state.aodDialActive = 1;
      state.layer = [];
      state.aodLayer = [];
      state.history = [];
      state.reload = true;
      state.scale = 100;
      state.preview = false;
      state.keyboard = true; // 编辑状态下禁止keyboard
      state.copyComponents = null;
      state.pressing = false;
      state.keyboardType = '';
      state.checkedLayer = [];
      state.checkedChildLayer = [];
      state.guide = false;
      state.dragging = false;
      state.otaFaceId = '';
      state.waitCompleteInfo = '';
      state.isLvgl = false;
      state.isSiCheSequence = false;
      state.submitTestData = { dialogVisible: false };
      state.user = preservedUser;
    },
    // 刷新
    setReload (state) {
      state.reload = false;
    },
    // 放大缩小
    setScale (state, data) {
      state.scale = data;
    },
    // 历史记录
    setHistory (state, data) {
      state.stepId += 1;
      const _state = JSON.parse(JSON.stringify(data));
      delete _state.setting;
      delete _state.files;
      delete _state.history;
      // debugger
      if (!state.history.length) {
        state.history.push(_state);
      } else if (
        state.history[state.history.length - 1].stepId ==
        _state.stepId - 1
      ) {
        state.history.push(_state);
      } else {
        state.history = state.history.slice(0, _state.stepId - 1);
        state.stepId = state.history[state.history.length - 1].stepId + 1;
        state.history.push({ ..._state, stepId: state.stepId });
      }
      // 历史数据只保留10条 避免浏览器存储大量图片素材 导致浏览器性能下降
      if (state.history.length > 10) {
        state.history = state.history.splice(
          state.history.length - 10,
          state.history.length - 1
        );
      }
    },
    setForBack (state, data) {
      const _state = JSON.parse(JSON.stringify(data));
      Object.keys(state).forEach(el => {
        if (el != 'setting' && el != 'files' && el != 'history') {
          state[el] = _state[el];
        }
      });
    },
    setForGo (state, data) {
      const _state = JSON.parse(JSON.stringify(data));
      Object.keys(state).forEach(el => {
        if (
          el != 'setting' &&
          el != 'files' &&
          el != 'history' &&
          el != 'stepId'
        ) {
          state[el] = _state[el];
        }
      });
      state.stepId += 1;
    },
    // 预览
    setPreview (state, data) {
      state.preview = data;
    },
    setCopyComponents (state, data) {
      state.copyComponents = data;
    },
    setPressing (state, data) {
      state.pressing = data;
    },
    setKeyboard (state, data) {
      state.keyboard = data;
    },
    setCheckedLayer (state, data) {
      state.checkedLayer = data;
    },
    setCheckedChildLayer (state, data) {
      state.checkedChildLayer = data;
    },
    setSetting (state, data) {
      state.setting = Object.assign(state.setting, data);
    },
    setProcessFiles (state, data) {
      state.processFiles = Object.assign(state.processFiles, data);
    },
    setBgFiles (state, data) {
      state.bgFiles = Object.assign({}, data);
    },
    setGuide (state, data) {
      state.guide = data;
    },
    setShifting (state, data) {
      state.shifting = data;
    },
    setDragging (state, data) {
      state.dragging = data;
    },
    setFankuiDialogVisible (state, data) {
      state.fankuiDialogVisible = data;
    },
    setAutoCompileLoading (state, data) {
      state.autoCompileLoading = data;
    },
    setSubmitTestLoading (state, data) {
      state.submitTestLoading = data;
    },
  },
  actions: {
    changeWaitCompleteInfo (state, data) {
      this.commit('changeWaitCompleteInfo', data);
    },
    changeOtaFaceId (state, data) {
      this.commit('changeOtaFaceId', data);
    },
    changeWatchFiles (state, data) {
      this.commit('changeWatchFiles', data);
    },
    changeSiCheZipFile (state, data) {
      this.commit('changeSiCheZipFile', data);
    },
    changeCompileStatus (state, data) {
      this.commit('changeCompileStatus', data);
    },
    changeWebsocketIp (state, data) {
      this.commit('changeWebsocketIp', data);
    },
    changeBindTextNew (state, data) {
      this.commit('changeBindTextNew', data);
    },
    changeBindLoading (state, data) {
      this.commit('changeBindLoading', data);
    },
    changeSubmitTestData (state, data) {
      this.commit('changeSubmitTestData', data);
    },
    changeSubmitTestType (state, data) {
      this.commit('changeSubmitTestType', data);
    },
    changeSubmitTestDialogDialogVisible (state, data) {
      this.commit('changeSubmitTestDialogDialogVisible', data);
    },
    changeSocket (state, data) {
      this.commit('changeSocket', data);
    },
    // 图层
    deleteLayer (state, data) {
      this.commit('deleteLayer', data);
    },
    changeLayer (state, data) {
      this.commit('changeLayer', data);
    },
    changeIsLvgl (state, data) {
      this.commit('changeIsLvgl', data);
    },
    changeIsSiCheSequence (state, data) {
      this.commit('changeIsSiCheSequence', data);
    },
    changeVeryFitToken (state, data) {
      if (data) {
        VeryFitTokenUtil.setCached(data);
      } else {
        VeryFitTokenUtil.clear();
      }
      this.commit('changeVeryFitToken', data);
    },
    addLayer (state, data) {
      this.commit('addLayer', data);
    },
    // 编辑
    changeEdit (state, data) {
      this.commit('changeEdit', data);
    },
    // 是否是AOD表盘
    changeIsAodDial (state, data) {
      this.commit('changeIsAodDial', data);
    },
    changeAodDialActive (state, data) {
      this.commit('changeAodDialActive', data);
    },
    // 图片
    addFiles (state, data) {
      this.commit('addFiles', data);
    },
    removeFiles (state, data) {
      this.commit('removeFiles', data);
    },
    resetFiles (state, data) {
      this.commit('resetFiles', data);
    },
    // project
    createProject (state, data) {
      this.commit('createProject', data);
    },
    setUserInfo (state, data) {
      if (data && data.language) {
        i18n.locale = data.language;
        localStorage.setItem("language", data.language);
      }
      this.commit('setUserInfo', data);
    },
    // 设置store
    resetStore (state, data) {
      this.commit('resetStore', data);
    },
    // 清空store
    clearStore () {
      this.commit('clearStore');
    },
    // 刷新
    setReload () {
      this.commit('setReload');
    },
    // 放大缩小
    setScale (state, data) {
      this.commit('setScale', data);
    },
    // 历史记录
    setHistory (state, data) {
      this.commit('setHistory', data);
    },
    setForBack (state, data) {
      this.commit('setForBack', data);
    },
    setForGo (state, data) {
      this.commit('setForGo', data);
    },
    // 预览
    setPreview (state, data) {
      this.commit('setPreview', data);
    },
    setCopyComponents (state, data) {
      this.commit('setCopyComponents', data);
    },
    setPressing (state, data) {
      this.commit('setPressing', data);
    },
    setKeyboard (state, data) {
      this.commit('setKeyboard', data);
    },
    setCheckedLayer (state, data) {
      this.commit('setCheckedLayer', data);
    },
    setCheckedChildLayer (state, data) {
      this.commit('setCheckedChildLayer', data);
    },
    setSetting (state, data) {
      this.commit('setSetting', data);
    },
    // 设置进度条动态生成图片数据
    setProcessFiles (state, data) {
      this.commit('setProcessFiles', data);
    },
    setBgFiles (state, data) {
      this.commit('setBgFiles', data);
    },
    setGuide (state, data) {
      this.commit('setGuide', data);
    },
    setShifting (state, data) {
      this.commit('setShifting', data);
    },
    setDragging (state, data) {
      this.commit('setDragging', data);
    },
    setFankuiDialogVisible (state, data) {
      this.commit('setFankuiDialogVisible', data);
    },
    setAutoCompileLoading (state, data) {
      this.commit('setAutoCompileLoading', data);
    },
    setSubmitTestLoading (state, data) {
      this.commit('setSubmitTestLoading', data);
    }
  }
});

export default store;



// WEBPACK FOOTER //
// ./src/store/index.js