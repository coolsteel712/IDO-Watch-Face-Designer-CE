import saveAs from 'file-saver';
import ApiService from './ApiService';
import vm from '@/main.js';
/*
 * 工程协议服务类
 * Author: LK
 * **/
const ProjectService = {
  /*
   * 创建新的工程
   * **/
  createNew (dialName,versionMsg,remark, author, watchInfo) {
    return {
      projectId: 0,
      dialName: dialName ? dialName : vm.$t('service.xjbp'),
      author: author ? author : 'admin',
      versionMsg: versionMsg ? versionMsg : 1,
      remark: remark ? remark : '',
      watchInfo: watchInfo,
      resSize: 0.15,
      hasError: false,
      errors: []
    };
  },

  /*
   * 打开本地工程
   * ProjectService.openFile(file).then((value => alert(value)))
   * **/
  openFile (file) {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.readAsText(file);
      reader.onload = () => {
        resolve(JSON.parse(reader.result));
      };
    });
  },

  /*
   * 工程文件另存为
   * **/
  saveAs (projectConfig) {
    const fileName =
      (projectConfig.dialName ? projectConfig.dialName : vm.$t('service.wmmbp')) +
      '.piwf';
    const textBlob = new Blob([JSON.stringify(projectConfig)], {
      type: 'text/plain;charset=utf-8'
    });
    saveAs(textBlob, fileName);
  },

  /*
   * API 保存新工程到服务器,返回工程id
   * **/
  dialSave (projectConfig) {
    return ApiService.dialSave({
      deviceId: projectConfig.watchInfo.deviceId,
      firmwareId: projectConfig.watchInfo.firmwareId,
      deviceName: projectConfig.watchInfo.deviceName,
      dialName: projectConfig.dialName,
      author: projectConfig.author,
      remark: projectConfig.remark,
      versionMsg: projectConfig.versionMsg,
      isAodDial: projectConfig.isAodDial,
      // aodDialActive: projectConfig.aodDialActive,
      dialSize: projectConfig.resSize, //kb
      projectPackage: JSON.stringify(projectConfig)
    });
  },

  /*
   * API 保存新工程到服务器,返回工程id
   * **/
  dailUpdate (id, projectConfig) {
    let previewImg = '';
    if (projectConfig.previewImg) {
      previewImg =
        projectConfig.images[projectConfig.previewImg.srcKey];
    }
    return ApiService.dialUpdate({
      id: id,
      deviceId: projectConfig.watchInfo.deviceId,
      firmwareId: projectConfig.watchInfo.firmwareId,
      firmwareName: projectConfig.watchInfo.firmwareName,
      deviceName: projectConfig.watchInfo.deviceName,
      dialName: projectConfig.dialName,
      author: projectConfig.author,
      remark: projectConfig.remark,
      versionMsg: projectConfig.versionMsg,
      isAodDial: projectConfig.isAodDial,
      // aodDialActive: projectConfig.aodDialActive,
      dialSize: projectConfig.resSize, //kb
      projectPackage: JSON.stringify(projectConfig),
      dialPreview: previewImg,
      otaFaceId: projectConfig.otaFaceId,
      waitCompleteInfo: projectConfig.waitCompleteInfo
    });
  },

  /*
   * API 根据id获取工程配置信息
   * **/
  getById (id) {
    return ApiService.getDialById({
      id: id
    });
  },

  /*
   * API 获取最近编辑的top10项目文件
   **/
  getDialProjects (params) {
    return ApiService.getDialProjects(params);
  }
};

export default ProjectService;



// WEBPACK FOOTER //
// ./src/service/ProjectService.js