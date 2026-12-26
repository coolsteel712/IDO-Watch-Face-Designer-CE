// isShowAddwh   需要处理偏移1px问题的，需要在processBase 传入的widget对象中增加isShowAddwh属性


import { file, forEach } from "jszip";
import ImageUtil from "./ImageUtil";
import vm from '@/main.js';

/*
 * 思澈 -协议处理的工具类
 * Author：LK
 * **/
const ProtocolUtil = {
  // 是否是思澈序列帧版
  isSiCheSequence () {
    return vm.$store.state.isSiCheSequence;
  },
  /**
   * 组件共同属性预处理
   * */
  processBase (dialConfig, it, i, widget) {

    if (dialConfig) {

    };
    if (it.show) {
      if (widget) {
        // if (widget.isShowAddwh) {
        //   widget = Object.assign({}, widget, {
        //     x: Math.round(it.x + 1),
        //     y: Math.round(it.y + 1),
        //     w: Math.round(it.w),
        //     h: Math.round(it.h),
        //   })
        // } else {
        widget = Object.assign({}, widget, {
          x: Math.round(it.x),
          y: Math.round(it.y),
          w: Math.round(it.w),
          h: Math.round(it.h),
        });
        // }
        // if (widget.widget == 'ring') {
        // widget = Object.assign({}, widget, {
        //   x: Math.round(it.x + 2),
        //   y: Math.round(it.y + 2),
        //   w: Math.round(it.w - 2),
        //   h: Math.round(it.h - 2),
        // })
        // }
        widget.content = i;
        this.processBaseProps(it, widget);
        dialConfig.item.push(widget);
        return dialConfig.item[dialConfig.item.length - 1];
      } else {
        return true;
      }
    }
    return false;
  },

  /**
   * 颜色值转化
   * */
  color2Hex (color) {
    if (!color) {
      return '';
    }
    if (color.includes("#")) {
      return color.replace('#', '0x');
    } else if (color.includes("0xFF") && color.length == 10) {
      return color.replace('0xFF', '0x');
    }
    if (color == '0x0' || color == '0x00') {
      return "0x000000";
    }
    return "0x000000";
  },


  /**
   * 组件共同属性预处理
   * */
  processBaseProps (source, target) {
    if (target) {
      if (source.fgcolor) {
        if (source.fgcolor.includes("#")) {
          source.fgcolor = source.fgcolor ? source.fgcolor.replace('#', '0x') : '0xFFFFFF';
        }
        target.fgcolor = this.color2Hex(source.fgcolor).trim();
      }
      if (source.fgrender) {
        if (source.fgrender.includes("#")) {
          source.fgrender = source.fgrender ? source.fgrender.replace('#', '0x') : '0xFFFFFF';
        }
        target.fgrender = this.color2Hex(source.fgrender).trim();
      }
      if (source.bgcolor) {
        if (source.bgcolor.includes("#")) {
          source.bgcolor = source.bgcolor ? source.bgcolor.replace('#', '0x') : '0xFFFFFF';
        }
        target.bgcolor = this.color2Hex(source.bgcolor).trim();
      }
      if (source.bgrender) {
        if (source.bgrender.includes("#")) {
          source.bgrender = source.bgrender ? source.bgrender.replace('#', '0x') : '0xFFFFFF';
        }
        target.bgrender = this.color2Hex(source.bgrender).trim();
      }
      // 渐变颜色
      if (source.change_color0) {
        if (source.change_color0.includes("#")) {
          source.change_color0 = source.change_color0 ? source.change_color0.replace('#', '0x') : '0xFFFFFF';
        }
        target.change_color0 = this.color2Hex(source.change_color0).trim();
      }
      if (source.change_color1) {
        if (source.change_color1.includes("#")) {
          source.change_color1 = source.change_color1 ? source.change_color1.replace('#', '0x') : '0xFFFFFF';
        }
        target.change_color1 = this.color2Hex(source.change_color1).trim();
      }
    }
  },

  /**
   * 获取组件的active 属性
   * */
  getActiveProps (it) {
    return it[it.active];
  },

  /**
   * 图片命名规则处理
   * return 图片名
   * */
  imageFileNameHandle (dialConfig, fileNameRuleParams, img, gbpp, index, isUseFileName, cusPrefix, needReturnFileSuffix, imgLength) {

    // // 使用上传的文件名
    // if (gbpp && isUseFileName) {
    //   return img.name;
    // }
    let namePrfix = '';
    let nameIndex = index;

    if (fileNameRuleParams && fileNameRuleParams.font == 'dialPointer') {
      //考虑到部分控件的index从1开始，这里需要+1   时钟控件的时分表序号分别对应123
      nameIndex = index + 1;
    } else if (fileNameRuleParams && fileNameRuleParams.font == 'dialDataPointer') {
      //考虑到部分控件的index从1开始，这里需要+1   数字时钟，底图为0，指针为1
      nameIndex = index + fileNameRuleParams.fontIndex;
    } else {
      if (this.isSiCheSequence()) {
        if (index < 10) {
          nameIndex = '0' + index;
        } else {
          nameIndex = index;
        }
      }
    }

    // 思澈使用fileNameRuleParams
    if (fileNameRuleParams) {
      if (fileNameRuleParams.isBg) {
        namePrfix = fileNameRuleParams.type + '_' + fileNameRuleParams.picture_name + '_' + nameIndex;
      } else {
        namePrfix = fileNameRuleParams.widget + '_' + fileNameRuleParams.content + '_' + fileNameRuleParams.font + '_' + nameIndex;
      }
    }

    // 使用传入的文件名
    if (cusPrefix) {
      namePrfix = cusPrefix;
    }

    // 需要返回文件后缀
    if (needReturnFileSuffix && img) {
      if (img.format) {
        return namePrfix + '.' + img.format;
      } else {
        return namePrfix + '.' + img.name.split('.')[1];
      }
    }
    return namePrfix;
  },

  /**
  * '文字生成图片'命名规则处理
  * return 图片名
  * */
  textToimageFileNameHandle (dialConfig, imgGroup, type, img, index, isUseFileName) {
    if (type == 'name') {
      return imgGroup.name;
    }
    if (type == 'fileName') {
      let namePrfix = '';
      if (isUseFileName) {
        namePrfix = img.name;
      } else {
        namePrfix = index;
      }
      // 特殊规则，新协议需要所有的图片名加上_24bit
      if (vm.$store.state.isLvgl) {
        namePrfix = namePrfix + '_24bit';
      };
      return namePrfix + '.' + imgGroup.format;
    }
  },

  /**
    * 处理'文字生成'的图片及打包
    * return 图片名或group名
    * */
  processTextToImagesAndZip (
    dialConfig,
    imgs,
    zip,
    isUseFileName,
    groupName,//文件夹名
  ) {
    let name = null;
    let groupbpp = null;
    let imgGroup = {
      bpp: 16,
      format: "png",
      name: groupName || "t" + Math.round(Math.random() * 100)
    };
    if (imgs && imgs.length > 0) {

      if (imgGroup) {
        name = this.textToimageFileNameHandle(dialConfig, imgGroup, 'name');
        groupbpp = imgGroup.bpp;
        if (!dialConfig.fontJson) {
          dialConfig.fontJson = { gkeys: [], item: [] };
        }
        if (!dialConfig.fontJson.gkeys.includes(name)) {
          dialConfig.fontJson.gkeys.push(name);
          dialConfig.fontJson.item.push(imgGroup);
        }
      }
      if (zip) {
        const _zip =
          imgGroup !== null && imgGroup !== undefined
            ? zip.folder(imgGroup.name)
            : zip;
        imgs.forEach((imgItem, index) => {
          const fileName = this.textToimageFileNameHandle(dialConfig, imgGroup, 'fileName', imgItem, index, isUseFileName);
          const basePic = imgItem.base64Url.replace(
            /^data:image\/(png|jpg|bmp|jpeg|gif);base64,/,
            ''
          );
          _zip.file(fileName, basePic, { base64: true });
        });
      }
    }
    return name;
  },


  /**
   * 处理图片打包
   * return 图片名或group名
   * */
  processImagesAndZip (
    dialConfig,
    fileNameRuleParams,
    imgGroup,
    imgs,
    zip,
    imageMap,
    needIndexFileName,
    isUseFileName,
    cusPrefix
  ) {
    let name = null;
    let folderName = null;
    let groupbpp = null;
    if (imgs && imgs.length > 0) {

      if (imgGroup) {
        name = imgGroup.name;
        imgGroup.bpp = imgs[0].bpp
        if (imgGroup.bpp === 8) {
          imgGroup.bpp = 4
        }
        groupbpp = imgGroup.bpp;
        if (!dialConfig.fontJson) {
          dialConfig.fontJson = { gkeys: [], item: [] };
        }
        if (!dialConfig.fontJson.gkeys.includes(name)) {
          dialConfig.fontJson.gkeys.push(name);
          dialConfig.fontJson.item.push(imgGroup);
        }
      }
      if (name === null || name === undefined) {
        name = this.imageFileNameHandle(
          dialConfig,
          fileNameRuleParams,
          imgs[0],
          groupbpp,
          0,
          isUseFileName,
          cusPrefix,
          true,
          imgs.length
        );
      }
      if (zip && imageMap) {
        const _zip = zip;
        // imgGroup !== null && imgGroup !== undefined
        //   ? zip.folder(imgGroup.name)
        //   : zip;

        // 如果是思澈序列帧版本，则需要新增一个目录
        let newZip = '';
        if (this.isSiCheSequence() && fileNameRuleParams && fileNameRuleParams.font != 'dialPointer' && fileNameRuleParams.font != 'pointer') {
          if (fileNameRuleParams.isBg) {
            folderName = fileNameRuleParams.type + '_' + fileNameRuleParams.picture_name + '__seq';
          } else {
            folderName = fileNameRuleParams.widget + '_' + fileNameRuleParams.content + '_' + fileNameRuleParams.font + '__seq';
          }
          newZip = _zip.folder(folderName);
        } else {
          newZip = _zip;
        }
        imgs.forEach((imgItem, index) => {
          if (imgItem) {
            const fileName = this.imageFileNameHandle(
              dialConfig,
              fileNameRuleParams,
              imgItem,
              groupbpp,
              index,
              isUseFileName,
              cusPrefix,
              true,
              imgs.length
            );
            const basePic = imageMap[imgItem.id].replace(
              /^data:image\/(png|jpg|bmp|jpeg|gif);base64,/,
              ''
            );
            newZip.file(fileName, basePic, { base64: true });
          }
        });
      }
    }
    return this.isSiCheSequence() ? folderName : name;
  },

  /**
   * 表盘预览图处理
   * */
  processPreview (dialConfig, preview, zip, imageMap) {
    if (preview) {
      this.processImagesAndZip(
        dialConfig,
        null,
        null,
        [preview],
        zip,
        imageMap,
        false,
        false,
        'tn'//思澈预览图默认叫做tn
      );
      dialConfig.preview = 'tn';
    }
  },

  /**
   * 非组件的表盘背景处理
   * */
  processBkg (dialConfig, bkg, zip, imageMap) {
    let fileNameRuleParams = {};
    if (bkg && bkg.show) {
      if (bkg.bgType == 0 && bkg.bgType != null && bkg.bgType != undefined) {
        dialConfig.bg = {
          x: Math.round(bkg.x),
          y: Math.round(bkg.y),
          w: Math.round(bkg.w),
          h: Math.round(bkg.h),
          type: "color",
          color: this.color2Hex(bkg.bgcolor),
          align: 0,
          opa: !isNaN(bkg.opa) ? Math.round((bkg.opa / 100) * 255) : 255,
        };
      } else {
        if (bkg.bgType == 1 || bkg.bgType == 4) {
          if (bkg.imgs && bkg.imgs.length > 0) {
            fileNameRuleParams = {
              isBg: true,
              type: bkg.bgType == 1 ? "picture" : "gif",
              picture_name: 'dialBg',
            };
            const fileName = this.processImagesAndZip(
              dialConfig,
              fileNameRuleParams,
              null,
              bkg.imgs,
              zip,
              imageMap,
              false
            );
            if (fileName) {
              dialConfig.bg = {
                x: Math.round(bkg.x),
                y: Math.round(bkg.y),
                w: Math.round(bkg.w),
                h: Math.round(bkg.h),
                type: bkg.bgType == 1 ? "picture" : "gif",
                picture_name: this.isSiCheSequence() ? fileName : 'dialBg',
                align: 0,
                opa: !isNaN(bkg.opa) ? Math.round((bkg.opa / 100) * 255) : 255,
              };
              if (bkg.bgType == 4) {
                if (bkg.mode) {
                  dialConfig.bg.mode = Number(bkg.mode);
                }
                if (bkg.freq) {
                  dialConfig.bg.freq = Number(bkg.freq);
                }
              }
            }
          }
        } else if (bkg.bgType == 2) {
          let images = [];
          bkg.sunswitch.forEach(item => {
            if (item.imgs.length > 0) {
              images.push(item.imgs[0])
            }
          });
          if (images.length == 2) {
            const imgGroup = {};
            imgGroup.bpp = images[0].bpp;
            imgGroup.format = images[0].format;
            imgGroup.name = "sunswitch";
            fileNameRuleParams = {
              isBg: true,
              type: "sun_up_down",
              picture_name: 'dialBg',
            };
            const sunswitch = this.processImagesAndZip(
              dialConfig,
              fileNameRuleParams,
              imgGroup,
              images,
              zip,
              imageMap,
              false,
              true,
              false,
            );
            dialConfig.bg = {
              x: Math.round(bkg.x),
              y: Math.round(bkg.y),
              w: Math.round(bkg.w),
              h: Math.round(bkg.h),
              type: "sun_up_down",
              picture_name: this.isSiCheSequence() ? sunswitch : 'dialBg',
              picture_num: 2,
              align: 0,
              opa: !isNaN(bkg.opa) ? Math.round((bkg.opa / 100) * 255) : 255,
            };
          }
        } else if (bkg.bgType == 3) {
          // 帧序图片
          if (bkg.imgs && bkg.imgs.length > 0) {
            let images = bkg.imgs;
            const imgGroup = {};
            imgGroup.bpp = images[0].bpp;
            imgGroup.format = images[0].format;
            imgGroup.name = "bgImgs";
            fileNameRuleParams = {
              isBg: true,
              type: "frame",
              picture_name: 'dialBg',
            };
            const imgGroupName = this.processImagesAndZip(
              dialConfig,
              fileNameRuleParams,
              imgGroup,
              images,
              zip,
              imageMap,
              false,
              true,
              false,
            );
            dialConfig.bg = {
              x: Math.round(bkg.x),
              y: Math.round(bkg.y),
              w: Math.round(bkg.w),
              h: Math.round(bkg.h),
              type: "frame",
              mode: Number(bkg.mode),
              freq: Number(bkg.freq),
              picture_name: this.isSiCheSequence() ? sunswitch : 'dialBg',
              picture_num: bkg.imgs.length,
              align: 0,
              opa: !isNaN(bkg.opa) ? Math.round((bkg.opa / 100) * 255) : 255,
            };
          }

        };
      }
    } else {
      dialConfig.bg = {
        x: Math.round(bkg.x),
        y: Math.round(bkg.y),
        w: Math.round(bkg.w),
        h: Math.round(bkg.h),
        type: "color",
        color: this.color2Hex('#000000'),
        align: 0,
        opa: !isNaN(bkg.opa) ? Math.round((bkg.opa / 100) * 255) : 255,
      };
    }
  },


  /**
   * 表盘指针处理
   * */
  processDialPointer (dialConfig, it, i, zip, imageMap) {
    const props = this.getActiveProps(it);
    // 时分秒，如果只上传了一个，则widget表示对应的指针
    // 如果上传了一个以上，则widget表示time
    let hmsLength = props.filter(it => it.imgs.length > 0).length;
    if (hmsLength > 1) {
      props.reverse().forEach((prop, index) => {
        if (index == 2) {//取时针的数据就行
          const widget = this.processBase(dialConfig, it, i, {
            widget: "time",
            type: 'clock',
            font_num: hmsLength,
            opa: !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255,
            clock_bg: 0,
            clock_format: hmsLength == 3 ? prop.stepless_rotation : 2,//0:有秒指针一秒转一下,1：有秒指针实时刷新，2：无秒指针
          });
          if (widget) {
            let imgs = props.reverse().filter(it => it.imgs.length > 0).map(it => it.imgs[0]);
            let fileNameRuleParams = {
              widget: "time",
              content: i,
              font: 'dialPointer'
            };
            widget.font = 'dialPointer';
            let imageFont = this.processImagesAndZip(
              dialConfig,
              fileNameRuleParams,
              prop.imgGroup,
              imgs,
              zip,
              imageMap,
              true,
              false
            );
            // widget.stepless_rotation = prop.stepless_rotation //无极旋转和普通旋转

            if (imageFont || this.isSiCheSequence()) {
              this.processBaseProps(prop, widget);
              widget.h_pivot_x = Math.round(props[0].cx);
              widget.h_pivot_y = Math.round(props[0].cy);
              widget.m_pivot_x = Math.round(props[1].cx);
              widget.m_pivot_y = Math.round(props[1].cy);
              if (hmsLength == 3) {
                widget.s_pivot_x = Math.round(props[2].cx);
                widget.s_pivot_y = Math.round(props[2].cy);
              } else {
                widget.s_pivot_x = 0;
                widget.s_pivot_y = 0;
              }
              widget.pic_pivot_x = Math.round(widget.w / 2);
              widget.pic_pivot_y = Math.round(widget.h / 2);
            } else {
              delete widget[prop.type];
            }

            // 新增字段
            // widget.anim = {
            //   anim_type:0, // 0：无动画（默认），1：指针动画(从0点到当前时间)...
            //   anim_time:'1000',// 动画持续时间，单位毫秒，默认为1000毫秒
            // };

          }
        }
      });
    } else if (hmsLength == 1) {
      props.reverse().forEach((prop, index) => {
        if (prop.imgs.length > 0) {
          const widget = this.processBase(dialConfig, it, i, {
            widget: prop.type,
            type: 'pointer',
            font_num: 1,
            opa: !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255,
            clock_bg: 0,
            clock_format: prop.stepless_rotation,//0:有秒指针一秒转一下,1：有秒指针实时刷新，2：无秒指针
          });
          if (widget) {
            if (index == 0) {
              widget.second_format = prop.stepless_rotation;//0:有秒指针一秒转一下,1：有秒指针实时刷新，2：无秒指针
            }
            let fileNameRuleParams = {
              widget: prop.type,
              content: i,
              font: 'dialPointer'
            };
            widget.font = 'dialPointer';
            let imageFont = this.processImagesAndZip(
              dialConfig,
              fileNameRuleParams,
              prop.imgGroup,
              prop.imgs,
              zip,
              imageMap,
              true,
              false
            );
            // widget.stepless_rotation = prop.stepless_rotation //无极旋转和普通旋转

            if (imageFont || this.isSiCheSequence()) {
              this.processBaseProps(prop, widget);
              widget.pivot_x = Math.round(prop.cx);
              widget.pivot_y = Math.round(prop.cy);
              widget.pic_pivot_x = Math.round(widget.w / 2);
              widget.pic_pivot_y = Math.round(widget.h / 2);
            } else {
              delete widget[prop.type];
            }
          }
        }
      });
    }
  },

  /**
   * 表盘刻度处理,和 ICON 一样
   * */
  processDialScale (dialConfig, it, i, zip, imageMap) {
    this.processDialIcon(dialConfig, it, i, zip, imageMap);
  },

  /**
   * 表盘ICON处理
   * */
  processDialIcon (dialConfig, it, i, zip, imageMap) {
    const prop = this.getActiveProps(it)[0];
    const widget = this.processBase(dialConfig, it, i, {
      widget: 'custom_pic',
      type: 'icon',
    });

    if (widget) {
      if (prop.imgs && prop.imgs.length > 0) {
        let fileNameRuleParams = {
          widget: 'custom_pic',
          content: i,
          font: prop.imgs[0].name.split('.')[0],
        };

        const fileName = this.processImagesAndZip(
          dialConfig,
          fileNameRuleParams,
          prop.imgGroup,
          prop.imgs,
          zip,
          imageMap,
          false,
          false,
          null
        );;
        if (this.isSiCheSequence()) {
          widget.font = fileName;
        } else {
          widget.font = prop.imgs[0].name.split('.')[0];
        }

        if (fileName) {
          widget.font_num = prop.imgs.length;
          widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
          // if (prop.imageType != 'icon') {
          //   widget.freq = Number(prop.freq);
          //   widget.mode = Number(prop.mode);
          // }
        }
      }
    }
  },


  /**
   * 表盘shortcut处理
   * */
  processDialShortcut (dialConfig, it, i, zip, imageMap) {
    const prop =this.getActiveProps(it)[0];
    // 快捷键要生成一个图片对象和一个快捷键对象
    // 当opacity == 0时，不导出该图片字段
    if (prop.opacity == 1) {//opacity 0 表示透明，1表示不透明
      // 调用图片协议生成一个图片对象
      this.processDialIcon(dialConfig, it, i, zip, imageMap);
    }
    // 快捷键对象
    const widget = this.processBase(dialConfig, it, i, {
      widget: 'shortcut',
      type: 'btn'
    });
    if (widget) {
      if (prop.funcCode) {
        widget.app = prop.funcCode;
      }
      widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
    }
  },

  /**
   * 表盘文本处理
   * */
  processDialText (dialConfig, it, i, zip, imageMap) {
    const widget = this.processBase(dialConfig, it, i, {
      widget: 'custom_pic',
      type: 'content',
      isShowAddwh: true
    });
    if (widget) {
      const prop = this.getActiveProps(it)[0];
      this.processBaseProps(prop, widget);
      if (prop.imgs && prop.imgs.length > 0) {
        widget.type = 'icon';
        let fileNameRuleParams = {
          widget: prop.type,
          content: i,
          font: 'dialText'
        };
        const fileName = this.processImagesAndZip(
          dialConfig,
          fileNameRuleParams,
          prop.imgGroup,
          prop.imgs,
          zip,
          imageMap,
          false
        );;
        if (this.isSiCheSequence()) {
          widget.font = fileName;
          widget.bg = fileName;
        } else {
          widget.font = 'dialText';
          widget.bg = 'dialText';
        }
      } else {
        if (prop.align) {
          widget.align = prop.align;
        }
        if (prop.content) {
          widget.content = prop.content;
        }
      }
    }
  },

  /**
   * 表盘数字时钟处理
   * */
  processDialClock (dialConfig, it, i, zip, imageMap) {
    if (it.szlx == 'clock') {
      if (this.processBase(dialConfig, it, i)) {
        const props = this.getActiveProps(it);
        props.filter(item => item.show).forEach(prop => {
          let widgetType = 'hour';
          let indexFileName = true;
          let useFileName = false;
          let groupName = "";

          if (prop.type === 'hms' || prop.type === 'time' || prop.type === 'time1') {
            widgetType = 'time';
          } else if (prop.type === 'hour') {
            widgetType = 'hour';
          } else if (prop.type === 'minute') {
            widgetType = 'minute';
          } else if (prop.type === 'second') {
            widgetType = 'second';
          } else if (prop.type === 'apm') {
            widgetType = 'APM';
            indexFileName = false;
            useFileName = false;
          }

          // 选择高低位时，修改widgetType值
          if (['minute', 'second', 'hour']) {
            if (prop.bit && prop.bit.length == 1) {
              if (prop.bit[0] == 'hi') {
                widgetType += '_H'
              } else {
                widgetType += '_L'
              }
            }
          }


          const widget = this.processBase(dialConfig, prop, i, {
            widget: widgetType,
            type: prop.imgs && prop.imgs.length > 0 ? "picture_digit" : "internal_font",
            isShowAddwh: true,
          });
          if (prop.type === 'hms') {
            widget.time_format = "HH:MM:SS";
          } else if (prop.type === 'time') {
            widget.time_format = "HH:MM";
          } else if (prop.type === 'time1') {
            widget.time_format = "HHMM";
          }
          if (widget) {
            this.processBaseProps(prop, widget);
            if (prop.imgs && prop.imgs.length > 0) {
              if (prop.imgGroup) {

                let fileNameRuleParams = {
                  widget: widgetType,
                  content: i,
                  font: 'dialClock'
                };

                const fileName = this.processImagesAndZip(
                  dialConfig,
                  fileNameRuleParams,
                  prop.imgGroup,
                  prop.imgs,
                  zip,
                  imageMap,
                  indexFileName,
                  useFileName,
                  groupName
                );
                if (this.isSiCheSequence()) {
                  widget.font = fileName;
                } else {
                  widget.font = 'dialClock';
                }
                widget.font_num = prop.imgs.length;
                widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
              }
            } else {
              widget.fg_opa = !isNaN(prop.fg_opa) ? Math.round((prop.fg_opa / 100) * 255) : 255;// 文字透明度
              widget.bg_opa = !isNaN(prop.bg_opa) ? Math.round((prop.bg_opa / 100) * 255) : 255;// 背景透明度
              widget.font_in = Number(prop.fontSize);// 字号 
              widget.word_space = prop.letterSpacing;// 文字间距
              widget.font_color = this.color2Hex(prop.fgcolor);// 字体颜色   
              widget.font_bg_color = prop.fgrender;// 背景色
            }
          }
        });
      }
    } else {
      // 数字时钟控件新增的日出时间，日落时间功能支持-20251022（这两个类似实际归类于数字控件，只是格式符合数字时钟的就在这里写了）
      let prop = this.getActiveProps(it).find(it => it.type == 'time');
      const widget = this.processBase(dialConfig, prop, i, {
        widget: it.szlx,
        type: prop.imgs && prop.imgs.length > 0 ? "picture_digit" : "internal_font",
        isShowAddwh: true,
      });
      let alignObj = {
        'left': 0,
        'center': 1,
        'right': 2,
      };
      let indexFileName = true;
      let useFileName = false;
      let groupName = "";
      if (widget) {
        this.processBaseProps(prop, widget);
        if (prop.imgs && prop.imgs.length > 0) {
          if (prop.imgGroup) {

            let fileNameRuleParams = {
              widget: it.szlx,
              content: i,
              font: 'dialData'
            };

            const fileName = this.processImagesAndZip(
              dialConfig,
              fileNameRuleParams,
              prop.imgGroup,
              prop.imgs,
              zip,
              imageMap,
              indexFileName,
              useFileName,
              groupName
            );
            if (this.isSiCheSequence()) {
              widget.font = fileName;
            } else {
              widget.font = 'dialData';
            }
            widget.font_num = prop.imgs.length;
            widget.align = alignObj[prop.align];
            widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
          }
        } else {
          widget.fg_opa = !isNaN(prop.fg_opa) ? Math.round((prop.fg_opa / 100) * 255) : 255;// 文字透明度
          widget.bg_opa = !isNaN(prop.bg_opa) ? Math.round((prop.bg_opa / 100) * 255) : 255;// 背景透明度
          widget.font_in = Number(prop.fontSize);// 字号 
          widget.word_space = prop.letterSpacing;// 文字间距
          widget.font_color = this.color2Hex(prop.fgcolor);// 字体颜色   
          widget.align = alignObj[prop.align];
          widget.font_bg_color = prop.fgrender;// 背景色
        }
      }
    }
  },

  /**
   * 表盘日期控件处理
   * */
  processDialDate (dialConfig, it, i, zip, imageMap) {
    if (this.processBase(dialConfig, it, i)) {
      let alignArr = {
        left: 0,
        center: 1,
        right: 2
      };
      const props = this.getActiveProps(it);
      props.forEach(prop => {
        let type = prop.imgs && prop.imgs.length > 0 ? "picture_digit" : "internal_font";
        let widgetType = '';
        if (prop.type == 'year') {
          widgetType = 'year';
        }
        if (prop.type == 'yy') {
          widgetType = 'year';
        }
        if (prop.type == 'month') {
          widgetType = 'month';
        }
        if (prop.type == 'week') {
          widgetType = 'week';
        }
        if (prop.type == 'day') {
          widgetType = 'day';
        }
        if (prop.type == 'date') {
          widgetType = 'date';
        }

        const widget = this.processBase(dialConfig, prop, i, {
          widget: widgetType,
          type: type,
          x: Math.round(it.x),
          y: Math.round(it.y),
          w: Math.round(it.w),
          h: Math.round(it.h),
        });
        if (widget) {
          this.processBaseProps(prop, widget);
          // 这部分表示公共属性，上传和不上传图片都用（下面写在各个条件中的，则是各个条件中的属性）
          if (prop.type === 'year' || prop.type === 'yy') {
            if (prop.sjgs == 2) {
              widget.year_format = "YYYY"
            } else if (prop.sjgs == 7) {
              widget.year_format = "YY"
            }
          }
          widget.align = alignArr[prop.textAlign] || 0;
          if (prop.imgs && prop.imgs.length > 0) {
            if (prop.type === 'date') {
              // DDMM,MMDD，DD-MM,MM-DD,DD/MM,MM/DD 
              //月日0  日月1
              if (prop.sjgs == 0) {
                widget.date_format = "MM-DD"
              } else if (prop.sjgs == 1) {
                widget.date_format = "DD-MM"
              }
            }
            if (prop.type === 'month') {
              widget.month_format = 1  //0表示0-9十张图片  1表示上传12张英文单词图片（因当前系统只支持这种形式，所以默认设置为1）
            }
            if (prop.imgGroup) {

              let fileNameRuleParams = {
                widget: widgetType,
                content: i,
                font: 'dialDate'
              };

              const fileName = this.processImagesAndZip(
                dialConfig,
                fileNameRuleParams,
                prop.imgGroup,
                prop.imgs,
                zip,
                imageMap,
              );;
              if (this.isSiCheSequence()) {
                widget.font = fileName;
              } else {
                widget.font = 'dialDate';
              }

              widget.font_num = prop.imgs.length;
              widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
            }
          } else {
            if (prop.type === 'date') {
              // DDMM,MMDD，DD-MM,MM-DD,DD/MM,MM/DD 
              //月日0  日月1
              if (prop.sjgs == 0) {
                if (prop.date_format == 0) {
                  widget.date_format = "MMDD"
                } else if (prop.date_format == 1) {
                  widget.date_format = "MM-DD"
                } else {
                  widget.date_format = "MM/DD"
                }
              } else if (prop.sjgs == 1) {
                if (prop.date_format == 0) {
                  widget.date_format = "DDMM"
                } else if (prop.date_format == 1) {
                  widget.date_format = "DD-MM"
                } else {
                  widget.date_format = "DD/MM"
                }
              }
            }
            // 月不上传图片时使用内部字库
            if (prop.type === 'month') {
              widget.month_format = prop.dmonth;
            }
            if (prop.type === 'week') {
              //星期0-5依次对应风格MON、mon、monday、Monday、MONDAY、Mon
              //思澈               0   1     4       5       3      2
              if (prop.sqxx == 0) {
                widget.week_format = 1
              } else if (prop.sqxx == 1) {
                widget.week_format = 2
              } else if (prop.sqxx == 2) {
                widget.week_format = 5
              } else if (prop.sqxx == 3) {
                widget.week_format = 6
              } else if (prop.sqxx == 4) {
                widget.week_format = 4
              } else if (prop.sqxx == 5) {
                widget.week_format = 3
              } else {
                widget.week_format = 0
              };
            }
            // 内部字库
            widget.fg_opa = !isNaN(prop.fg_opa) ? Math.round((prop.fg_opa / 100) * 255) : 255;  // 文字透明度
            widget.bg_opa = !isNaN(prop.bg_opa) ? Math.round((prop.bg_opa / 100) * 255) : 255;    // 背景透明度
            widget.font_in = Number(prop.fontSize);      // 字号 
            widget.word_space = prop.letterSpacing;  // 文字间距
            widget.font_color = this.color2Hex(prop.fgcolor);   // 字体颜色    
            widget.font_bg_color = this.color2Hex(prop.fgrender);  // 文字背景色
          }
        }
      });
    }
  },

  /**
   * 表盘数据控件处理
   * */
  processDialData (dialConfig, it, i, zip, imageMap) {
    if (this.processBase(dialConfig, it, i,)) {
      const props = this.getActiveProps(it);

      let isWeather = false;
      let dataItem = null;
      let dataTypeWidget = null;
      //numwidth 是单个字符的宽度或单个图片的宽度,协议默认字符是16
      let numwidth = 16;
      let widgetType = null;
      let dataType = null;
      let widthArry = [];
      let widget = {};
      let alignArr = {
        'left': 0,
        'center': 1,
        'right': 2
      };
      props.forEach(prop => {
        switch (prop.type) {
          case 'number':
            let type = prop.imgs && prop.imgs.length > 0 ? "picture_digit" : "internal_font";
            dataType = prop.dataType;
            dataItem = prop.dataItem;
            widgetType = dataItem;

            if (dataType === 0) {
              //天气
              isWeather = true;
            } else {
              //dataItem 1、2、4、7依次对应类型steps、calorie、distance、heartrate

              if (dataItem === 'step') {
                widgetType = "steps";
              }
              if (dataItem === 'calorie') {
                widgetType = "kcal";
              }
              if (dataItem === 'distance') {
                widgetType = "distance";
              }
              if (dataItem === 'heartrate') {
                widgetType = "heart_rate";
              }
              if (dataItem === 'battery') {
                widgetType = "battery";
              }

            }
            // console.log(it,111111111)
            widget = this.processBase(dialConfig, prop, i, {
              widget: widgetType,
              type: type,
              isShowAddwh: true,
            });
            widget.rotate_angle = Number(prop.rotationAngle) || 0;

            if (widgetType !== null) {
              if (widget) {
                if (prop.imgs && prop.imgs.length > 0) {
                  if (prop.imgGroup) {
                    let fileNameRuleParams = {
                      widget: widgetType,
                      content: i,
                      font: 'dialData'
                    };
                    // widget.font_num = prop.imgs.length;
                    let newImgArr = [];
                    if (props.find(val => val.type == 'units').imgs.length > 0) {
                      newImgArr = [...prop.imgs, ...props.find(val => val.type == 'units').imgs];
                    } else {
                      newImgArr = prop.imgs;
                    }
                    widget.font_num = newImgArr.length;
                    const fileName = this.processImagesAndZip(
                      dialConfig,
                      fileNameRuleParams,
                      prop.imgGroup,
                      newImgArr,
                      zip,
                      imageMap,
                      true,
                      false
                    );;
                    if (this.isSiCheSequence()) {
                      widget.font = fileName;
                    } else {
                      widget.font = 'dialData';
                    }
                    widget.align = alignArr[prop.align] || 0;
                    widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
                  }
                } else {
                  widget.align = alignArr[prop.align] || 0;
                  widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
                  widget.fg_opa = !isNaN(prop.fg_opa) ? Math.round((prop.fg_opa / 100) * 255) : 255;  // 文字透明度
                  widget.bg_opa = !isNaN(prop.bg_opa) ? Math.round((prop.bg_opa / 100) * 255) : 255;      // 背景透明度
                  widget.font_in = Number(prop.fontSize);
                  widget.word_space = prop.letterSpacing;
                  widget.font_color = this.color2Hex(prop.fgcolor);
                  widget.font_bg_color = this.color2Hex(prop.fgrender);
                }
                this.processBaseProps(prop, widget);
              }
            }
            break;
          case 'units': //单位
            if (
              [
                "walk_time",
                "blood_oxygen",
                "battery",
                "kcal",
                "distance",
                "heart_rate",
                "temprature",
                "humidity",
                "min_temp",
                'max_temp',
                "min_blo_oxy",
                "max_blo_oxy",
                "min_hr",
                "max_hr",
                "sleep",
                "active_time",
              ].includes(widgetType)) {
              const followMap = {
                '1': 1, // 跟随
                '-1': 0, // 隐藏
                '0': 2, // 固定
              };
              widget.unit = {
                "unit_pos": followMap[prop.follow] !== undefined ? followMap[prop.follow] : '',// 0:隐藏 1：跟随，2：固定
                "unit_x": prop.x,        // 仅单位固定有效,单位图标X坐标
                "unit_y": prop.y,        // 仅单位固定有效,单位图标Y坐标
                //1跟随
                // "unit_offset_x": prop.follow == 1 ? Math.abs(prop.x - props.filter(item => item.type == "number")[0].x) : 0, // 单位到的x坐标偏移  跟随状态下有效
                // "unit_offset_y": prop.follow == 1 ? Math.abs(prop.y - props.filter(item => item.type == "number")[0].y) : 0, // 单位到的y坐标偏移  跟随状态下有效
                "unit_offset_x": 0,
                "unit_offset_y": 0,
                "unit_align": 10, //跟随状态下有效,所有对齐传数字0至11，TOP_LEFT=0,TOP_MID=1,TOP_RIGHT=2,BOTOM_LEFT=3,BOTTOM_MID=4,BOTTOM_RIGHT=5,LEFT_TOP=6,LEFT_MID=7,LEFT_BOTTOM=8,RIGHT_TOP=9,RIGHT_MID=10,RIGHT_BOTTOM=11
              };
              if (widgetType == 'kcal') {
                widget.unit.unit_format = prop.unitFormat || 0; //0：kcal（千卡），1：cal（卡）
              }
              if (['temprature', 'humidity', 'min_temp', 'max_temp'].includes(widgetType)) {
                widget.unit.unit_format = prop.unitFormat || 0; //0：自动(℃，℉)，1：°
              }
              if (['min_hr', 'max_hr'].includes(widgetType)) {
                widget.unit.unit_format = prop.unitFormat || 0; //单位格式，0小写bpm，1大写BPM
              }
              if (['sleep', 'active_tim'].includes(widgetType)) {
                widget.unit.unit_format = prop.unitFormat || 0; //单位格式，0：m，1：M（默认为0）
              }
            }
        }
      });
    }
  },

  /**
   * 表盘组合数字控件处理
   * */
  processDialCombineWidget (dialConfig, it, i, zip, imageMap) {
    let widget;
    let widgetType;
    let dataType = null;
    let dataItem = null;
    let alignArr = {
      left: 0,
      center: 1,
      right: 2
    };
    const props = this.getActiveProps(it);
    [props[0], props[1]] = [props[1], props[0]];
    props.forEach(prop => {
      switch (prop.type) {
        case 'number':
          let type = prop.imgs && prop.imgs.length > 0 ? "picture_digit" : "internal_font";
          dataType = prop.dataType;
          dataItem = prop.dataItem;
          widgetType = dataItem;

          if (dataType !== 0) {
            if (dataItem === 'step') {
              widgetType = "steps";
            }
            if (dataItem === 'calorie') {
              widgetType = "kcal";
            }
            if (dataItem === 'distance') {
              widgetType = "distance";
            }
            if (dataItem === 'heartrate') {
              widgetType = "heart_rate";
            }
            if (dataItem === 'battery') {
              widgetType = "battery";
            }
          }
          
          // console.log(it,111111111)
          widget = this.processBase(dialConfig, prop, i, {
            widget: widgetType,
            type: type,
            isShowAddwh: true,
          });

          // 颜色值转化
          this.processBaseProps(prop, widget);

          if (widget) {
            if (prop.imgs && prop.imgs.length > 0) {
              if (prop.imgGroup) {

                let fileNameRuleParams = {
                  widget: widgetType,
                  content: i,
                  font: 'dialCombineWidget'
                };

                const fileName = this.processImagesAndZip(
                  dialConfig,
                  fileNameRuleParams,
                  prop.imgGroup,
                  prop.imgs,
                  zip,
                  imageMap,
                  true,
                  false
                );;
                if (this.isSiCheSequence()) {
                  widget.font = fileName;
                } else {
                  widget.font = 'dialCombineWidget';
                }
                let newImgArr = [];
                if (props.find(val => val.type == 'units').imgs.length > 0) {
                  newImgArr = [...prop.imgs, ...props.find(val => val.type == 'units').imgs];
                } else {
                  newImgArr = prop.imgs;
                }
                widget.font_num = newImgArr.length;
                widget.align = alignArr[prop.align] || 0;
                widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
              }
            } else {
              widget.align = alignArr[prop.align] || 0;
              widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
              widget.fg_opa = !isNaN(prop.fg_opa) ? Math.round((prop.fg_opa / 100) * 255) : 255; // 文字透明度
              widget.bg_opa = !isNaN(prop.bg_opa) ? Math.round((prop.bg_opa / 100) * 255) : 255;     // 背景透明度
              widget.font_in = Number(prop.fontSize);
              widget.word_space = prop.letterSpacing;
              widget.font_color = this.color2Hex(prop.fgcolor);
              widget.font_bg_color = this.color2Hex(prop.fgrender);
            }
            this.processBaseProps(prop, widget);
          }
          break;
        case 'units': //单位
          if (
            [
              "walk_time",
              "blood_oxygen",
              "battery",
              "kcal",
              "distance",
              "heart_rate",
              "temprature",
              "humidity",
              "min_temp",
              'max_temp',
              "min_blo_oxy",
              "max_blo_oxy",
              "min_hr",
              "sleep",
              "active_time",
            ].includes(widgetType)) {
            const followMap = {
              '1': 1, // 跟随
              '-1': 0, // 隐藏
              '0': 2, // 固定
            };
            widget.unit = {
              "unit_pos": followMap[prop.follow] !== undefined ? followMap[prop.follow] : '',// 0:隐藏 1：跟随，2：固定
              "unit_x": prop.x,        // 仅单位固定有效,单位图标X坐标
              "unit_y": prop.y,        // 仅单位固定有效,单位图标Y坐标
              //1跟随
              // "unit_offset_x": prop.follow == 1 ? Math.abs(prop.x - props.filter(item => item.type == "number")[0].x) : 0, // 单位到的x坐标偏移  跟随状态下有效
              // "unit_offset_y": prop.follow == 1 ? Math.abs(prop.y - props.filter(item => item.type == "number")[0].y) : 0, // 单位到的y坐标偏移  跟随状态下有效
              "unit_offset_x": 0,
              "unit_offset_y": 0,
              "unit_align": 10, //跟随状态下有效,所有对齐传数字0至11，TOP_LEFT=0,TOP_MID=1,TOP_RIGHT=2,BOTOM_LEFT=3,BOTTOM_MID=4,BOTTOM_RIGHT=5,LEFT_TOP=6,LEFT_MID=7,LEFT_BOTTOM=8,RIGHT_TOP=9,RIGHT_MID=10,RIGHT_BOTTOM=11
            };
            if (widgetType == 'kcal') {
              widget.unit.unit_format = prop.unitFormat || 0; //0：kcal（千卡），1：cal（卡）
            }
            if (['temprature', 'humidity', 'min_temp', 'max_temp'].includes(widgetType)) {
              widget.unit.unit_format = prop.unitFormat || 0; //0：自动(℃，℉)，1：°
            }
            if (['min_hr', 'max_hr'].includes(widgetType)) {
              widget.unit.unit_format = prop.unitFormat || 0; //单位格式，0小写bpm，1大写BPM
            }
            if (['sleep', 'active_tim'].includes(widgetType)) {
              widget.unit.unit_format = prop.unitFormat || 0; //单位格式，0：m，1：M（默认为0）
            }
          }
        case 'icon':
          let icon_name = null;
          if (prop.imgs && prop.imgs.length > 0) {
            if (widget) {
              if (prop.imgs && prop.imgs.length > 0) {
                let fileNameRuleParams = {
                  widget: widgetType,
                  content: i,
                  font: 'dialCombineWidgetIcon',
                };
                icon_name = this.processImagesAndZip(
                  dialConfig,
                  fileNameRuleParams,
                  prop.imgGroup,
                  prop.imgs,
                  zip,
                  imageMap,
                  false,
                  false,
                  null
                );
              }
            }
          }
          widget.icon = {
            "is_show": 1, // 0:隐藏 1：显示
            "icon_space": 0,
            "icon_name": 'dialCombineWidgetIcon'
          };
        default:
          break;
      }
    });
  },

  /**
     * 图形处理,也叫数据指针
     * */
  processDialDataPointer (dialConfig, it, i, ezip, noEzip, imageMap) {
    if (this.processBase(dialConfig, it)) {
      const props = this.getActiveProps(it);
      let imgObj = props.find(prop => prop.type === 'image') || {};
      props.forEach(prop => {
        switch (prop.type) {
          // case 'image'://底图必须单独用一个icon来做，multimeter没有背景图字段
          //   this.processDialIcon(dialConfig, it, zip, imageMap, false);
          //   break;
          case 'multimeter': //图形
            let widget = this.processBase(dialConfig, it, i, {
              widget: prop.content,//content是在后台系统配置的，该配置值不一定和协议所需的值是一模一样的，需要统一
              type: 'pointer'
            });

            widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
            // 老方案
            // widget.pointer_direction = prop.direction || 0;
            // widget.start_angle = prop.startangle ? prop.startangle % 360 || 360 : 0;
            // widget.end_angle = prop.endangle ? prop.endangle % 360 || 360 : 0;
            // 张建飞2024-11-19提出修改为以下方式,去除旋转方向，直接给用户输入的值
            if (prop.startangle <= prop.endangle) {
              widget.pointer_direction = 0;
            } else {
              widget.pointer_direction = 1;
            }
            widget.start_angle = prop.startangle || 0;
            widget.end_angle = prop.endangle || 0;

            widget.pivot_x = prop.config.pcenterx;
            widget.pivot_y = prop.config.pcentery;
            widget.pic_pivot_x = Math.round(widget.w / 2);
            widget.pic_pivot_y = Math.round(widget.h / 2);
            widget.clock_bg = Number(imgObj.imgs.length) > 0 ? 1 : 0;
            widget.font_num = Number(imgObj.imgs.length) + Number(prop.imgs.length);

            const imgGroup = {};
            if (prop.imgs && prop.imgs.length > 0) {
              imgGroup.bpp = prop.imgs[0].bpp;
              imgGroup.format = prop.imgs[0].format;
              imgGroup.name = "pointerImgs";
            }

            let fileNameRuleParams = {
              widget: prop.content,
              content: i,
              font: 'dialDataPointer'
            };
            widget.font = 'dialDataPointer';
            // 指针对应的图片
            this.processImagesAndZip(
              dialConfig,
              { ...fileNameRuleParams, fontIndex: 1 },
              imgGroup,
              [...prop.imgs],
              noEzip,
              imageMap,
              false,
              false,
              false
            );
            // 背景对应的图片
            if (imgObj.imgs.length > 0) {
              this.processImagesAndZip(
                dialConfig,
                { ...fileNameRuleParams, fontIndex: 0 },
                imgGroup,
                [...imgObj.imgs],
                ezip,
                imageMap,
                false,
                false,
                false
              );
            }
            break;
          default:
            break;
        }
      });
    }
  },

  /**
   * 表盘圆形进度处理
   * */
  processDialRing (dialConfig, it, i, zip, imageMap) {
    if (this.processBase(dialConfig, it)) {
      const prop = this.getActiveProps(it)[0];


      // ring_round：是否圆角。取值「端点」，0表示圆角，1表示直角
      // fgcolor：前景色，bgcolor：背景色，ring_width：取值宽度，用于圆弧宽度显示，ring_round：是否圆角。取值「端点」，1表示圆角，0表示直角
      // bgcolor：前景色，bgrender：背景色  (widgetIcon bgrender 背景色)
      let widget = this.processBase(dialConfig, it, i, { widget: prop.dataType, type: 'ring' });
      widget.h = widget.w;
      widget.border_width = prop.barWidth;//圆环宽度
      widget.round_angle = prop.round ? 1 : 0;//直角圆角
      widget.color_bg = this.color2Hex(prop.barColor);
      widget.color_fg = this.color2Hex(prop.barValueColor);
      widget.bg_opa = !isNaN(prop.bg_opa) ? Math.round((prop.bg_opa / 100) * 255) : 255;
      widget.fg_opa = !isNaN(prop.fg_opa) ? Math.round((prop.fg_opa / 100) * 255) : 255;

      // 老方案
      // widget.ring_direction = 0;//顺时针逆时针,所有圆环暂时不支持逆时针,默认为0即可
      // if (prop.startangle < prop.endangle) {
      //   widget.start_angle = prop.startangle ? prop.startangle % 360 || 360 : 0;
      //   widget.end_angle = prop.endangle ? prop.endangle % 360 || 360 : 0;
      // } else {
      //   widget.start_angle = prop.endangle ? prop.endangle % 360 || 360 : 0;
      //   widget.end_angle = prop.startangle ? prop.startangle % 360 || 360 : 0;
      // }
      // 张建飞2024-11-19提出修改为以下方式,去除旋转方向，直接给用户输入的值
      widget.start_angle = prop.startangle || 0;
      widget.end_angle = prop.endangle || 0;
      // 电量增加zone属性
      if (prop.dataType == 'battery') {
        widget.zone = prop.zone.map((it, i) => {
          return {
            zone_num: i + 1,
            start: Number(it.start),
            end: Number(it.end),
            zone_color: this.color2Hex(it.zone_color),
          }
        });
      }
      this.processBaseProps(widget, widget);
    }
  },


  /**
  * 表盘刻度进度处理(思澈应该没有这个)
  * */
  processDialMeter (dialConfig, it, i, zip, imageMap) {
    // let widget = this.processBase(dialConfig, it);
    if (this.processBase(dialConfig, it)) {
      let widget = this.processBase(dialConfig, it, i, { widget: prop.dataType, type: 'meter' });// 组件共同属性预处理fgcolor、fgrender、align、bgcolor、bgrender
      const prop =this.getActiveProps(it)[0]
      widget.arc_width = prop.arc_width;
      widget.arc_length = prop.arc_length;
      widget.cnt = prop.cnt;
      widget.arc_round = prop.round
      // fgcolor：前景色，bgcolor：背景色，
      widget.fgcolor = this.color2Hex(prop.barValueColor); // 圆弧的前景色
      widget.bgcolor = this.color2Hex(prop.barColor); // 圆弧的背景色
      // 圆环起始角度
      if (prop.startangle < prop.endangle) {
        widget.startangle = prop.startangle ? prop.startangle % 360 || 360 : 0; // 圆环起始角度
        widget.endangle = prop.endangle ? prop.endangle % 360 || 360 : 0; // 圆环终点角度
      } else {
        widget.startangle = prop.endangle ? prop.endangle % 360 || 360 : 0;
        widget.endangle = prop.startangle ? prop.startangle % 360 || 360 : 0;
      }
      // 处理类型
      widget.type = prop.dataType;
    }
  },

  /**
   * 表盘条形进度处理
   * */
  processDialProgressbar (dialConfig, it, i, zip, imageMap) {
    const prop =this.getActiveProps(it)[0];
    const widget = this.processBase(dialConfig, it, i, { widget: prop.dataType, type: 'progress_bar' });
    //向右延伸为0，向左为1，向上为2，向下为3
    let rotateObj = {
      "0": 0,
      "90": 1,
      "180": 0,
      "270": 1,
      "360": 0,
      "undefind": 0,
      "null": 0,
    };
    if (widget) {
      this.processBaseProps(prop, widget);
      widget.round_angle = prop.round ? 1 : 0;// ring_round：是否圆角。取值「端点」，1表示圆角，0表示直角
      widget.bar_direction = rotateObj["" + it.r];
      widget.color_bg = this.color2Hex(prop.barColor);
      widget.color_fg = this.color2Hex(prop.barValueColor);
      widget.bg_opa = !isNaN(prop.bg_opa) ? Math.round((prop.bg_opa / 100) * 255) : 255;
      widget.fg_opa = !isNaN(prop.fg_opa) ? Math.round((prop.fg_opa / 100) * 255) : 255;
      widget.border_width = prop.barWidth;//条形进度条宽度（目前协议没有，预留）
      if (widget.round_angle) {
        widget.radius_circle = prop.radius_circle;
      }
      // 电量增加zone属性
      if (prop.dataType == 'battery') {
        widget.zone = prop.zone.map((it, i) => {
          return {
            zone_num: i + 1,
            start: Number(it.start),
            end: Number(it.end),
            zone_color: this.color2Hex(it.zone_color),
          }
        });
      }
    }
  },

  /**
   * 表盘自定义进度处理
   * */
  processDialCustomProgress (dialConfig, it, i, zip, imageMap) {
    const prop =this.getActiveProps(it)[0];
    const widget = this.processBase(dialConfig, it, i, { widget: prop.dataType });
    if (widget) {
      widget.type = 'frame';
      this.processBaseProps(prop, widget);
      //LVGL项目
      if (vm.$store.state.isLvgl && (widget.type == 'battery' || !!prop.limit)) {
        // 自定义进度当数据类型选择“电量”时，iwf.json数据节点"type":"battery"文件输出：   style：取值1，当使用自定义图片时取值1
        widget.style = 1;
      }
      if (prop.imgGroup) {

        let fileNameRuleParams = {
          widget: prop.dataType,
          content: i,
          font: 'dialCustomProgress'
        };
        const fileName = this.processImagesAndZip(
          dialConfig,
          fileNameRuleParams,
          prop.imgGroup,
          prop.imgs,
          zip,
          imageMap,
          true,
          false
        );;
        if (this.isSiCheSequence()) {
          widget.font = fileName;
        } else {
          widget.font = 'dialCustomProgress';
        }
        widget.font_num = prop.imgs.length;
        widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
      }
    }
  },

  /**
   * 表盘动画处理
   * */
  processDialAnima (dialConfig, it, i, zip, imageMap) {
    const prop = this.getActiveProps(it)[0];
    let imgs = [];
    let imgGroup = null;
    const widget = this.processBase(dialConfig, it, i, {
      widget: 'custom_pic',
      type: prop.imageType,
    });
    if (widget) {
      if (prop.imageType != 'gif') {
        imgs = prop.imgs;
        imgGroup = prop.imgGroup;
      } else {
        imgs = prop.gifImgs;
        imgGroup = prop.gifImgGroup;
      }
      if (imgs && imgs.length > 0) {

        let fileNameRuleParams = {
          widget: 'custom_pic',
          content: i,
          font: 'dialIcon'
        };

        const fileName = this.processImagesAndZip(
          dialConfig,
          fileNameRuleParams,
          imgGroup,
          imgs,
          zip,
          imageMap,
          false,
          false,
          null
        );
        if (this.isSiCheSequence()) {
          widget.font = fileName;
        } else {
          widget.font = 'dialIcon';
        }
        if (fileName) {
          widget.font_num = imgs.length;
          widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
          widget.mode = Number(prop.mode);
          widget.freq = Math.round(prop.time / prop.imgs.length);
        }
      }
    }
  },

  /**
   * 表盘健康三环处理
   * */
  processDialRing3 (dialConfig, it, i, zip, imageMap) {
    if (this.processBase(dialConfig, it, i,)) {
      const props = this.getActiveProps(it);
      props.reverse().forEach(prop => {
        this.processDialRing(dialConfig, prop, zip, imageMap, true);
      });
    }
  },

  /**
   * 表盘状态处理
   * */
  processDialStatus (dialConfig, it, i, zip, imageMap) {
    if (it.funcCode == 'bluetooth') {
      let widget = this.processBase(dialConfig, it, i, {
        widget: it.funcCode,
        type: 'icon',
      });
      if (widget) {
        const propItems = this.getActiveProps(it);
        const funcCode = it.funcCode;
        const images = [];
        propItems.forEach(item => {
          if (item.type === funcCode && item.imgs[0]) {
            images.push(item.imgs[0]);
          }
        });
        if (images.length > 0) {
          const imgGroup = {};
          imgGroup.bpp = images[0].bpp;
          imgGroup.format = images[0].format;
          if (funcCode == "bluetooth") {
            imgGroup.name = "bluetooth";

            let fileNameRuleParams = {
              widget: 'bluetooth',
              content: i,
              font: 'bluetooth'
            };
            const fileName = this.processImagesAndZip(
              dialConfig,
              fileNameRuleParams,
              imgGroup,
              images,
              zip,
              imageMap,
              true,
              false,
            );
            if (this.isSiCheSequence()) {
              widget.font = fileName;
            } else {
              widget.font = 'bluetooth';
            }
            widget.font_num = images.length;
            widget.opa = 255;
            delete widget.bgcolor;
            delete widget.bgrender;
          };
        }
      }
    };
    // 20251021 小红点固件端只要x和y，其他属性都不要
    if (it.funcCode == 'red_point') {
      let widget = this.processBase(dialConfig, it, i, {
        widget: it.funcCode,
      });
    }
  },

  /**
    * 天气处理
    * */
  processDialWeather (dialConfig, it, i, zip, imageMap) {
    if (this.processBase(dialConfig, it)) {
      const props = this.getActiveProps(it);
      props.forEach(prop => {
        let widget = this.processBase(dialConfig, it, i, {
          widget: 'weather',
          type: 'icon'
        });
        // widget.style = prop.style;
        // widget.fgcolor = this.color2Hex(prop.fgcolor);
        if (prop.imgGroup) {

          let fileNameRuleParams = {
            widget: prop.type,
            content: i,
            font: 'dialWeather'
          };

          const fileName = this.processImagesAndZip(
            dialConfig,
            fileNameRuleParams,
            prop.imgGroup,
            prop.imgs,
            zip,
            imageMap,
            false,
            true,
            false,
          );
          if (this.isSiCheSequence()) {
            widget.font = fileName;
          } else {
            widget.font = 'dialWeather';
          }
          widget.font_num = prop.imgs.length;
          widget.opa = !isNaN(prop.opa) ? Math.round((prop.opa / 100) * 255) : 255;
        }
      });
    }
  },

};

export default ProtocolUtil;



// WEBPACK FOOTER //
// ./src/utils/ProtocolUtilSiChe.js