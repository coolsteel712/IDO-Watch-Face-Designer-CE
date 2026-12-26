import saveAs from 'file-saver'
import JSZip from 'jszip';
import ApiService from './ApiService';
import UIService from './UIService';
import ProtocolUtil from '../utils/ProtocolUtil';
import ProtocolUtilSiChe from '../utils/ProtocolUtilSiChe';
import '../config'
import AppUtil from '../utils/AppUtil';
import store from '@/store/index';
import vm from '@/main.js';
import ImageUtil from '../utils/ImageUtil';

const finishSubmitTestFlow = (options = {}) => {
  const { closeDialog = true } = options;
  store.dispatch('setSubmitTestLoading', false);
  if (closeDialog) {
    store.dispatch('changeSubmitTestDialogDialogVisible', false);
  }
};

const isWaitCompleteInfoReady = (waitCompleteInfo) => {
  return (
    waitCompleteInfo &&
    waitCompleteInfo.name &&
    waitCompleteInfo.deviceModels &&
    waitCompleteInfo.deviceModels.length > 0 &&
    waitCompleteInfo.deviceIds &&
    waitCompleteInfo.deviceIds.length > 0 &&
    waitCompleteInfo.categoryId &&
    waitCompleteInfo.imageUrl &&
    waitCompleteInfo.otaFaceI18ns &&
    JSON.stringify(waitCompleteInfo.otaFaceI18ns) != '{}'
  );
};

const submitWaitCompleteDialResource = (self, projectConfig, versionLinkUrl) => {
  try {
    let waitCompleteInfo = null;
    if (store.state.waitCompleteInfo) {
      waitCompleteInfo =
        typeof store.state.waitCompleteInfo === 'string'
          ? JSON.parse(store.state.waitCompleteInfo)
          : store.state.waitCompleteInfo;
    }
    if (!waitCompleteInfo) {
      finishSubmitTestFlow({ closeDialog: true });
      return Promise.resolve();
    }
    if (isWaitCompleteInfoReady(waitCompleteInfo)) {
      const dialResourceParams = {
        ...waitCompleteInfo,
        otaFaceId: store.state.otaFaceId || waitCompleteInfo.otaFaceId || null,
        type: 2,
        otaFaceName: projectConfig.watchInfo.projectType == 3 ? 'wf_' + projectConfig.dialName : projectConfig.dialName,
        faceTestId: projectConfig.projectId,
        otaFaceVersions: [{
          linkUrl: versionLinkUrl,
          enabled: true,
          version: '1',
          supportFaceVersion: '1',
          size: '',
          faceTestId: projectConfig.projectId,
          faceVersionType: 2,
        }],
      };
      return ApiService.dialResourceAddOrEdit(dialResourceParams)
        .then((res) => {
          if (res.success) {
            vm.$message.success(vm.$t('navigation.tjcg'));
            return UIService.updateProject({
              ...store.state,
              otaFaceId: res.result.id,
            }).then((updateRes) => {
              if (updateRes.success) {
                self.getDialConfig();
              } else {
                UIService.uiMessageError(updateRes);
              }
            }).finally(() => {
              finishSubmitTestFlow({ closeDialog: true });
            });
          }
          UIService.uiMessageError(res);
          finishSubmitTestFlow({ closeDialog: false });
        })
        .catch((err) => {
          console.log(err);
          finishSubmitTestFlow({ closeDialog: false });
        });
    }
    return UIService.updateProject({
      ...store.state,
    }).then((updateRes) => {
      if (updateRes.success) {
        self.getDialConfig();
      } else {
        UIService.uiMessageError(updateRes);
      }
    }).finally(() => {
      finishSubmitTestFlow({ closeDialog: true });
    });
  } catch (error) {
    console.log(error, 222);
    finishSubmitTestFlow({ closeDialog: false });
    return Promise.resolve();
  }
};

/*
 * 协议层级修正：在 dialConfig.item/dialConfig.aod_custom 内部，
 * 针对相同矩形 (x,y,w,h) 的元素，把 custom(type='icon') 放到 ring 之前。
 * （输出 JSON 中索引越大层级越高：icon 在底层则 icon 的索引须小于 ring。）
 *
 * 说明：dialConfig.* 的绘制顺序由数组索引决定；这里只做局部重排，不影响不同矩形组的相对顺序。
 */
function reorderRingAndCustomIcon (list) {
  if (!Array.isArray(list) || list.length <= 1) return list

  const rectKeys = new Array(list.length)
  const groups = new Map() // key -> elements in original encounter order

  function getRectKey (el) {
    const x = Number(el && el.x)
    const y = Number(el && el.y)
    const w = Number(el && el.w)
    const h = Number(el && el.h)
    if ([x, y, w, h].some(v => Number.isNaN(v))) {
      return `${el.x}|${el.y}|${el.w}|${el.h}`
    }
    return `${x}|${y}|${w}|${h}`
  }

  function isRing (el) {
    return el && el.widget === 'ring'
  }

  function isCustomIcon (el) {
    return el && el.widget === 'custom' && el.type === 'icon'
  }

  for (let i = 0; i < list.length; i++) {
    const el = list[i]
    const key = getRectKey(el)
    rectKeys[i] = key
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(el)
  }

  const reorderedGroups = new Map() // key -> reordered elements
  groups.forEach((arr, key) => {
    const rings = []
    const icons = []
    const others = []
    arr.forEach(el => {
      if (isRing(el)) {
        rings.push(el)
      } else if (isCustomIcon(el)) {
        icons.push(el)
      } else {
        others.push(el)
      }
    })
    reorderedGroups.set(key, [...icons, ...others, ...rings])
  })

  const pointers = new Map()
  const newList = list.map((el, i) => {
    const key = rectKeys[i]
    const arr = reorderedGroups.get(key) || []
    const pos = pointers.get(key) || 0
    pointers.set(key, pos + 1)
    return arr[pos] || el
  })

  return newList
}

/*
 * WebSocket 分片传输表盘文件（isInstallDeviceOrSubmitTest == 4，一键下发新）。
 * content 为 ArrayBuffer；fileName / chunkFileName / fileFormat 思澈与常规略有差异，由调用方传入。
 */
function deliverDialViaWebSocket (content, projectConfig, wsOptions) {
  const { fileName, chunkFileName, fileFormat } = wsOptions;
  // content是一个ArrayBuffer对象，代表了watch包/zip包的内容
  let chunkSize = 1024 * 10; // 定义每个包的大小，例如1MB
  let uint8Array = new Uint8Array(content);
  let offset = 0;
  let end = '';
  let chunk = '';
  const socket = store.state.socket || new WebSocket(`ws://${store.state.websocketIp}/ws`);
  function sendChunk () {
    if (offset < uint8Array.byteLength) {
      end = Math.min(offset + chunkSize, uint8Array.byteLength);
      chunk = uint8Array.subarray(offset, end);
      offset += chunkSize;

      // 发送当前块到服务器
      let params = JSON.stringify({
        type: 3, data: {
          file_name: chunkFileName,
          // data:content
          data: chunk
        }
      });
      console.log(params, '这是传输给服务端的数据')
      store.state.socket.send(params);
    }
  }
  function sendParams () {
    let params = JSON.stringify({
      type: 1,
      data: {
        file_type: 1,
        file_total_size: content.byteLength,
        file_name: fileName,
        file_format: fileFormat,
        angle_round: projectConfig.watchInfo.borderRadian,
        image: projectConfig.images[projectConfig.previewImg.srcKey].replace(/^data:.*?;base64,/, ''),
      },
    });
    console.log(params, "通知启动传输文件");
    socket.send(params);
  }
  // 如果socket已经连接，则直接发送文件
  if (store.state.socket) {
    sendParams();
  }
  socket.onopen = function (event) {
    // WebSocket连接已打开，可以开始发送数据
    vm.$message({
      message: vm.$t("navigation.bangdingchenggong"),
      type: "success",
    });
    sendParams();
  };
  socket.onmessage = function (event) {
    // 处理服务器发送回来的消息
    let data = "";
    console.log(event, "这是ws推送的数据");
    if (event.data.includes("{")) {
      data = JSON.parse(event.data);
      if (data.type == 4) {
        // 响应文件初始化，0表示可以传输了
        if (data.data.state == 0) {
          sendChunk();
        } else if (data.data.state == 1) {
          vm.$message(vm.$t("navigation.fwdwjcjsb"));
        } else {
          vm.$message(vm.$t("navigation.sbwlj"));
        }
      } else if (data.type == 5) {
        if (data.data.state == 0) {
          sendChunk();
        } else {
          store.dispatch("changeBindLoading", false);
          store.dispatch("changeBindTextNew", vm.$t("navigation.yijianxiafaNew"));
        }
      } else if (data.type == 6) {
        if (data.data.state == 0) {
          // vm.$message(vm.$t("navigation.sjcswc"));
        } else if (data.data.state == 1) {
          vm.$message(vm.$t("navigation.wjcscs"));
        } else if (data.data.state == 2) {
          vm.$message(vm.$t("navigation.jysb"));
        } else if (data.data.state == 3) {
          vm.$message(vm.$t("navigation.qxcs"));
        }
        if (data.data.state != 0) {
          store.dispatch("changeBindLoading", false);
          store.dispatch("changeBindTextNew", vm.$t("navigation.yijianxiafaNew"));
        }
      } else if (data.type == 7) {
        store.dispatch("changeBindTextNew", vm.$t("navigation.kaishianzhuang") +
          "（" +
          Math.floor(data.data.progress) +
          "%）");
      } else if (data.type == 8) {
        if (data.data.state == 0) {
          vm.$message(vm.$t("navigation.lywjcscg"));
        } else if (data.data.state == 1) {
          vm.$message(vm.$t("navigation.lywjcssb"));
        } else if (data.data.state == 2) {
          vm.$message(vm.$t("navigation.lywjcscs"));
        } else if (data.data.state == 3) {
          vm.$message(vm.$t("navigation.sbdx"));
        }
        store.dispatch("changeBindLoading", false);
        store.dispatch("changeBindTextNew", vm.$t("navigation.yijianxiafaNew"));
      }
    };
  };
  socket.onclose = function (event) {
    // WebSocket连接已关闭
    if (event.wasClean) {
      vm.$message(vm.$t("navigation.lianjieyiguanbi"));
    } else {
      // 例如服务器进程被杀死或网络中断
      // 在这种情况下，event.code 通常为 1006
      vm.$message(vm.$t("navigation.lianjieyizhongduan"));
      // 关闭时，清空socket的值
      store.dispatch("changeSocket", null);
    }
    store.dispatch("changeBindLoading", false);
    store.dispatch("changeBindTextNew", vm.$t("navigation.yijianxiafaNew"));

  };
  socket.onerror = function (error) {
    // 处理WebSocket错误
    store.dispatch("changeBindLoading", false);
    store.dispatch("changeBindTextNew", vm.$t("navigation.yijianxiafaNew"));
    vm.$message(vm.$t("navigation.qqryqdfwqdkzc"));

  };
  store.dispatch("changeSocket", socket);
}

/*
 * 息屏（AOD）图层协议转换。常规平台已使用；思澈后续支持 AOD 时可复用（传入 ProtocolUtilSiChe）。
 * protocolApi 为 ProtocolUtil 或 ProtocolUtilSiChe，需实现与亮屏组件相同的 processDial* 方法。
 */
function applyAodComponentsToDialConfig (dialConfig, projectConfig, zip, imageMap, protocolApi) {
  // aod
  if(projectConfig.isAodDial){
    dialConfig.have_aod = 1;
    dialConfig.aod_custom = [];
    const aodComponents = projectConfig.aodComponents ? [...projectConfig.aodComponents] : []
    aodComponents.reverse().map((it) => {
      const type = it.type
      switch (type) {
        //背景
        //case "background":
        //    ProtocolUtil.processDialBg(dialConfig,it,zip,imageMap)
        //    break;
        // 指针
        case 'pointer':
          protocolApi.processDialPointer(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //刻度盘
        case 'scale':
          if (it.x !== 0) {
            it.x = Number(it.x) + 1
          }
          if (it.y !== 0) {
            it.y = Number(it.y) + 1
          }
          protocolApi.processDialScale(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //ICON
        case 'image': case 'icon':
          protocolApi.processDialIcon(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //文字
        case 'text':
          protocolApi.processDialText(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //数字时钟
        case 'clock':
          protocolApi.processDialClock(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //日期
        case 'date':
          protocolApi.processDialDate(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        // 数据
        case 'data':
          protocolApi.processDialData(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        // 数字组合控件
        case 'combine_widget':
          protocolApi.processDialCombineWidget(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //图形(数字指针)
        case 'dataPointer':
          protocolApi.processDialDataPointer(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //天气
        case 'weather':
          protocolApi.processDialWeather(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //环形进度
        case 'ring':
          protocolApi.processDialRing(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //刻度进度
        case 'meter':
          //20220531 刻度进度的实际宽高需要减去边框
          protocolApi.processDialMeter(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //条形进度
        case 'progressbar':
          protocolApi.processDialProgressbar(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //自定义进度
        case 'customProgress':
          protocolApi.processDialCustomProgress(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //动画(动画的x，y不做偏移处理)
        case 'anima':
          protocolApi.processDialAnima(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //健康3环
        case 'ring3':
          protocolApi.processDialRing3(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        //表盘状态
        case 'status':
          protocolApi.processDialStatus(dialConfig, it, zip, imageMap, 'aod_custom')
          break;
        default:
          break;
      }
    })

    // dialConfig.aod_custom 局部层级修正：custom(type='icon') 在前、ring 在后
    dialConfig.aod_custom = reorderRingAndCustomIcon(dialConfig.aod_custom)

  }
}

/*
 * zip 生成后的交付：导出(0)、HTTP一键下发(1)、提测(2)、自动编译(3)。
 * platform: 'siche' 思澈 | 'regular' 矩芯/doui；思澈提测/编译参数与常规略有不同。
 */
function deliverDialZipBlob (content, zipFileName, isInstallDeviceOrSubmitTest, projectConfig, watchService, deliveryOptions) {
  const { platform, timestamp } = deliveryOptions || {};
  const isLt50M = content.size / 1024 / 1024 <= 50;
  if (!isLt50M) {
    vm.$message.error(vm.$t("navigation.limit50M"));
    if (isInstallDeviceOrSubmitTest == 2) {
      finishSubmitTestFlow({ closeDialog: false });
    }
    return false
  }
  if (!isInstallDeviceOrSubmitTest) {
    // see FileSaver.js
    saveAs(content, zipFileName); // zip下载后的名字
  } else {
    // 发送文件
    // store.state.socket.send(content);
    let formData = new FormData();
    formData.append('file', content, zipFileName)
    ApiService.uploadPackage(formData).then(
      (response) => {
        if (response.status === 200) {
          response.json().then(resJson => {
            if (isInstallDeviceOrSubmitTest == 1) {
              // 一键下发
              let form = new FormData();
              form.append('dialPackagePath', resJson.result.linkUrl)
              form.append('dialPackageName', resJson.result.fileName)
              ApiService.sendPackage(form).then(res => {
                if (res.status === 200) {
                  vm.$message(vm.$t('navigation.sccgddaz'))
                } else {
                  res.json().then(result => {
                    vm.$message(result.message)
                  })
                }
              })
            } else if (isInstallDeviceOrSubmitTest == 2) {
              // 提测
              let picUrl = projectConfig.images[projectConfig.previewImg.srcKey];
              // 将base64转成FormData上传
              let formData = new FormData();
              formData.append('file', ImageUtil.dataURLtoFile(picUrl, 'wf_' + projectConfig.dialName + '.png'));
              ApiService.uploadImage(formData).then(
                (response) => {
                  if (response.status === 200) {
                    response.json().then(res => {
                      const versionLinkUrl = platform === 'siche'
                        ? (store.state.submitTestData.watchUrl || store.state.watchFile)
                        : (store.state.submitTestData.zipUrl || resJson.result.linkUrl);
                      // 点击提测按钮过来的需要提测，点击完善信息过来的只需要提交表盘资源信息
                      if (platform === 'regular') {
                        console.log(store.state.submitTestType, '点击提测按钮进来的')
                      }
                      if (store.state.submitTestType == 1) {
                        // 提测
                        let params = platform === 'siche' ? {
                          picUrl: res.result.linkUrl,//转成url后上传，避免后端储存base64导致接口查询缓慢
                          downloadUrl: store.state.submitTestData.zipUrl || store.state.sicheZipFile || resJson.result.linkUrl,//思澈平台提测时上传的zip包(这里采用的是编译完成时后台返回的链接，保持和watch包一致)
                          size: projectConfig.watchInfo.resolutionRatio,
                          deviceFaceId: projectConfig.projectId,
                          deviceId: projectConfig.watchInfo.firmwareId,
                          name: 'wf_' + projectConfig.dialName,//此处改动
                          deviceFaceName: projectConfig.dialName,
                          model: projectConfig.watchInfo.deviceName,
                          modelId: projectConfig.watchInfo.deviceId,
                          projectName: store.state.submitTestData.projectName,
                          author: store.state.submitTestData.author,
                          authorId: store.state.submitTestData.authorId,
                          urgentLevel: store.state.submitTestData.urgentLevel,
                          versionMsg: projectConfig.versionMsg,
                          remark: store.state.submitTestData.remark,
                          watchFileUrl: store.state.submitTestData.watchUrl || store.state.watchFile,//思澈平台提测时上传的watch包，如果附件上传了，则替换掉watch包
                          // fileUrl: store.state.submitTestData.fileUrl,//提测时增加的附件
                        } : {
                          picUrl: res.result.linkUrl,//转成url后上传，避免后端储存base64导致接口查询缓慢
                          downloadUrl: store.state.submitTestData.zipUrl || resJson.result.linkUrl,//如果上传了附件，则替换掉当前的zip包
                          size: projectConfig.watchInfo.resolutionRatio,
                          deviceFaceId: projectConfig.projectId,
                          deviceId: projectConfig.watchInfo.firmwareId,
                          name: projectConfig.dialName,
                          deviceFaceName: projectConfig.dialName,
                          model: projectConfig.watchInfo.deviceName,
                          modelId: projectConfig.watchInfo.deviceId,
                          projectName: store.state.submitTestData.projectName,
                          author: store.state.submitTestData.author,
                          authorId: store.state.submitTestData.authorId,
                          urgentLevel: store.state.submitTestData.urgentLevel,
                          versionMsg: projectConfig.versionMsg,
                          remark: store.state.submitTestData.remark,
                          // fileUrl: store.state.submitTestData.zipUrl,
                        };
                        ApiService.getDialSubmitTest(params).then(res => {
                          if (res.httpStatus === 200) {
                            if (platform === 'siche') {
                              if (res.resStatus != 200) {
                                vm.$message(res.message)
                              } else {
                                vm.$message(vm.$t('navigation.tccg'))
                              }
                            } else {
                              vm.$message(vm.$t('navigation.tccg'))
                            }
                          } else {
                            vm.$message(res.result.message);
                          }
                        }).finally(() => {
                          submitWaitCompleteDialResource(
                            watchService,
                            projectConfig,
                            versionLinkUrl
                          );
                        });
                      } else {
                        submitWaitCompleteDialResource(
                          watchService,
                          projectConfig,
                          versionLinkUrl
                        );
                      }
                    });
                  } else {
                    finishSubmitTestFlow({ closeDialog: false });
                  }
                }
              ).catch(() => {
                finishSubmitTestFlow({ closeDialog: false });
              });
            } else if (isInstallDeviceOrSubmitTest == 3) {
              // 自动编译
              let params = {
                fileName: resJson.result.fileName,
                orgFileUrl: resJson.result.linkUrl,
                timestamp,
                projectId: Number(projectConfig.projectId),
                deviceName: projectConfig.watchInfo.firmwareName,
              };
              ApiService.compilationRequest(params).then(res => {
                // setTimeout(()=>{
                //   store.dispatch("setAutoCompileLoading", false);
                // },5000);
                store.dispatch("setAutoCompileLoading", false);
                console.log(res, '自动编译返回信息')
                if (res.httpStatus === 200) {
                  if (res.resStatus != 200) {
                    vm.$message(res.message)
                  }
                } else {
                  vm.$message(res.result.message);
                }
              })
            }

          });
        } else {
          vm.$message(vm.$t('navigation.scsb'))
          if (isInstallDeviceOrSubmitTest == 2) {
            finishSubmitTestFlow({ closeDialog: false });
          }
        }
      }
    )
  }
}


/*
* 表盘协议服务类
* Author：LK
* **/
/*
 * 思澈平台（projectType == 3）表盘协议转换、打包与交付。
 */
async function buildSiCheDialConfigAndDeliver (watchService, projectConfig, isProcessZip, isInstallDeviceOrSubmitTest) {
      const zipFile = isProcessZip ? new JSZip() : null;
      let zip_resource,
        zip_resource_images,
        zip_resource_images_floder,
        zip_src,
        zip_resource_lang,
        zip_resource_images_floder_ezip,
        zip_resource_thumbnails_floder,
        zip_resource_thumbnails,
        zip_resource_images_floder_noEzip,
        zip_resource_thumbnails_floder_ezip;

      if (isProcessZip) {
        zip_resource = zipFile.folder('resource');
        zip_resource_images = zip_resource.folder('images');
        zip_resource_images_floder = zip_resource_images.folder(projectConfig.watchInfo.resolutionRatioWide + 'x' + projectConfig.watchInfo.resolutionRatioHigh);
        zip_resource_images_floder_ezip = zip_resource_images_floder.folder('ezip');//非指针类图片
        zip_resource_images_floder_noEzip = zip_resource_images_floder.folder('no_ezip');//指针类图片

        zip_resource_thumbnails = zip_resource.folder('thumbnails');
        zip_resource_thumbnails_floder = zip_resource_thumbnails.folder(projectConfig.watchInfo.resolutionRatioWide + 'x' + projectConfig.watchInfo.resolutionRatioHigh);
        zip_resource_thumbnails_floder_ezip = zip_resource_thumbnails_floder.folder('ezip');

        zip_resource_lang = zip_resource.folder('lang');


        zip_src = zipFile.folder('src');

        // 获取服务器文件SConscript
        await ApiService.getSConscriptOut()
          .then((res) => {
            zipFile.file('SConscript', res);
          })
          .catch((err) => {
            console.error(err);
          });

        // 获取服务器文件SConscript(src路径下的)
        await ApiService.getSConscriptInner()
          .then((res) => {
            zip_src.file('SConscript', res);
          })
          .catch((err) => {
            console.error(err);
          });

        // 获取服务器路径下的语言包文件multi_language_table
        await ApiService.getMultiLanguage()
          .then((res) => {
            zip_resource_lang.file('multi_language_table.xlsx', res);
          })
          .catch((err) => {
            console.error(err);
          });

      }
      // 初始化表盘协议数据（外部）
      const dialConfig = {
        'version': 1,
        'clouddialversion': 3,
        'preview': false,
        'name': projectConfig.dialName,
        'author': projectConfig.author,
        'description': projectConfig.watchInfo.description,
        'deviceId': projectConfig.watchInfo.deviceId,
        'chip_version': projectConfig.watchInfo.sicheVersion ? projectConfig.watchInfo.sicheVersion.chipModel : '563', // 芯片型号默认563
        'ftl_version': projectConfig.watchInfo.sicheVersion ? projectConfig.watchInfo.sicheVersion.templateVersion : '000000',  // 模板版本固件版默认6个0
        'lvgl_version': projectConfig.watchInfo.sicheVersion ? projectConfig.watchInfo.sicheVersion.lvglVersion : 'V7', // LVGL版本默认V7
        'ido_version': projectConfig.watchInfo.sicheVersion ? projectConfig.watchInfo.sicheVersion.idoFrameworkVersion : '000000',  // IDO框架版本默认6个0
        'bluetooth': false,
        'disturb': false,
        'battery': false,
        'compress': "LZ4",
        'environment': process.env.NODE_ENV === 'production' ? "Production" : "test",
        'item': []
      }
      const timestamp = new Date().getTime();
      const imageMap = projectConfig.images ? projectConfig.images : {}
      const components = projectConfig.components ? [...projectConfig.components] : []

      //预览图
      if (projectConfig.previewImg) {
        ProtocolUtilSiChe.processPreview(dialConfig, projectConfig.previewImg, zip_resource_thumbnails_floder_ezip, imageMap)
      }
      //背景
      if (projectConfig.bkg) {
        ProtocolUtilSiChe.processBkg(dialConfig, projectConfig.bkg, zip_resource_images_floder_ezip, imageMap)
      }
      // 控件内含多个子控件的，需要处理偏移问题(需要x+1 y+1 处理)，其他如只有单个子控件的则不需要处理
      //协议是第一个先画最后一个最后画
      components.reverse().map((it, i) => {
        const type = it.type
        switch (type) {
          //背景
          //case "background":
          //    ProtocolUtil.processDialBg(dialConfig,it,zip_resource_images_floder,imageMap)
          //    break;
          // 表盘指针
          case 'pointer':
            ProtocolUtilSiChe.processDialPointer(dialConfig, it, i, zip_resource_images_floder_noEzip, imageMap)
            break;
          //表盘刻度
          case 'scale':
            if (it.x !== 0) {
              it.x = Number(it.x) + 1
            }
            if (it.y !== 0) {
              it.y = Number(it.y) + 1
            }
            ProtocolUtilSiChe.processDialScale(dialConfig, it, i, zip_resource_images_floder, imageMap)
            break;
          //ICON
          case 'image': case 'icon':
            if (it.tag == 'image') {
              ProtocolUtilSiChe.processDialIcon(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            } else {
              ProtocolUtilSiChe.processDialShortcut(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            }
            break;
          //文字
          case 'text':
            ProtocolUtilSiChe.processDialText(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          //数字时钟
          case 'clock':
            ProtocolUtilSiChe.processDialClock(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          //日期
          case 'date':
            ProtocolUtilSiChe.processDialDate(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          // 数据
          case 'data':
            ProtocolUtilSiChe.processDialData(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          // 数字组合控件
          case 'combine_widget':
            ProtocolUtilSiChe.processDialCombineWidget(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          //图形(数字指针)
          case 'dataPointer':
            ProtocolUtilSiChe.processDialDataPointer(dialConfig, it, i, zip_resource_images_floder_ezip, zip_resource_images_floder_noEzip, imageMap)
            break;
          //天气
          case 'weather':
            ProtocolUtilSiChe.processDialWeather(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          //环形进度
          case 'ring':
            ProtocolUtilSiChe.processDialRing(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          //刻度进度
          case 'meter':
            //20220531 刻度进度的实际宽高需要减去边框
            ProtocolUtilSiChe.processDialMeter(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          //条形进度
          case 'progressbar':
            ProtocolUtilSiChe.processDialProgressbar(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          //自定义进度
          case 'customProgress':
            ProtocolUtilSiChe.processDialCustomProgress(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          //动画(动画的x，y不做偏移处理)
          case 'anima':
            ProtocolUtilSiChe.processDialAnima(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          //健康3环
          case 'ring3':
            ProtocolUtilSiChe.processDialRing3(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          //表盘状态
          case 'status':
            ProtocolUtilSiChe.processDialStatus(dialConfig, it, i, zip_resource_images_floder_ezip, imageMap)
            break;
          default:
            break;
        }
      })

      // AOD：思澈后续支持时，可调用 applyAodComponentsToDialConfig(dialConfig, projectConfig, zipFile, imageMap, ProtocolUtilSiChe)

      if (dialConfig.item.length === 0) {
        delete dialConfig.item
      } else {
        //重新计算unit 的 fontnum
        let unitFontNum = 0
        const unitsWithFontNum = dialConfig.item.filter(it => {
          if (it.widget === 'custom' && it.type === 'units' && it.fontnum) {
            unitFontNum += it.fontnum
            return it
          }
        })
        unitsWithFontNum.forEach(it => {
          it.fontnum = unitFontNum
        })
      }

      if (dialConfig.fontJson) {
        const fontJson = dialConfig.fontJson
        //gkeys是用来添加items的时候判断是否已存在
        if (fontJson.gkeys) {
          delete fontJson.gkeys
        }
      }

      if (isProcessZip) {
        if (dialConfig.fontJson) {
          const fontJson = dialConfig.fontJson
          delete dialConfig.fontJson
          zipFile.file('font.json', JSON.stringify(fontJson))
        }
        if (isInstallDeviceOrSubmitTest == 4) {
          // 4的时候表示一键下发watch包
          fetch(store.state.watchFile)
            .then((response) => response.arrayBuffer())
            .then((content) => {
              deliverDialViaWebSocket(content, projectConfig, {
                fileName: 'wf_' + projectConfig.dialName,
                chunkFileName: 'wf_' + projectConfig.dialName,
                fileFormat: 'watch',
              });
            })
            .catch((error) => console.error("Error downloading file:", error));


        } else if (isInstallDeviceOrSubmitTest == 3) {
          // 3的时候表示自动编译，需要记录id和时间戳，故使用不同的接口
          // 上传json文件并获取返回的c语言文件
          await ApiService.uploadJsonGetCFileTwo({
            projectId: projectConfig.projectId,
            timestamp,
            jsonObj: JSON.stringify({ "root": dialConfig })
          })
            .then((res) => {
              zip_src.file('wf_' + projectConfig.dialName + '.c', res)
            })
            .catch((err) => {
              console.error(err);
            });
        } else {
          // 上传json文件并获取返回的c语言文件
          await ApiService.uploadJsonGetCFile({ "root": dialConfig })
            .then((res) => {
              zip_src.file('wf_' + projectConfig.dialName + '.c', res)
            })
            .catch((err) => {
              console.error(err);
            });
        }
        zipFile.file('iwf.json', JSON.stringify({ "root": dialConfig }))
        zipFile.generateAsync({ type: 'blob' }) // zip下载
          .then(function (content) {
            deliverDialZipBlob(
              content,
              'wf_' + projectConfig.dialName + '.zip',
              isInstallDeviceOrSubmitTest,
              projectConfig,
              watchService,
              { platform: 'siche', timestamp }
            );
          });

      } else {
        return dialConfig
      }
}

/*
 * 矩芯 / doui 平台表盘协议转换、打包与交付。
 */
async function buildRegularDialConfigAndDeliver (watchService, projectConfig, isProcessZip, isInstallDeviceOrSubmitTest) {
      const zip = isProcessZip ? new JSZip() : null;
      // 初始化表盘协议数据（外部）
      const dialConfig = {
        'version': 1,
        'clouddialversion': 3,
        'preview': false,
        'name': projectConfig.dialName,
        'author': projectConfig.author,
        'description': projectConfig.watchInfo.deviceId,
        'deviceId': projectConfig.watchInfo.deviceId,
        'bluetooth': false,
        'disturb': false,
        'battery': false,
        'compress': "LZ4",
        'environment': process.env.NODE_ENV === 'production' ? "Production" : "test",
        'item': [],
      }
      const imageMap = projectConfig.images ? projectConfig.images : {}
      const components = projectConfig.components ? [...projectConfig.components] : []
      //预览图
      if (projectConfig.previewImg) {
        ProtocolUtil.processPreview(dialConfig, projectConfig.previewImg, zip, imageMap)
      }
      //背景
      if (projectConfig.bkg) {
        ProtocolUtil.processBkg(dialConfig, projectConfig.bkg, zip, imageMap)
      }

      // 控件内含多个子控件的，需要处理偏移问题(需要x+1 y+1 处理)，其他如只有单个子控件的则不需要处理
      //协议是第一个先画最后一个最后画
      components.reverse().map((it) => {
        const type = it.type
        switch (type) {
          //背景
          //case "background":
          //    ProtocolUtil.processDialBg(dialConfig,it,zip,imageMap)
          //    break;
          // 指针
          case 'pointer':
            ProtocolUtil.processDialPointer(dialConfig, it, zip, imageMap)
            break;
          //刻度盘
          case 'scale':
            if (it.x !== 0) {
              it.x = Number(it.x) + 1
            }
            if (it.y !== 0) {
              it.y = Number(it.y) + 1
            }
            ProtocolUtil.processDialScale(dialConfig, it, zip, imageMap)
            break;
          //ICON
          case 'image': case 'icon':
            ProtocolUtil.processDialIcon(dialConfig, it, zip, imageMap)
            break;
          //文字
          case 'text':
            ProtocolUtil.processDialText(dialConfig, it, zip, imageMap)
            break;
          //数字时钟
          case 'clock':
            ProtocolUtil.processDialClock(dialConfig, it, zip, imageMap)
            break;
          //日期
          case 'date':
            ProtocolUtil.processDialDate(dialConfig, it, zip, imageMap)
            break;
          // 数据
          case 'data':
            ProtocolUtil.processDialData(dialConfig, it, zip, imageMap)
            break;
          // 数字组合控件
          case 'combine_widget':
            ProtocolUtil.processDialCombineWidget(dialConfig, it, zip, imageMap)
            break;
          //图形(数字指针)
          case 'dataPointer':
            ProtocolUtil.processDialDataPointer(dialConfig, it, zip, imageMap)
            break;
          //天气
          case 'weather':
            ProtocolUtil.processDialWeather(dialConfig, it, zip, imageMap)
            break;
          //环形进度
          case 'ring':
            ProtocolUtil.processDialRing(dialConfig, it, zip, imageMap)
            break;
          //刻度进度
          case 'meter':
            //20220531 刻度进度的实际宽高需要减去边框
            ProtocolUtil.processDialMeter(dialConfig, it, zip, imageMap)
            break;
          //条形进度
          case 'progressbar':
            ProtocolUtil.processDialProgressbar(dialConfig, it, zip, imageMap)
            break;
          //自定义进度
          case 'customProgress':
            ProtocolUtil.processDialCustomProgress(dialConfig, it, zip, imageMap)
            break;
          //动画(动画的x，y不做偏移处理)
          case 'anima':
            ProtocolUtil.processDialAnima(dialConfig, it, zip, imageMap)
            break;
          //健康3环
          case 'ring3':
            ProtocolUtil.processDialRing3(dialConfig, it, zip, imageMap)
            break;
          //表盘状态
          case 'status':
            ProtocolUtil.processDialStatus(dialConfig, it, zip, imageMap)
            break;
          default:
            break;
        }
      })

      // dialConfig.item 局部层级修正：custom(type='icon') 在前、ring 在后（索引大层级高）
      dialConfig.item = reorderRingAndCustomIcon(dialConfig.item)

      applyAodComponentsToDialConfig(dialConfig, projectConfig, zip, imageMap, ProtocolUtil);
      // AOD：思澈后续支持时，在 buildSiCheDialConfigAndDeliver 中同样调用 applyAodComponentsToDialConfig(..., ProtocolUtilSiChe)


      if (dialConfig.item.length === 0) {
        delete dialConfig.item
      } else {
        //重新计算unit 的 fontnum
        let unitFontNum = 0
        const unitsWithFontNum = dialConfig.item.filter(it => {
          if (it.widget === 'custom' && it.type === 'units' && it.fontnum) {
            unitFontNum += it.fontnum
            return it
          }
        })
        unitsWithFontNum.forEach(it => {
          it.fontnum = unitFontNum
        })


      }

      if (dialConfig.fontJson) {
        const fontJson = dialConfig.fontJson
        //gkeys是用来添加items的时候判断是否已存在
        if (fontJson.gkeys) {
          delete fontJson.gkeys
        }
      }
      if (isProcessZip) {
        if (dialConfig.fontJson) {
          const fontJson = dialConfig.fontJson
          delete dialConfig.fontJson
          zip.file('font.json', JSON.stringify(fontJson))
        }
        zip.file('iwf.json', JSON.stringify(dialConfig))
        // websocket传输文件
        if (isInstallDeviceOrSubmitTest == 4) {
          zip.generateAsync({ type: "arraybuffer" })
            .then(function (content) {
              deliverDialViaWebSocket(content, projectConfig, {
                fileName: projectConfig.dialName,
                chunkFileName: projectConfig.dialName,
                fileFormat: 'zip',
              });
            });

        } else {
          zip.generateAsync({ type: 'blob' }) // zip下载
            .then(function (content) {
              deliverDialZipBlob(
                content,
                projectConfig.dialName + '.zip',
                isInstallDeviceOrSubmitTest,
                projectConfig,
                watchService,
                { platform: 'regular' }
              );
            });
        }

      } else {
        return dialConfig
      }
}

const WatchService = {

  /*
 * API 获取设备型号所支持的色系
 * **/
  getDialColors (deviceId) {
    return ApiService.getDialColors({
      deviceId: deviceId,
      // firmwareId: firmwareId,
      // colorType: 'RGB'
    })
  },

  /*
 * API 获取设备信息
 * **/
  getDialDevice (deviceId) {
    return ApiService.getDialDevice({
      deviceId: deviceId
    }).then(res => {

      if (res.status === 200) {
        if (!res.result) {
          return { success: false, httpStatus: 200, resStatus: 200, message: '设备没有配置参数', result: null }
        } else {
          //修复错误的dialShape
          if (res.result.resolutionRatioWide !== res.result.resolutionRatioHigh) {
            res.result.dialShape = 2
          }
        }
      }

      return res
    })
  },

  /*
 * API 获取指针（时针）素材
 * **/
  getDialHourPointer (deviceId) {
    return ApiService.getDialPointer({
      pointerType: 1,
      deviceId: deviceId
    })
  },

  /*
 * API 获取指针（分针）素材
 * **/
  getDialMinutePointer (deviceId) {
    return ApiService.getDialPointer({
      pointerType: 2,
      deviceId: deviceId
    })
  },

  /*
 * API 获取指针（秒针）素材
 * **/
  getDialSecondPointer (deviceId) {
    return ApiService.getDialPointer({
      pointerType: 3,
      deviceId: deviceId
    })
  },

  /*
* API 获取天气素材
* **/
  getDialWeather () {
    return ApiService.getDialWeather()
  },

  /*
* API 提测
* **/
  getDialSubmitTest (params) {
    return ApiService.getDialSubmitTest(params)
  },

  /*
* API 获取所有项目列表（提测时所选择的项目列表）
* **/
  getAllSubmitTestProjectList () {
    return ApiService.getAllSubmitTestProjectList()
  },

  /*
 * API 获取icon素材
 * **/
  getDialIcon () {
    return ApiService.getDialIcon()
  },

  /*
  * API 获取设备型号所支持的功能参数
  **/
  getDialFunction (params) {
    return ApiService.getDialFunction(params)
  },

  /*
 * API 获取设备型号所支持的天气列表
 **/
  getWeatherList (deviceId, firmwareId) {
    return ApiService.getWeatherList({
      deviceId: deviceId,
      firmwareId: firmwareId,
    })
  },

  /*
  * API 获取表盘素材
  **/
  getDialScale (deviceId) {
    return ApiService.getDialScale({
      deviceId: deviceId
    })
  },

  /*
  * API 获取表带素材
  **/
  getDialWatchband (deviceId) {
    return ApiService.getDialWatchband({
      deviceId: deviceId
    })
  },

  /*
  * API 获取设备型号所支持的数据类型
  **/
  getDialDataType (deviceId, controlCode) {
    if (global.constants.apicache[deviceId] && global.constants.apicache[deviceId]['dataTypes'] && global.constants.apicache[deviceId]['dataTypes'].length > 0) {
      return AppUtil.mockData(global.constants.apicache[deviceId]['dataTypes'])
    }
    return ApiService.getDialDataType({
      deviceId: deviceId,
      controlCode: controlCode
    }).then(res => {
      if (res.success) {
        if (!global.constants.apicache[deviceId]) {
          global.constants.apicache[deviceId] = {}
        }
        global.constants.apicache[deviceId]['dataTypes'] = res.result
      }
      return res
    })
  },

  /*
  * API 获取数据类型下的数据项
  **/
  getDialDataOption (data) {
    if (global.constants.apicache['dataOpts'] && global.constants.apicache['dataOpts']['dt_' + data.funcCategoryId]) {
      return AppUtil.mockData(global.constants.apicache['dataOpts']['dt_' + data.funcCategoryId])
    }
    return ApiService.getDialDataOption(data).then(res => {
      if (res.success) {
        if (!global.constants.apicache['dataOpts']) {
          global.constants.apicache['dataOpts'] = {}
        }
        global.constants.apicache['dataOpts']['dt_' + data.funcCategoryId] = res.result
      }
      return res
    })
  },

  /*
  * API 获取设备型号所支持的功能数据类型，用于进度和圆环
  **/
  getDialFuncDataType (params) {
    return ApiService.getDialFuncDataType(params)
  },

  /*
  * API 获取设备型号所支持的功能数据类型，用于进度和圆环
  **/
  getDialDataPointerFuncDataType (deviceId) {
    return ApiService.getDialDataPointerFuncDataType({
      deviceId: deviceId
    })
  },

  /*
  * API 获取所有设备名称
  **/
  getDialAllModel () {
    return ApiService.getDialAllModel()
  },

  /*
 * API 获取所有分配的设备列表
 **/
  getDialAllDeviceList (params) {
    return ApiService.getDialAllDeviceList(params)
  },

  /*
  * 计算协议文件大小（同步估算）
  * 注意：processDialConfig 已是 async，不能再同步 JSON.stringify 其返回值（会得到 "{}"）
  **/
  countProfileSize (projectConfig) {
    if (!projectConfig) {
      return 0;
    }
    try {
      // 用工程协议相关字段近似 iwf 体积，保持 countZipSize 同步调用链路不变
      const payload = {
        dialName: projectConfig.dialName,
        author: projectConfig.author,
        previewImg: projectConfig.previewImg,
        bkg: projectConfig.bkg,
        components: projectConfig.components,
        aodComponents: projectConfig.aodComponents,
        watchInfo: projectConfig.watchInfo
          ? {
              deviceId: projectConfig.watchInfo.deviceId,
              projectType: projectConfig.watchInfo.projectType,
              resolutionRatioWide: projectConfig.watchInfo.resolutionRatioWide,
              resolutionRatioHigh: projectConfig.watchInfo.resolutionRatioHigh,
            }
          : null,
      };
      return JSON.stringify(payload).length;
    } catch (e) {
      return 0;
    }
  },

  /*
  * 协议转换
  **/
  async processDialConfig (projectConfig, isProcessZip, isInstallDeviceOrSubmitTest) {
    // 思澈常规版
    if (projectConfig.watchInfo.projectType == 3) {
      return buildSiCheDialConfigAndDeliver(this, projectConfig, isProcessZip, isInstallDeviceOrSubmitTest);
    }
    // 矩芯、doui版
    return buildRegularDialConfigAndDeliver(this, projectConfig, isProcessZip, isInstallDeviceOrSubmitTest);
  },


  // 请求一下表盘配置
  getDialConfig () {
    // 请求一下数据
    UIService.openProjectbyId(sessionStorage.getItem("activeId")).then(
      (res) => {
        if (res.success) {
          if (res.result.projectPackage) {
            store.dispatch(
              "changeOtaFaceId",
              res.result.otaFaceId || null
            );
            store.dispatch(
              "changeWaitCompleteInfo",
              res.result.waitCompleteInfo || null
            );
          }
        }
      }
    );
  },

  /*
  * 导出表盘压缩包
  * **/
  dialExport (projectConfig, isInstallDeviceOrSubmitTestOrSubmitTest) {

    if (projectConfig.hasError) {
      if (isInstallDeviceOrSubmitTestOrSubmitTest == 2) {
        finishSubmitTestFlow({ closeDialog: false });
      }
      return {
        success: false,
        messages: projectConfig.errors
      }
    }
    this.processDialConfig(projectConfig, true, isInstallDeviceOrSubmitTestOrSubmitTest)
  }
}

export default WatchService;



// WEBPACK FOOTER //
// ./src/service/WatchService.js