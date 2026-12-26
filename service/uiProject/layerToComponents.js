import {
  handelColor,
  handelLanguageImgs,
  handelDataImgs
} from './transformUtils';

/**
 * layer / aodLayer 共用：UI 图层转 components 导出结构
 * @param {Array} layer
 * @param {Object} ctx - { vm, data }
 */
export function mapLayerToComponents (layer, ctx) {
  const { vm, data } = ctx;
  return layer.map((el, i) => {
        let parentConfig = Object.assign({}, el.config);
        delete parentConfig.x;
        delete parentConfig.y;
        delete parentConfig.w;
        delete parentConfig.h;

        if (parentConfig && Object.keys(parentConfig).includes('fgcolor')) {
          parentConfig.fgcolor = handelColor(parentConfig.fgcolor);
        }

        if (parentConfig && Object.keys(parentConfig).includes('fgrender')) {
          parentConfig.fgrender = handelColor(parentConfig.fgrender);
        }

        if (parentConfig && Object.keys(parentConfig).includes('bgcolor')) {
          parentConfig.bgcolor = handelColor(parentConfig.bgcolor);
        }

        if (parentConfig && Object.keys(parentConfig).includes('bgrender')) {
          parentConfig.bgrender = handelColor(parentConfig.bgrender);
        }

        if (el.type == 'ring' || el.type == 'progressbar') {
          parentConfig.barValueColor = handelColor(parentConfig.barValueColor);
          parentConfig.barColor = parentConfig.barColor.replace('#', '0xFF');
        }
        el.custom.forEach(item => {
          let config = item.config;

          // 特殊处理 => 重复图片重新回填
          if (el.sameGroupName) {
            if (!vm.$store.state.isLvgl && data.project.watchInfo.projectType == 1) {
              item.imgGroup = {
                ...el.sameGroupName,
                name: "g" + vm.$store.state.files.groupIndex + i,
              };
            } else {
              item.imgGroup = el.sameGroupName;
            }
            // item.imgs = item.sameGroup;
          }

          // 特殊处理 => 控件没有选中颜色色块的时候默认给一个白色
          if (config && Object.keys(config).includes('fgcolor')) {
            config.fgcolor = handelColor(config.fgcolor);
          }

          // 特殊处理 => 子控件的真实xy应该加上主控件的xy
          if (
            el.type == 'clock' ||
            el.type == 'date' ||
            el.type == 'data' ||
            // el.type == 'combine_widget'||
            el.type == 'ring3'
          ) {
            config.x = el.config.x + config.x;
            config.y = el.config.y + config.y;
          }

          // 多语言
          if (item.language) {
            item.imgs = handelLanguageImgs(
              item.languageImgs,
              item.type,
              item.imgGroup
            );
            if (item.imgGroup) {
              item.imgGroup = {
                ...item.imgGroup,
                name: item.type == 'combine_widget_yue' ? 'month' : item.type
              };
            }
          }

          // anima控件特殊处理 => 文件名称只能是anima
          if (el.type == 'anima' && item.imgGroup) {
            item.imgGroup = {
              ...item.imgGroup,
              name: 'anima'
            };
          }

          // Anima控件特殊处理 => 循环播放模式 播放次数设置成0
          if (
            el.type == 'anima' &&
            item.type == 'anima' &&
            parentConfig.mode == 0
          ) {
            parentConfig.turn = 0;
          }

          // Data控件特殊处理 => 合并所有的单位图片到一个文件夹
          if (
            el.type == 'data' &&
            item.type == 'units' &&
            el.config.follow != '-1'
          ) {
            item.imgGroup = item.imgs.length ? {
              bpp: item.imgs[0].bpp,
              format: item.imgs[0].format,
              name: 'units'
            } :
              null;
            item.imgs = handelDataImgs(el.config, item.imgs);
          }

          // Data控件特殊处理 => 把单位图片合并到数据图片里面(数据类型为0或者电量时合并到一起)
          if (
            data.project.watchInfo.projectType != 3 && //思澈不合并
            el.type == 'data' &&
            item.type == 'number' &&
            (el.config.dataType === 0 || el.config.dataItem == 'battery')
          ) {
            if (el.config.follow != '-1') {
              item.imgs = item.imgs.concat(el[el.active][1].imgs);
            }
          }

          // ring控件特殊处理 => 设置动态生成的图片信息
          if (
            el.type == 'ring' ||
            el.type == 'progressbar' ||
            el.type == 'ring3'
          ) {
            if (data.processFiles[item.id]) {
              item.imgs = data.processFiles[item.id];
            }
            if (parentConfig.barWidth) {
              parentConfig.barWidth = Math.round(parentConfig.barWidth);
            }
          }

          // ring3颜色转换
          if (el.type == 'ring3' && item.config && item.config.barValueColor) {
            config.barValueColor = handelColor(config.barValueColor);
            config.barColor = config.barColor.replace('#', '0xFF');
          }

          item = Object.assign(item, config, parentConfig);
        });
        el.default.map(item => {
          let config = item.config;
          // 特殊处理 => 子控件的真实xy应该加上主控件的xy
          if (item.type == 'lock') {
            config.x = el.config.x + config.x;
            config.y = el.config.y + config.y;
          }
          item = Object.assign(item, config, parentConfig);
        });
        return {
          ...el,
          ...el.config
        };
  });
}



// WEBPACK FOOTER //
// ./src/service/uiProject/layerToComponents.js