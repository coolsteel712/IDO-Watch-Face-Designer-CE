import { MessageBox, Message } from 'element-ui';
import ProjectService from './ProjectService';
import WatchService from './WatchService';
import ResourceService from './ResourceService';
import ApiService from './ApiService';
import AppUtil from '@/utils/AppUtil';
import VeryFitTokenUtil, { VERYFIT_CONSOLE_CREDENTIALS } from '@/utils/VeryFitTokenUtil';
import router from '@/router';
import vm from '@/main.js';
import { mapLayerToComponents } from './uiProject/layerToComponents';
import { judgeError } from './uiProject/validateProjectExport';
import { handelColor } from './uiProject/transformUtils';

const UIService = {

  /*
   * 对比组件更新状态 返回值 true/false
   * **/
  isObjectValueEqual (a, b) {
    //取对象a和b的属性名
    let aProps = Object.keys(a);
    let bProps = Object.keys(b);
    //判断属性名的length是否一致
    if (aProps.length != bProps.length) {
      return false;
    }
    //循环取出属性名，再判断属性值是否一致
    for (let i = 0; i < aProps.length; i++) {
      let propName = aProps[i];
      if (propName != 'x' && propName != 'y') {
        if (a[propName] !== b[propName]) {
          return false;
        }
      }
    }
    return true;
  },
  /*
   * API错误信息处理
   * **/
  uiMessageError (res) {
    if (
      res.resStatus == 201010 &&
      (res.httpStatus == 400 || res.httpStatus == 403)
    ) {
      MessageBox.confirm(
        vm.$t('service.rwbcxm'),
        vm.$t('service.dlxxysx'), {
        confirmButtonText: vm.$t('service.cxdl'),
        cancelButtonText: vm.$t('service.qx'),
      }
      )
        .then(() => {
          router.push({
            name: 'login'
          });
        })
        .catch(() => { });
    } else {
      Message(res.message);
    }
  },
  /*
   * 创建新的工程
   * **/
  createNew (dialName, versionMsg, remark, author, watchInfo) {
    return ProjectService.createNew(dialName, versionMsg, remark, author, watchInfo);
  },

  /*
   * 打开本地工程
   * ProjectService.openFile(file).then((value => alert(value)))
   * **/
  openFile (file) {
    return ProjectService.openFile(file);
  },

  /*
   * 打开网络工程
   * **/
  openProjectbyId (id) {
    return ProjectService.getById(id);
  },

  /*
   * 获取最近工程项目
   * **/
  getRecentProjects (params) {
    return ProjectService.getDialProjects(params);
  },

  /*
   * 工程文件另存为
   * **/
  saveAs (projectConfig) {
    ProjectService.saveAs(UIService.uiDataToProjectData(projectConfig, false));
  },

  /*
   * 工程文件保存
   * **/
  saveProject (projectConfig) {
    return ProjectService.dialSave(
      UIService.uiDataToProjectData(projectConfig, false)
    );
  },
  /*
   * 工程文件更新
   * **/
  updateProject (projectConfig) {
    return ProjectService.dailUpdate(
      Math.round(projectConfig.project.projectId),
      UIService.uiDataToProjectData(projectConfig, false)
    );
  },
  /*
   * 获取所有手表型号
   * **/
  getDialAllModel () {
    return WatchService.getDialAllModel();
  },

  /*
   * 获取所有分配的设备列表
   * **/
  getDialAllDeviceList (params) {
    return WatchService.getDialAllDeviceList(params);
  },

  /*
   * 获取手表型号信息
   * **/
  getDialDevice (deviceId) {
    return WatchService.getDialDevice(deviceId);
  },

  /*
   * 根据设备信息同步 isLvgl / isSiCheSequence（仅写 Vuex，避免 localStorage 多 Tab 串数据）
   * */
  syncDevicePlatformFlags (deviceResult, firmwareName) {
    if (!deviceResult) {
      return;
    }
    vm.$store.dispatch('changeIsLvgl', deviceResult.isLvgl || false);
    const name = firmwareName || deviceResult.firmwareName || '';
    const isSiCheSequence =
      (deviceResult.deviceId == 'IDB05' && name == '875') ||
      (deviceResult.deviceId == 'KR05' && name == '8040') ||
      (deviceResult.deviceId == 'KR05' && name == '876') ||
      (deviceResult.deviceId == 'BF300P' && name == '8208');
    vm.$store.dispatch('changeIsSiCheSequence', isSiCheSequence);
  },

  /*
   * 导出表盘配置文件
   * isInstallDeviceOrSubmitTestOrSubmitTest  不传或者0表示导出  1表示一键下发  2表示提测  3表示自动编译 4表示一键下发新
   * **/
  export (projectConfig, isInstallDeviceOrSubmitTest) {
    const data = UIService.uiDataToProjectData(projectConfig, true);
    if (!data) {
      // 控件校验未通过时中止后续流程，并关闭对应 loading
      if (isInstallDeviceOrSubmitTest === 2) {
        vm.$store.dispatch('setSubmitTestLoading', false);
      }
      return;
    }
    if (
        data.bkg &&
        data.bkg.bgcolor &&
        (!data.bkg.imgs || data.bkg.imgs.length === 0)
      ) {
        data.bkg.imgs = [data.bgFiles];
      } else {
        if (data.bkg && data.bkg.bgcolor) {
          delete data.bkg.bgcolor;
        }
      }
      WatchService.dialExport(data, isInstallDeviceOrSubmitTest);
  },

  /*
   * 登陆
   * **/
  auth (username, password) {
    // if (username !== 'admin' || password !== 'admin') {
    //   return Promise.resolve({
    //     success: false,
    //     httpStatus: 200,
    //     resStatus: 200104,
    //     message: '账号或者密码错误',
    //     result: null
    //   });
    // }
    return ApiService.auth({
      username: vm.$encription(username),
      password: vm.$encription(password),
    });
  },

   /*
   * 获取veryFit控制台token
   * **/
  getVeryFitToken (username, password) {
    return ApiService.getVeryFitToken({
      username: vm.$encription(username),
      password: vm.$encription(password),
    });
  },

  /*
   * 获取 VeryFit 控制台 token（跨 Tab 共用缓存，避免重复登录导致其他 Tab token 失效）
   * forceRefresh: 忽略缓存强制重新登录（一般由 AppUtil 在 token 失效时触发）
   * */
  ensureVeryFitToken (username, password, options = {}) {
    const { forceRefresh = false } = options;
    const account = {
      username: username || VERYFIT_CONSOLE_CREDENTIALS.username,
      password: password || VERYFIT_CONSOLE_CREDENTIALS.password,
    };

    if (!forceRefresh) {
      const cached = VeryFitTokenUtil.getCached();
      if (cached) {
        vm.$store.dispatch('changeVeryFitToken', cached);
        return Promise.resolve({ success: true, result: cached, fromCache: true });
      }
    } else {
      VeryFitTokenUtil.clear();
      vm.$store.dispatch('changeVeryFitToken', '');
    }

    if (UIService._veryFitTokenInflight) {
      return UIService._veryFitTokenInflight;
    }

    UIService._veryFitTokenInflight = ApiService.getVeryFitToken({
      username: vm.$encription(account.username),
      password: vm.$encription(account.password),
    }).then((res) => {
      if (res.success && res.result) {
        vm.$store.dispatch('changeVeryFitToken', res.result);
      } else if (forceRefresh || !VeryFitTokenUtil.getCached()) {
        vm.$store.dispatch('changeVeryFitToken', '');
      }
      return res;
    }).finally(() => {
      UIService._veryFitTokenInflight = null;
    });

    return UIService._veryFitTokenInflight;
  },

  /*
   * 获取用户信息
   * **/
  getUserInfo () {
    return ApiService.getUserInfo();
  },

  /*
   * 清空无用的图片
   * **/
  clearFiles (history, files) {
    let images = {};
    history.forEach(data => {
      data.layer.forEach(el => {
        el.custom.forEach(item => {
          item.imgs.forEach(val => {
            if (files[val.srcKey]) {
              images[val.srcKey] = files[val.srcKey];
            }
          });
          if (item.languageImgs) {
            item.languageImgs.forEach(val => {
              if (files[val.srcKey]) {
                images[val.srcKey] = files[val.srcKey];
              }
            });
          }
          // 动画的gif图也要加入
          if (el.type == 'anima' && item.gifImgs) {
            item.gifImgs.forEach(val => {
              if (files[val.srcKey]) {
                images[val.srcKey] = files[val.srcKey];
              }
            });
          }
        });
        // 新增的多样式图片
        if (el.multiStyleDial && el.multiStyleDial.length > 0) {
          el.multiStyleDial.map(it => {
            it.customArr.forEach(item => {
              item.imgs.forEach(val => {
                if (files[val.srcKey]) {
                  images[val.srcKey] = files[val.srcKey];
                }
              });
              if (item.languageImgs) {
                item.languageImgs.forEach(val => {
                  if (files[val.srcKey]) {
                    images[val.srcKey] = files[val.srcKey];
                  }
                });
              }
            });
          })
        };
        el.default.forEach(item => {
          item.imgs.forEach(val => {
            if (files[val.srcKey]) {
              images[val.srcKey] = files[val.srcKey];
            }
          });
          if (item.languageImgs) {
            item.languageImgs.forEach(val => {
              if (files[val.srcKey]) {
                images[val.srcKey] = files[val.srcKey];
              }
            });
          }
        });
      });
      if(data.aodLayer){
        data.aodLayer.forEach(el => {
          el.custom.forEach(item => {
            item.imgs.forEach(val => {
              if (files[val.srcKey]) {
                images[val.srcKey] = files[val.srcKey];
              }
            });
            if (item.languageImgs) {
              item.languageImgs.forEach(val => {
                if (files[val.srcKey]) {
                  images[val.srcKey] = files[val.srcKey];
                }
              });
            }
            // 动画的gif图也要加入
            if (el.type == 'anima' && item.gifImgs) {
              item.gifImgs.forEach(val => {
                if (files[val.srcKey]) {
                  images[val.srcKey] = files[val.srcKey];
                }
              });
            }
          });
          // 新增的多样式图片
          if (el.multiStyleDial && el.multiStyleDial.length > 0) {
            el.multiStyleDial.map(it => {
              it.customArr.forEach(item => {
                item.imgs.forEach(val => {
                  if (files[val.srcKey]) {
                    images[val.srcKey] = files[val.srcKey];
                  }
                });
                if (item.languageImgs) {
                  item.languageImgs.forEach(val => {
                    if (files[val.srcKey]) {
                      images[val.srcKey] = files[val.srcKey];
                    }
                  });
                }
              });
            })
          };
          el.default.forEach(item => {
            item.imgs.forEach(val => {
              if (files[val.srcKey]) {
                images[val.srcKey] = files[val.srcKey];
              }
            });
            if (item.languageImgs) {
              item.languageImgs.forEach(val => {
                if (files[val.srcKey]) {
                  images[val.srcKey] = files[val.srcKey];
                }
              });
            }
          });
        });
      }
      // 进度条位数图
      Object.keys(data.processFiles).forEach(el => {
        data.processFiles[el].forEach(item => {
          images[item.srcKey] = files[item.srcKey];
        });
      });

      // 背景图
      if (data.project.bkg && data.project.bkg.imgs && data.project.bkg.imgs.length) {
        images[data.project.bkg.imgs[0].srcKey] =
          files[data.project.bkg.imgs[0].srcKey];
      }
      // 白天黑夜背景图
      if (data.project.bkg && data.project.bkg.sunswitch && data.project.bkg.sunswitch.length) {
        data.project.bkg.sunswitch.forEach(item => {
          if (item.imgs.length) {
            images[item.imgs[0].srcKey] = files[item.imgs[0].srcKey];
          }
        });
      }
      // 背景色位数图
      if (
        data.project.bkg &&
        data.project.bkg.bgcolor &&
        !data.project.bkg.imgs.length
      ) {
        images[data.bgFiles.srcKey] = files[data.bgFiles.srcKey];
      }

      // 背景帧序图（多张）
      if (data.project.bkg && data.project.bkg.bgType == 3 && data.project.bkg.imgs && data.project.bkg.imgs.length) {
        data.project.bkg.imgs.map(item => {
          images[item.srcKey] = files[item.srcKey];
        })
      }

      // 预览图
      if (data.project.previewImg && data.project.previewImg.srcKey) {
        images[data.project.previewImg.srcKey] =
          files[data.project.previewImg.srcKey];
      }

    });
    return images;
    // return projectConfig.files
  },

  /*
   * 工程文件转UI数据数据
   * **/

  projectDataToUiData (projectConfig) {
    const data = JSON.parse(JSON.stringify(projectConfig));
    return {
      user: {
        username: data.author
      },
      files: data.images,
      bgFiles: data.bgFiles,
      project: {
        bkg: data.bkg,
        previewImg: data.previewImg,
        projectId: data.projectId,
        resSize: data.resSize,
        watchInfo: data.watchInfo,
        items: data.components
      },
      layer: data.layer ? JSON.parse(data.layer) : [],
      aodLayer: data.aodLayer ? JSON.parse(data.aodLayer) : [],
      isAodDial: data.isAodDial,
      // aodDialActive: data.aodDialActive,
    };
  },


  /*
   * UI数据转工程文件数据
   * **/

  uiDataToProjectData (projectConfig, status) {
    // 数据校验
    if (status && judgeError(projectConfig)) {
      vm.$store.dispatch("setAutoCompileLoading", false);
      return false;
    }
    const data = JSON.parse(JSON.stringify(projectConfig));
    let layer = [...data.layer].filter(el => el.show);
    layer = this.judeSameImgGroup(layer, data.files);
    let aodLayer = [...data.aodLayer].filter(el => el.show);
    aodLayer = this.judeSameImgGroup(aodLayer, data.files);
    // 特殊处理 => 背景图如果只选了颜色  需要生成一张纯色图
    let bkg = data.project.bkg;
    if (bkg && bkg.show && bkg.bgcolor) {
      // bkg.imgs = [data.bgFiles];
      bkg.bgcolor = handelColor(bkg.bgcolor);
    }

    if (bkg && !bkg.imgs) {
      bkg.imgs = [];
    }

    return {
      previewImg: data.project.previewImg,
      bkg: bkg,
      bgFiles: data.bgFiles,
      resSize: data.project.resSize,
      hasError: false,
      projectId: data.project.projectId,
      dialName: data.project.dialName,
      versionMsg: data.project.versionMsg,
      remark: data.project.remark,
      author: data.project.author || data.user.username,
      watchInfo: data.project.watchInfo,
      isAodDial: data.isAodDial,
      // aodDialActive: data.aodDialActive,
      otaFaceId: projectConfig.otaFaceId,
      waitCompleteInfo: data.waitCompleteInfo,
      images: {
        ...this.clearFiles([data], data.files),
        index: data.files.index,
        groupIndex: data.files.groupIndex
      },
      layer: JSON.stringify(
        data.layer.map(el => {
          return {
            ...el,
            select: null
          };
        })
      ),
      aodLayer: JSON.stringify(
        data.aodLayer.map(el => {
          return {
            ...el,
            select: null
          };
        })
      ),
      components: mapLayerToComponents(layer, { vm, data }),
      aodComponents: mapLayerToComponents(aodLayer, { vm, data })
    };

  },


  /*
   * 数字切图图片复用
   * **/
  judeSameImgGroup (layer) {
    // if (!vm.$store.state.isLvgl) {
    //   // doui去除切图复用逻辑(还得清除原来重复的key，将它们修改掉)
    //   // 修改逻辑,这里正常复用，但是doui复用之后，针对有sameGroupName属性的，对其文件夹重新命名，所以这里是要注释掉的
    //   return layer;
    // }
    let copyLayer = JSON.parse(JSON.stringify(layer));
    let imgsGroup = {};
    // 第一遍循环获得当前控件组的集合
    copyLayer.forEach((el1, _el1) => {
      if (el1.show && (el1.type == 'data' || el1.type == 'date' || el1.type == 'clock')) {
        let currentImgsString = null; // 当前图片string
        let totalImgs1 = [];
        let imgGroup = '';
        // 合并图片
        el1[el1.active].forEach((item1, _item1) => {
          if (item1.show) {
            if (
              (el1.type == 'data' &&
                (el1.config.dataItem == 'calorie' ||
                  el1.config.dataItem == 'heartrate' ||
                  el1.config.dataItem == 'step' ||
                  el1.config.dataItem == 'distance')) ||
              item1.type == 'week' ||
              item1.type == 'apm'
            ) {
              // data控件，需要也要考虑单位是否一致;故需要把单位的图片一起加入比较
              if (!_item1) {
                totalImgs1 = item1.imgs;
              } else {
                if (el1.type == 'data') {
                  totalImgs1 = totalImgs1.concat(item1.imgs);
                } else {
                  totalImgs1 = totalImgs1;
                }
              }
            } else {
              totalImgs1 = totalImgs1.concat(item1.imgs);
            }
          }
        });
        currentImgsString = totalImgs1.map(val => val.md5b64).join('');
        copyLayer.forEach((el2, _el2) => {
          if (el2.show && (el2.type == 'data' || el2.type == 'date' || el2.type == 'clock')) {
            let totalImgs2 = [];
            el2[el2.active].forEach((item2, _item2) => {
              if (item2.show) {
                if (
                  (el2.type == 'data' &&
                    (el2.config.dataItem == 'calorie' ||
                      el2.config.dataItem == 'heartrate' ||
                      el2.config.dataItem == 'step' ||
                      el2.config.dataItem == 'distance')) ||
                  item2.type == 'week' ||
                  item2.type == 'apm'
                ) {
                  // data控件，需要也要考虑单位是否一致;故需要把单位的图片一起加入比较
                  if (!_item2) {
                    totalImgs2 = item2.imgs;
                  } else {
                    if (el2.type == 'data') {
                      totalImgs2 = totalImgs2.concat(item2.imgs);
                    } else {
                      totalImgs2 = totalImgs2;
                    }
                  }
                } else {
                  totalImgs2 = totalImgs2.concat(item2.imgs);
                }
              }
            });
            const compareImgsString = totalImgs2
              .map(val => val.md5b64)
              .join('');
            if (compareImgsString && currentImgsString) {
              if (compareImgsString.includes(currentImgsString)) {
                currentImgsString = compareImgsString;
                imgGroup =
                  el2[el2.active].find(val => val.imgGroup) &&
                  el2[el2.active].find(val => val.imgGroup).imgGroup;
              }
            }
          }
        });
        imgsGroup[currentImgsString] = imgGroup;
      }
    });
    // 第二遍循设置组并且设置count字段
    Object.keys(imgsGroup).forEach((group) => {
      let count = true;
      copyLayer.forEach(el => {
        if (el.show && (el.type == 'data' || el.type == 'date' || el.type == 'clock')) {
          let totalImgs = [];
          el[el.active].forEach((item, _item) => {
            if (
              (el.type == 'data' &&
                (el.config.dataItem == 'calorie' ||
                  el.config.dataItem == 'heartrate' ||
                  el.config.dataItem == 'step' ||
                  el.config.dataItem == 'distance')) ||
              item.type == 'week' ||
              item.type == 'apm'
            ) {
              totalImgs = !_item ? item.imgs : totalImgs;
            } else {
              totalImgs = totalImgs.concat(item.imgs);
            }
            // totalImgs = totalImgs.concat(item.imgs);
          });
          const currentImgsString = totalImgs.map(val => val.md5b64).join('');
          if (group.includes(currentImgsString)) {
            if (currentImgsString == group && count) {
              el.count = true;
              count = false;
            } else {
              el.count = false;
            }
            el.sameGroupName = imgsGroup[group];
          }
        }
      });
    });
    return copyLayer;
  },

  /*
   * 累加单层控件图片体积（layer / aodLayer 共用）
   * **/
  accumulateLayerFilesSize (layer, projectConfig) {
    let filesSize = 0;
    if (!layer || !layer.length) {
      return 0;
    }
    layer.forEach(el => {
      if (!el.show) {
        return;
      }
      el[el.active].forEach((item, _item) => {
        // 动态生成的进度条图片统计
        if (
          projectConfig.processFiles &&
          projectConfig.processFiles[item.id] &&
          (el.type == 'ring' ||
            el.type == 'ring3' ||
            el.type == 'progressbar')
        ) {
          projectConfig.processFiles[item.id].forEach(val => {
            filesSize += parseFloat(val.size) || 0;
          });
          return;
        }
        // 特殊处理 => 数据隐藏单位不计算大小
        if (
          el.type == 'data' &&
          el.config.follow === '-1' &&
          item.type == 'units'
        ) {
          return;
        }

        // 动画特殊处理
        if (item.type == 'anima') {
          // 动画-思澈点击切换图片选项的不计算图片大小
          if (projectConfig.project.watchInfo.projectType == 3 && el.config.mode == 2) {
            return;
          }
          // 动画-常规点击切换图片选项的不计算图片大小
          if (projectConfig.project.watchInfo.projectType != 3 && el.config.animatype == 'animaclickpic') {
            return;
          }
          // 思澈上传gif拆帧的图片不计算大小,只计算上传的gif图片大小
          if (projectConfig.project.watchInfo.projectType == 3 && item.gifImgs && item.gifImgs.length > 0) {
            item.gifImgs.forEach(val => {
              filesSize += parseFloat(val.size) || 0;
            });
            return;
          }
        }

        // 同组图片不计算大小
        if (!el.count && (el.type == 'data' || el.type == 'date' || el.type == 'clock')) {
          if (
            _item &&
            ((el.type == 'data' &&
              (el.config.dataItem == 'calorie' ||
                el.config.dataItem == 'heartrate' ||
                el.config.dataItem == 'step' ||
                el.config.dataItem == 'distance')) ||
              item.type == 'week' ||
              item.type == 'apm')
          ) {
            (item.imgs || []).forEach(val => {
              filesSize += parseFloat(val.size) || 0;
            });
          }
        } else {
          (item.imgs || []).forEach(val => {
            filesSize += parseFloat(val.size) || 0;
          });
        }
      });
    });
    return filesSize;
  },

  /*
   * 实时获取工程文件大小
   * **/
  countZipSize (projectConfig) {
    let filesSize = 0;
    let preoject = WatchService.countProfileSize(
      UIService.uiDataToProjectData(projectConfig, false),
      false
    );
    const layer = this.judeSameImgGroup(
      projectConfig.layer,
      projectConfig.files
    );
    // 基础图层图片统计
    filesSize += this.accumulateLayerFilesSize(layer, projectConfig);
    // AOD 息屏图层（导出时会一并打包，原先漏计）
    if (projectConfig.isAodDial && projectConfig.aodLayer && projectConfig.aodLayer.length) {
      const aodLayer = this.judeSameImgGroup(
        projectConfig.aodLayer,
        projectConfig.files
      );
      filesSize += this.accumulateLayerFilesSize(aodLayer, projectConfig);
    }
    // 预览图统计
    if (projectConfig.project.previewImg) {
      filesSize += parseFloat(projectConfig.project.previewImg.size) || 0;
    }
    // 背景图统计
    if (projectConfig.project.bkg && projectConfig.project.bkg.show) {
      const bkg = projectConfig.project.bkg;
      // 纯色背景导出时会带上生成的纯色图，大小需要一并计入，避免超限校验失真
      if (bkg.bgType == 0) {
        if (bkg.bgcolor && projectConfig.bgFiles) {
          filesSize += parseFloat(projectConfig.bgFiles.size) || 0;
        }
      }
      if (bkg.bgType == 1) {
        if (bkg.imgs && bkg.imgs.length > 0) {
          bkg.imgs.forEach(el => {
            filesSize += parseFloat(el.size) || 0;
          });
        } else if (bkg.bgcolor && projectConfig.bgFiles) {
          filesSize += parseFloat(projectConfig.bgFiles.size) || 0;
        }
      }
      if (bkg.bgType == 2) {
        // sunswitch 为数组：[{ imgs: [...] }, { imgs: [...] }]
        if (bkg.sunswitch && bkg.sunswitch.length) {
          let hasSunImgs = false;
          bkg.sunswitch.forEach(item => {
            if (item.imgs && item.imgs.length > 0) {
              hasSunImgs = true;
              item.imgs.forEach(el => {
                filesSize += parseFloat(el.size) || 0;
              });
            }
          });
          if (!hasSunImgs && bkg.bgcolor && projectConfig.bgFiles) {
            filesSize += parseFloat(projectConfig.bgFiles.size) || 0;
          }
        } else if (bkg.bgcolor && projectConfig.bgFiles) {
          filesSize += parseFloat(projectConfig.bgFiles.size) || 0;
        }
      }
      // 帧序 / GIF 背景
      if (bkg.bgType == 3 || bkg.bgType == 4) {
        if (bkg.imgs && bkg.imgs.length > 0) {
          bkg.imgs.forEach(el => {
            filesSize += parseFloat(el.size) || 0;
          });
        }
      }
    }
    return Math.round(((filesSize + preoject) / 1024) * 100) / 100;
  },

  getDialColors (deviceId) {
    return WatchService.getDialColors(deviceId);
  },

  /*
   * API 获取设备型号所支持的功能参数
   **/
  getDialFunction (params) {
    return WatchService.getDialFunction(params);
  },

  /*
   * API 获取设备型号所支持的天气列表
   **/
  getWeatherList (deviceId, firmwareId) {
    return WatchService.getWeatherList(deviceId, firmwareId);
  },


  /*
   * API 获取设备型号所支持的数据类型
   **/
  getDialDataType (deviceId, controlCode) {
    return WatchService.getDialDataType(deviceId, controlCode);
  },

  /*
   * API 获取数据类型下的数据项
   **/
  getDialDataOption (data) {
    return WatchService.getDialDataOption(data);
  },

  /*
   * 获取设备型号所支持的功能数据类型，用于进度和圆环
   **/
  getDialFuncDataType (params) {
    return WatchService.getDialFuncDataType(params.deviceId);
  },
  /*
   * 获取设备型号所支持的功能数据类型，用于图形
   **/
  getDialDataPointerFuncDataType (params) {
    return WatchService.getDialDataPointerFuncDataType(params.deviceId);
  },
  /*
   * 画出环形进度的协议文件
   * */
  getDrawRingWidgetImageToImageResult (widgetWidth, progressWidth, filePrefix) {
    //debugger
    return ResourceService.drawRingWidgetImageToImageResult(
      widgetWidth,
      progressWidth,
      filePrefix
    );
  },

  /*
   * 画出icon透明图标
   * */
  getDrawIconOpacityToImageResult (widgetWidth, widgetHeight, filePrefix) {
    return ResourceService.drawIconOpacityToImageResult(
      widgetWidth,
      widgetHeight,
      // '#ffffff',
      // false,
      filePrefix,
    );
  },

  /*
   * 画出环形进度底槽背景的协议文件
   * */
  getDrawRingWidgetBGImageToImageResult (
    widgetWidth,
    progressWidth,
    round,
    start,
    end,
    filePrefix
  ) {
    //debugger
    return ResourceService.drawRingWidgetBGImageToImageResult(
      widgetWidth,
      progressWidth,
      round,
      start,
      end,
      filePrefix
    );
  },

  /*
   * 画出环形进度的圆点协议文件
   * */
  getDrawRingWidgetDotImageToImageResult (dotWidth, filePrefix) {
    return ResourceService.drawRingWidgetDotImageToImageResult(
      dotWidth,
      filePrefix
    );
  },
  /*
   * 画出条形进度的协议文件
   * */
  drawBarWidgetImageToImageResult (widgetWidth, widgetHeight, filePrefix, type) {
    return ResourceService.drawBarWidgetImageToImageResult(
      widgetWidth,
      widgetHeight,
      // '#ffffff',
      // false,
      filePrefix,
      type
    );
  },

  /*
   * 画出条形进度带两边圆头的协议文件
   * */
  drawBarWidgetWithDotImageToImageResult (
    widgetWidth,
    widgetHeight,
    filePrefix,
    type,
  ) {
    return ResourceService.drawBarWidgetWithDotImageToImageResult(
      widgetWidth,
      widgetHeight,
      // '#ffffff',
      // true,
      filePrefix,
      type
    );
  },

  /*
   * 画出条形半个圆头的协议文件
   * */
  drawBarWidgetSemicircleDotImageToImageResult (diameter, orientation, oneOrTwo, filePrefix) {
    return ResourceService.drawBarWidgetSemicircleDotImageToImageResult(
      diameter,
      orientation,
      oneOrTwo,
      filePrefix
    );
  },

  /*
   * 获取url的Image并return ImageResult json
   * */
  imageUrlToImageResult (url, fileName) {
    return new Promise(resolve => {
      ResourceService.imageUrlToImageResult(url, fileName).then(imgRes => {
        if (imgRes.format === 'png' || imgRes.format === 'PNG') {
          imgRes.bpp = 16;
        }
        resolve(imgRes);
      });
    });
  },

  get3RingData (w, bw, sp) {
    return AppUtil.get3RingData(w, bw, sp);
  },
  /*
   * API 获取指针（时针）素材
   * **/
  getDialHourPointer (deviceId) {
    return WatchService.getDialHourPointer(deviceId);
  },

  /*
   * API 获取指针（分针）素材
   * **/
  getDialMinutePointer (deviceId) {
    return WatchService.getDialMinutePointer(deviceId);
  },

  /*
   * API 获取指针（秒针）素材
   * **/
  getDialSecondPointer (deviceId) {
    return WatchService.getDialSecondPointer(deviceId);
  },

  /*
   * API 获取天气素材
   * **/
  getDialWeather () {
    return WatchService.getDialWeather()
  },

  /*
   * API 提测
   * **/
  getDialSubmitTest (params) {
    return WatchService.getDialSubmitTest(params)
  },

  /*
   * API 获取所有项目列表（提测时所选择的项目列表）
   * **/
  getAllSubmitTestProjectList () {
    return WatchService.getAllSubmitTestProjectList()
  },

  /*
   * API 获取表盘素材
   **/
  getDialScale (deviceId) {
    return WatchService.getDialScale(deviceId);
  },
  /*
   * API 获取表带素材
   **/
  getDialWatchband (deviceId) {
    return WatchService.getDialWatchband(deviceId);
  },
  getDialIcon () {
    return WatchService.getDialIcon();
  },

  countParentXYWH (childs) {
    return AppUtil.countParentXYWH(childs);
  },

  calcWAndH (_edit) {
    return AppUtil.calcWAndH(_edit);
  },

  //更改系统默认语言
  updateLanguage (params) {
    return ApiService.updateLanguage(params);
  },
  //反馈
  userAddFeedback (params) {
    return ApiService.userAddFeedback(params);
  },

  //反馈
  getDialInfo (params) {
    return ApiService.getDialInfo(params);
  },
};

export default UIService;


// WEBPACK FOOTER //
// ./src/service/UIService.js