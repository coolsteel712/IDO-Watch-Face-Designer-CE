import { MessageBox } from 'element-ui';
import vm from '@/main.js';

/**
 * 校验单层控件（layer / aodLayer 共用）
 */
export function validateLayerWidgets (el, projectConfig, validationState) {
  let _html = '';
  let red_pointNum = validationState.red_pointNum;
  let ignoredFilesNameArr = validationState.ignoredFilesNameArr;
        // 指针控件，必选一根针
        if (el.type == 'pointer' && el.show) {
          if (el[el.active].filter(item => item.imgs.length > 0).length == 0) {
            _html +=
              '<p>[' +
              el.name +
              ']-[' + vm.$t('service.zhizhen') + ']：' + vm.$t('service.bxzswygzzschxztpsc') + '<p>';
          }
          // 思澈要求如果上传了2张针，则必须为时针和分针
          if (projectConfig.project.watchInfo.projectType == 3) {
            if (el[el.active].filter(item => item.imgs.length > 0).length == 2 && el[el.active][2].imgs.length > 0) {
              _html +=
                '<p>[' +
                el.name +
                ']-[' + vm.$t('service.zhizhen') + ']：' + vm.$t('service.rzsc2zzbxwszhfz') + '<p>';
            }
            // 旋转方式必选
            if (![0, 1].includes(el.config.stepless_rotation)) {
              _html +=
                '<p>[' +
                el.name +
                ']-[' + vm.$t('service.zhizhen') + ']：' + vm.$t('service.bpzzkjbxxzxzfs') + '<p>';
            }

          }
          // 表盘指针轴心Y不能大于等于指针图片的高度（20251015-按照固件开发温华堂要求添加）
          let zhizhenObj = {
            'hour': vm.$t('settingPanel.shizhen'),
            'minute': vm.$t('settingPanel.fenzhen'),
            'second': vm.$t('settingPanel.miaozhen'),
          };
          if (!projectConfig.project.watchInfo.projectType == 3 && vm.$store.state.isLvgl) {
            el[el.active].map(it => {
              if (it.config.cy > it.imgHeight || it.config.cy == it.imgHeight) {
                _html +=
                  '<p>[' +
                  el.name +
                  ']-[' + zhizhenObj[it.type] + ']：' + vm.$t('service.bpzzzxybndydyzztpdgd') + '<p>';
              }
            })
          }
        }

        // 表盘控件，必须选择刻度盘
        if (el.type == 'scale' && el.show) {
          if (el[el.active].filter(item => item.imgs.length > 0).length == 0) {
            _html +=
              '<p>[' + el.name + ']-[' + vm.$t('service.biaopankedu') + ']：' + vm.$t('service.bxschxztpsc') + '<p>';
          }
        }
        // 数字时钟控件，必须选择一个维度
        if (el.type == 'clock' && el.show) {
          if (el.config.sjgs == '8' && !el.config.sjxx.includes('apm')) {
            _html +=
              '<p>[' + el.name + ']-[' + vm.$t('service.shuzishihzhong') + ']：' + vm.$t('service.bxxzyzsjgshampm') + '<p>';
          }
          // 图片必须上传完成
          if (el.active == 'custom') {
            el.custom.forEach(item => {
              if (
                item.show &&
                item.imgs.length &&
                item.imgs.length != item.limit
              ) {
                _html +=
                  '<p>[' +
                  el.name +
                  ']-[' + vm.$t('service.shuzishihzhong') + ']-[' +
                  item.name +
                  ']：' + vm.$t('service.qjxsc', { num: item.limit - item.imgs.length }) + '<p>';
              }
            });
          }
        }
        // 日期控件，必须选择一个维度
        if (el.type == 'date' && el.show) {
          if (el.config.sjgs == '5' && !el.config.week) {
            _html +=
              '<p>[' + el.name + ']-[' + vm.$t('service.riqi') + ']：' + vm.$t('service.bxxzyzrqgshxq') + '<p>';
          }
          // 图片必须上传完成
          if (el.active == 'custom') {
            el.custom.forEach(item => {
              if (
                item.show &&
                item.imgs.length &&
                item.imgs.length != item.limit
              ) {
                _html +=
                  '<p>[' +
                  el.name +
                  ']-[' + vm.$t('service.riqi') + ']-[' +
                  item.name +
                  ']：' + vm.$t('service.qjxsc', { num: item.limit - item.imgs.length }) + '<p>';
              }
            });
          }
          // LVGL项目下的MM+DD+WEEK三组图片必须上传才能通过
          if (vm.$store.state.isLvgl && el.active == 'custom') {
            if (el.config.sjgs == 6) {
              el.custom.filter(item => item.show).forEach(item => {
                if (item.imgs.length == 0) {
                  _html +=
                    '<p>[' +
                    el.name +
                    ']-[' + vm.$t('service.riqi') + ']-[' +
                    item.name +
                    ']：' + vm.$t('service.qjxsc', { num: item.limit - item.imgs.length }) + '<p>';
                } else if (
                  item.imgs.length &&
                  item.imgs.length != item.limit
                ) {
                  _html +=
                    '<p>[' +
                    el.name +
                    ']-[' + vm.$t('service.riqi') + ']-[' +
                    item.name +
                    ']：' + vm.$t('service.bxschxztpsc') + '<p>';
                }
              })
            };
          }
        }
        // 数据控件，没有选择类型和数据（天气除外），则会在检查和导出的时候有错误提示
        if (el.type == 'data' && el.show) {
          if (
            el.config.dataType === '' ||
            (el.config.dataType != 0 && !el.config.dataItem)
          ) {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.shuju') + ']：' + vm.$t('service.bxxzsjxx') + '<p>';
          }
          //  LVGL项目的额外判断 数据类型  必填
          if (vm.$store.state.isLvgl) {
            if (el.config.style === '') {
              _html += '<p>[' + el.name + ']-[' + vm.$t('service.shuju') + ']：' + vm.$t('service.bxxzszlxxx') + '<p>';
            }
          }
          // 图片必须上传完成
          if (el.active == 'custom') {
            el.custom.forEach((item, _item) => {
              if (
                item.show &&
                item.imgs.length &&
                item.imgs.length != item.limit
              ) {
                _html +=
                  '<p>[' +
                  el.name +
                  ']-[' +
                  item.name +
                  ']：' + vm.$t('service.qjxsc', { num: item.limit - item.imgs.length }) + '<p>';
              }
              // 单位选择跟随数据/固定时，必须上传单位切图（仅 LVGL、思澈）
              if (
                (vm.$store.state.isLvgl ||
                  projectConfig.project.watchInfo.projectType == 3) &&
                item.show &&
                item.type === 'units' &&
                String(el.config.follow) !== '-1' &&
                (!item.imgs || item.imgs.length === 0)
              ) {
                _html +=
                  '<p>[' +
                  el.name +
                  ']-[' +
                  item.name +
                  ']：' +
                  vm.$t('service.sjkjbxscdwqt') +
                  '</p>';
              }
              // LVGL项目的额外判断
              if (vm.$store.state.isLvgl) {
                if (
                  item.show &&
                  item.type === 'number' &&
                  !item.imgs.length &&
                  !_item
                ) {
                  if (!el.config.style) {
                    _html +=
                      '<p>[' +
                      el.name +
                      ']-[' +
                      item.name +
                      ']：' + vm.$t('service.sjkjbxxzsjlx');
                  } else if (el.config.style == 1) {
                    _html +=
                      '<p>[' +
                      el.name +
                      ']-[' +
                      item.name +
                      ']：' + vm.$t('service.sjkjbxscszqt');
                  }
                }
              }
              // 非思澈
              if (!projectConfig.project.watchInfo.projectType == 3) {
                if (
                  item.show &&
                  el.config.dataType === 0 &&
                  el.custom[0].imgs.length &&
                  !el.custom[1].imgs.length &&
                  !_item
                ) {
                  _html +=
                    '<p>[' +
                    el.name +
                    ']-[' +
                    item.name +
                    ']：' + vm.$t('service.tqdsjkjbxscdwqt');
                }
                if (
                  item.show &&
                  el.config.dataItem == 'battery' &&
                  !item.imgs.length &&
                  !_item
                ) {
                  _html +=
                    '<p>[' +
                    el.name +
                    ']-[' +
                    item.name +
                    ']：' + vm.$t('service.dldsjkjbxscszqt');
                }
                if (
                  item.show &&
                  el.config.dataItem == 'battery' &&
                  !item.imgs.length &&
                  _item &&
                  el.config.follow !== '-1'
                ) {
                  _html +=
                    '<p>[' +
                    el.name +
                    ']-[' +
                    item.name +
                    ']：' + vm.$t('service.dldsjkjbxscdwqt');
                }
              }
              // 思澈：单位图已上传但不完整时补充提示（未上传已由上方通用校验覆盖）
              if (projectConfig.project.watchInfo.projectType == 3) {
                if (
                  item.show &&
                  item.type === 'units' &&
                  [
                    "temprature",
                    "min_temp",
                    "max_temp",
                    "heartrate",
                    "heart_rate",
                    "blood_oxygen",
                    "max_hr",
                    "min_hr",
                    "max_blo_oxy",
                    "min_blo_oxy",
                    "humidity",
                  ].includes(el.config.dataItem) &&
                  item.imgs.length > 0 &&
                  item.imgs.length != item.limit &&
                  String(el.config.follow) !== '-1'
                ) {
                  _html +=
                    '<p>[' +
                    el.name +
                    ']-[' +
                    item.name +
                    ']：' + vm.$t('service.bxscdwqt') + '</p>';
                }
              }
            });
          }
        }
        // 组合数字控件，没有选择数据，则会在检查和导出的时候有错误提示
        if (el.type == 'combine_widget' && el.show) {
          if (el.config.style === '' && el.config.dataItem === '') {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.shuju') + ']：' + vm.$t('service.bxxzsjxx') + '<p>';
          }
          // 图片必须上传完成
          if (el.active == 'custom') {
            el.custom.forEach((item, _item) => {
              if (
                item.show &&
                item.imgs.length &&
                item.imgs.length != item.limit
              ) {
                _html +=
                  '<p>[' +
                  el.name +
                  ']-[' +
                  item.name +
                  ']：' + vm.$t('service.qjxsc', { num: item.limit - item.imgs.length }) + '<p>';
              }
              if (
                item.show &&
                item.type === 'icon' &&
                !el.custom[0].imgs.length
              ) {
                _html +=
                  '<p>[' +
                  el.name +
                  ']-[' +
                  item.name +
                  ']：' + vm.$t('service.zhszkjbxsctb');
              }
              // 思澈
              if (projectConfig.project.watchInfo.projectType == 3) {
                if (
                  item.show &&
                  [
                    "temprature",
                    "min_temp",
                    "max_temp",
                    "heartrate",
                    "heart_rate",
                    "blood_oxygen",
                    "max_hr",
                    "min_hr",
                    "max_blo_oxy",
                    "min_blo_oxy",
                    "humidity",
                  ].includes(el.config.dataItem) &&
                  item.imgs.length != item.limit &&
                  _item &&
                  el.config.follow !== '-1'
                ) {
                  _html +=
                    '<p>[' +
                    el.name +
                    ']-[' +
                    item.name +
                    ']：' + vm.$t('service.bxscdwqt');
                }
              }

            });
          }

        }

        // 数据指针控件，必选一根针（也叫图形）
        if (el.type == 'dataPointer' && el.show) {
          if (el.config.content === '') {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.tuxing') + ']' + vm.$t('service.bxxzsjlx') + '<p>';
          }

          // 非思澈
          if (!projectConfig.project.watchInfo.projectType == 3) {
            if (el[el.active].some(item => item.imgs.length == 0)) {
              _html +=
                '<p>[' +
                el.name +
                ']-[' + vm.$t('service.tuxing') + ']：' + vm.$t('service.bxwtxscdthzz') + '<p>';
            }
          } else {
            // 思澈，可不上传底图
            let flag = el[el.active].filter(it => it.type == 'multimeter');
            if (!flag || flag.length == 0) {
              _html +=
                '<p>[' +
                el.name +
                ']-[' + vm.$t('service.tuxing') + ']：' + vm.$t('service.bxwtxsczz') + '<p>';
            }
          }
        }
        // 环形进度控件，必须选择数据类型
        if (el.type == 'ring' && el.show) {
          if (el.config.dataType === '') {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.huanxingjindu') + ']' + vm.$t('service.bxxzsjlx') + '<p>';
          }
        }
        // 线性进度控件，必须选择数据类型
        if (el.type == 'progressbar' && el.show) {
          if (el.config.dataType === '') {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.xianxingjindu') + ']' + vm.$t('service.bxxzsjlx') + '<p>';
          }
        }
        // 自定义进度控件，必须选择数据类型跟上传图片,思澈必须选择切图数量
        if (el.type == 'customProgress' && el.show) {
          if (el.config.dataType === '') {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.zdyjd') + ']' + vm.$t('service.bxxzsjlx') + '<p>';
          }
          if (projectConfig.project.watchInfo.projectType == 3 && !el.config.imageNum) {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.zdyjd') + ']' + vm.$t('service.bxxzqtsl') + '<p>';
          }
          let length = el[el.active][0].imgs.length;
          if (projectConfig.project.watchInfo.projectType == 3) {
            if (!el.config.imageNum) {
              _html += '<p>[' + el.name + ']-[' + vm.$t('service.zdyjd') + ']' + vm.$t('service.bxxzqtsl') + '<p>';
            }
            // 思澈的电量只有10张或者5张图片两种方式，如果数量不对，则提示错误;反之，如果不是思澈电量，出现了10张或者5张也要提示错误
            if (el.config.dataType === 'battery' && ![10, 5].includes(length)) {
              _html += '<p>[' + el.name + ']-[' + vm.$t('service.zdyjd') + ']' + vm.$t('service.sczdyjddltpjc') + '<p>';
            }
            if (el.config.dataType != 'battery' && [10, 5].includes(length)) {
              _html += '<p>[' + el.name + ']-[' + vm.$t('service.zdyjd') + ']' + vm.$t('service.sczdyjdfdltpjc') + '<p>';
            }
          } else {
            // 反之，如果不是思澈电量，出现了10张或者5张也要提示错误
            if (![11].includes(length)) {
              _html += '<p>[' + el.name + ']-[' + vm.$t('service.zdyjd') + ']' + vm.$t('service.zdyjdtpslzns11z') + '<p>';
            }
          }
          if (el[el.active].filter(item => item.imgs.length > 0).length == 0) {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.zdyjd') + ']' + vm.$t('service.bxsctpsc') + '<p>';
          }
          // 图片必须上传完成
          if (el.active == 'custom') {
            el.custom.forEach(item => {
              if (
                item.show &&
                item.imgs.length &&
                item.imgs.length != item.limit
              ) {
                _html +=
                  '<p>[' +
                  el.name +
                  ']-[' +
                  item.name +
                  ']：' + vm.$t('service.qjxsc', { num: item.limit - item.imgs.length }) + '<p>';
              }
            });
          }
        }
        // 动画控件，必须选择图片
        if (el.type == 'anima' && el.show) {
          if (el[el.active].filter(item => item.imgs.length > 0).length == 0) {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.donghua') + ']：' + vm.$t('service.bxsctpsc') + '<p>';
          }
          // 如果是LVGL项目，新增了动画颜色，必须填写值
          if (vm.$store.state.isLvgl && el.config.animatype == 'animaclickpic' && el.config.selectedColor && el.config.animaClickColor.some(item => !item)) {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.donghua') + ']：' + vm.$t('service.bxtxhzxzysz') + '<p>';
          };
          // 如果是思澈项目，必须选择动画类型
          if (projectConfig.project.watchInfo.projectType == 3 && !el.config.imageType) {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.donghua') + ']：' + vm.$t('service.bxxzdhlx') + '<p>';
          };
        }
        // 图标控件，必须选择图片
        if (el.type == 'image' && el.show) {
          // tag存在三种值，undefined，'image','shortcut';其中undefined是为了兼容旧数据
          if (el.tag != 'image' && !el.config.funcCode) {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.tubiaoleixing') + ']：' + vm.$t('service.bxxztblx') + '<p>';
          }
          if (!projectConfig.project.watchInfo.projectType == 3) {
            if (el[el.active].filter(item => item.imgs.length > 0).length == 0) {
              _html += '<p>[' + el.name + ']-[' + vm.$t('service.tubiao') + ']：' + vm.$t('service.bxschxztpsc') + '<p>';
            }
          } else {
            if (el[el.active].filter(item => item.imgs.length > 0).length == 0 && el.config.opacity == 1) {
              _html += '<p>[' + el.name + ']-[' + vm.$t('service.tubiao') + ']：' + vm.$t('service.bxschxztpsc') + '<p>';
            }
          }
        }

        // 表盘状态控件，必须选择表盘状态，也必须上传图片
        if (el.type == 'status' && el.show) {
          if (el.config.funcCode === '') {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.biapanzhuangtai') + ']：' + vm.$t('service.bxxzbpzt') + '<p>';
          } else if (el[el.active].filter(item => el.config.funcCode == item.type).some(item => item.imgs.length < 1)) {
            _html += '<p>[' + el.name + ']-[' + vm.$t('service.biapanzhuangtai') + ']：' + vm.$t('service.bxschxztpsc') + '<p>';
          }
          // GTR1小红点只能有一个
          if (el.config.funcCode == 'red_point') {
            red_pointNum = red_pointNum + 1;
            if (red_pointNum > 1) {
              _html += '<p>[' + el.name + ']-[' + vm.$t('service.biapanzhuangtai') + ']：' + vm.$t('service.hdznyyg') + '<p>';
            }
          }
        }

        // 收集除条形进度和环形进度之外的控件的图片格式
        if (projectConfig.project.watchInfo.projectType == 3) {
          if (!["progressbar", "ring"].includes(el.type)) {
            el.custom.forEach(v => {
              v.imgs.map(k => {
                ignoredFilesNameArr.push(k.format);
              })
            });
          }
        }
  validationState.red_pointNum = red_pointNum;
  validationState.ignoredFilesNameArr = ignoredFilesNameArr;
  return _html;
}

// 导出错误提示
export function judgeError (projectConfig) {
      let _html = '';
      let ignoredFilesNameArr = [];

      if (!projectConfig.project.previewImg) {
        _html += '<p>' + vm.$t('service.yltbnwk') + '</p>';
      }
      // 背景
      if (projectConfig.project.watchInfo.projectType == 3 && projectConfig.project.bkg) {
        if (projectConfig.project.bkg.show === null || projectConfig.project.bkg.show === undefined) {
          _html += '<p>[' +
            vm.$t('service.beijingtu') +
            ']-[' + vm.$t('service.beijingtu') + ']：' + vm.$t('service.qxzbjlx') + '</p>';
        }
        if (projectConfig.project.bkg.show) {
          if (!['0', '1', '2', '3', '4'].includes(String(projectConfig.project.bkg.bgType))) {
            _html += '<p>[' +
              vm.$t('service.beijingtu') +
              ']-[' + vm.$t('service.beijingtu') + ']：' + vm.$t('service.qxzbjlx') + '</p>';
          } else if (projectConfig.project.bkg.bgType == 2) {
            if (projectConfig.project.bkg.sunswitch && projectConfig.project.bkg.sunswitch.length) {
              if (projectConfig.project.bkg.sunswitch.some(item => !item.imgs.length)) {
                _html += '<p>[' +
                  vm.$t('service.beijingtu') +
                  ']-[' + vm.$t('service.beijingtu') + ']：' + vm.$t('service.xzrclbjtxsc2ztp') + '</p>';
              }
            }
          } else if (['1', '3', '4'].includes(String(projectConfig.project.bkg.bgType))) {
            if (projectConfig.project.bkg.imgs.length == 0) {
              _html += '<p>[' +
                vm.$t('service.beijingtu') +
                ']-[' + vm.$t('service.beijingtu') + ']：' + vm.$t('service.bxscbjtp') + '</p>';
            }
          }
        }
      }
      if (
        projectConfig.project.resSize >
        projectConfig.project.watchInfo.dialUnzipSize
      ) {
        _html += '<p>[' +
          vm.$t('service.wenjian') +
          ']-[' + vm.$t('service.wenjian') + ']：' + vm.$t('service.dcwjdxyjcgbpdx') + '</p>';
      }
  const validationState = { red_pointNum: 0, ignoredFilesNameArr };
  projectConfig.layer.forEach(el => {
    _html += validateLayerWidgets(el, projectConfig, validationState);
  });
  // aod表盘校验
  if (projectConfig.isAodDial) {
    projectConfig.aodLayer.forEach(el => {
      _html += validateLayerWidgets(el, projectConfig, validationState);
    });
  }

  // 如果是思澈，不能有bmp格式图片(进度条和环形进度除外)
  if (validationState.ignoredFilesNameArr.includes('bmp')) {
    _html += '<p>' + vm.$t('service.scptbzcbmp') + '</p>';
  };
  if (_html) {
    MessageBox.alert(_html, vm.$t('service.kjcwtx'), {
      dangerouslyUseHTMLString: true
    });
  }
  return _html ? true : false;
}



// WEBPACK FOOTER //
// ./src/service/uiProject/validateProjectExport.js