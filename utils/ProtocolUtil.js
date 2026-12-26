// isShowAddwh   需要处理偏移1px问题的，需要在processBase 传入的widget对象中增加isShowAddwh属性


import { forEach } from "jszip";
import ImageUtil from "./ImageUtil";
import vm from '@/main.js';

// 常规=doui
// lvgl=炬芯
// 思澈 

/*
 * 协议处理的工具类
 * Author：LK
 * **/
const ProtocolUtil = {
  // IDW系列
  IDWValid() {
    const IDWDeviceIdArr = vm.$store.state.IDWDeviceIdArr;
    const deviceId = vm.$store.state.project.watchInfo.deviceId.replace(/\s+/g, '').toUpperCase()
    const valid = IDWDeviceIdArr.includes(deviceId);
    return valid
  },
  /**
   * 组件共同属性预处理
   * */
  processBase(dialConfig, it, widget) {

    if (it.show) {
      if (widget.widget) {
        // if (widget.isShowAddwh) {
        //   widget = Object.assign({}, widget, {
        //     x: Math.round(Number(it.x) + 1),
        //     y: Math.round(Number(it.y) + 1),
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
        //   widget = Object.assign({}, widget, {
        //     x: Math.round(Number(it.x) + 1),
        //     y: Math.round(Number(it.y) + 1),
        //     w: Math.round(Number(it.w) - 2),
        //     h: Math.round(Number(it.h) - 2),
        //   })
        // }

        this.processBaseProps(it, widget);
        if (widget.attr) {
          dialConfig[widget.attr].push(widget);
          return dialConfig[widget.attr][dialConfig[widget.attr].length - 1];
        } else {
          dialConfig.item.push(widget);
          return dialConfig.item[dialConfig.item.length - 1];
        }
      } else {
        return true;
      }
    }
    return false;
  },

  /**
   * 组件共同属性预处理
   * */
  processBaseProps(source, target) {
    if (source.fgcolor) {
      if (source.fgcolor.includes("#")) {
        source.fgcolor = source.fgcolor ? source.fgcolor.replace('#', '0xFF') : '0xFFFFFFFF';
      }
      target.fgcolor = source.fgcolor.trim();
    }
    if (source.fgrender) {
      if (source.fgrender.includes("#")) {
        source.fgrender = source.fgrender ? source.fgrender.replace('#', '0xFF') : '0xFFFFFFFF';
      }
      target.fgrender = source.fgrender.trim();
    }
    if (source.align) {
      target.align = source.align;
    }
    if (source.bgcolor) {
      if (source.bgcolor.includes("#")) {
        source.bgcolor = source.bgcolor ? source.bgcolor.replace('#', '0xFF') : '0xFFFFFFFF';
      }
      target.bgcolor = source.bgcolor.trim();
    }
    if (source.bgrender) {
      if (source.bgrender.includes("#")) {
        source.bgrender = source.bgrender ? source.bgrender.replace('#', '0xFF') : '0xFFFFFFFF';
      }
      target.bgrender = source.bgrender.trim();
    }
    // 渐变颜色
    if (source.change_color0) {
      if (source.change_color0.includes("#")) {
        source.change_color0 = source.change_color0 ? source.change_color0.replace('#', '0xFF') : '0xFFFFFFFF';
      }
      target.change_color0 = source.change_color0.trim();
    }
    if (source.change_color1) {
      if (source.change_color1.includes("#")) {
        source.change_color1 = source.change_color1 ? source.change_color1.replace('#', '0xFF') : '0xFFFFFFFF';
      }
      target.change_color1 = source.change_color1.trim();
    }

  },

  /**
   * 获取组件的active 属性
   * */
  getActiveProps(it) {
    return it[it.active];
  },

  // /**
  //  * 处理单张图片
  //  * return 图片名
  //  * */
  // processImagesAndZip(groupName,img,zip,imageMap){
  //     const fileName = img.id+"."+img.format
  //     if (zip&&imageMap) {
  //         const basePic = imageMap[img.id].replace(/^data:image\/(png|jpg);base64,/, "");
  //         if (groupName) {
  //             const folder = zip.folder(groupName);
  //             folder.file(fileName, basePic, { base64: true });
  //         }else{
  //             zip.file(fileName, basePic, { base64: true });
  //         }
  //     }
  //     return fileName
  // },

  /**
   * 图片命名规则处理
   * return 图片名
   * */
  imageFileNameHandle(dialConfig, img, gbpp, index, isUseFileName, cusPrefix) {
    if (isUseFileName) {//原条件gbpp && isUseFileName，后续更改中，gbpp貌似无用，因为lvgl要求所有图片都加_24bit
      if (vm.$store.state.isLvgl) {
        return img.name.split('.').join('_24bit.');//此处确实是_24bit.，注意！！！这个小数点不能去掉
      } else {
        return img.name;
      }
    }

    let namePrfix = img.id;
    if (index) {
      namePrfix = index;
    }
    if (cusPrefix) {
      namePrfix = cusPrefix;
    }
    if (
      (gbpp === null || gbpp === undefined) &&
      (img.bpp === 8 || img.bpp === 4)
    ) {
      //bmp如果是8位的，要增加_4bit
      namePrfix = namePrfix + '_4bit';
    }
    // 特殊规则，新协议需要所有的图片名加上_24bit
    if (vm.$store.state.isLvgl) {
      namePrfix = namePrfix + '_24bit';
    };
    if (img) {
      if (img.format) {
        return namePrfix + '.' + img.format;
      } else {
        return namePrfix + '.' + img.name.split('.')[1];
      }
    }
  },

  /**
  * '文字生成图片'命名规则处理
  * return 图片名
  * */
  textToimageFileNameHandle(dialConfig, imgGroup, type, img, index, isUseFileName) {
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
  processTextToImagesAndZip(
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
            /^data:image\/(png|jpg|bmp|jpeg);base64,/,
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
  processImagesAndZip(
    dialConfig,
    imgGroup,
    imgs,
    zip,
    imageMap,
    needIndexFileName,
    isUseFileName,
    cusPrefix,
    getFileNameIndex
  ) {
    let name = null;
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
          imgs[0],
          groupbpp,
          null,
          isUseFileName,
          cusPrefix
        );
      }
      if (zip && imageMap) {
        const _zip =
          imgGroup !== null && imgGroup !== undefined
            ? zip.folder(imgGroup.name)
            : zip;
        imgs.forEach((imgItem, index) => {
          let fileNameIndex = false;
          if (typeof getFileNameIndex === 'function') {
            fileNameIndex = getFileNameIndex(index);
          } else if (needIndexFileName) {
            fileNameIndex = index + '';
          }
          const fileName = this.imageFileNameHandle(
            dialConfig,
            imgItem,
            groupbpp,
            fileNameIndex,
            isUseFileName,
            cusPrefix
          );
          if (imgItem.zeroAndnineLongImage) {
            const basePic = imgItem.zeroAndnineLongImage.replace(
              /^data:image\/(png|jpeg|jpg|bmp);base64,/,
              ''
            );
            _zip.file(fileName, basePic, { base64: true });
          } else {
            const basePic = imageMap[imgItem.id].replace(
              /^data:image\/(png|jpeg|jpg|bmp);base64,/,
              ''
            );
            _zip.file(fileName, basePic, { base64: true });
          }
        });
      }
    }
    return name;
  },

  /**
   * 表盘预览图处理
   * */
  processPreview(dialConfig, preview, zip, imageMap) {
    if (preview) {
      const fileName = this.processImagesAndZip(
        dialConfig,
        null,
        [preview],
        zip,
        imageMap,
        false,
        false,
        'preview'
      );
      if (fileName) {
        dialConfig.preview = fileName;
      }
    }
  },

  /**
   * 非组件的表盘背景处理
   * */
  processBkg(dialConfig, bkg, zip, imageMap) {
    if (bkg && bkg.show) {
      // 纯色背景(bgType=0)：UIService.export 会把生成的纯色图回填进 imgs，
      if (bkg.bgType == 0 && bkg.bgType != null && bkg.bgType != undefined) {
        this.processDialIcon(dialConfig, bkg, zip, imageMap, null, true);
      } else {
        if (bkg.bgType == 1) {
          if (bkg.imgs && bkg.imgs.length > 0) {
            const fileName = this.processImagesAndZip(
              dialConfig,
              null,
              bkg.imgs,
              zip,
              imageMap,
              false
            );
            if (fileName) {
              dialConfig.bkground = fileName;
            }
          }
        } else if (bkg.bgType == 2) {
          const widget = {
            widget: 'custom',
            type: 'sunswitch',
            ...bkg.sunswitch[0].config,
          };
          delete widget.fgcolor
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
            widget.sunswitch = this.processImagesAndZip(
              dialConfig,
              imgGroup,
              images,
              zip,
              imageMap,
              false,
              true,
              false,
            );
            dialConfig.item.push(widget);
          }
        };
      }
    }
  },

  /**
   * 表盘背景处理
   * */
  processDialBg(dialConfig, it, zip, imageMap, attr) {
    if (this.processBase(dialConfig, it, { attr })) {
      const prop = this.getActiveProps(it)[0];
      if (prop.bgcolor) {
        this.processDialIcon(dialConfig, prop, zip, imageMap, attr, true);
      } else {
        if (prop.imgs && prop.imgs.length > 0) {
          const fileName = this.processImagesAndZip(
            dialConfig,
            prop.imgGroup,
            prop.imgs,
            zip,
            imageMap,
            false
          );
          if (fileName) {
            dialConfig.bkground = fileName;
          }
        }
      }
    }
  },

  /**
   * 表盘指针处理
   * */
  processDialPointer(dialConfig, it, zip, imageMap, attr) {
    const widget = this.processBase(dialConfig, it, {
      widget: 'watch',
      type: 'time',
      attr
    });
    if (widget) {
      const props = this.getActiveProps(it);
      if (vm.$store.state.isLvgl && props[0].multiple_style) {//当日期格式选择DD时
        widget.multiple_style = 1;
      }
      props.reverse().forEach(prop => {
        widget.stepless_rotation = prop.stepless_rotation
        switch (prop.type) {
          case 'hour':
            widget.hour = this.processImagesAndZip(
              dialConfig,
              prop.imgGroup,
              prop.imgs,
              zip,
              imageMap,
              false,
              true
            );
            if (widget.hour) {
              this.processBaseProps(prop, widget);
              if (!prop.imgGroup) {
                widget.hourcenterx = Math.round(prop.cx);
                widget.hourcentery = Math.round(prop.cy);
              } else {
                //汇顶
                widget.widget = 'watch_15'
              }
              widget.houranchorx = Math.round(widget.w / 2);
              widget.houranchory = Math.round(widget.h / 2);
            } else {
              delete widget.hour;
            }
            break;
          case 'minute':
            widget.minute = this.processImagesAndZip(
              dialConfig,
              prop.imgGroup,
              prop.imgs,
              zip,
              imageMap,
              false,
              true
            );
            if (widget.minute) {
              this.processBaseProps(prop, widget);
              if (!prop.imgGroup) {
                widget.mincenterx = Math.round(prop.cx);
                widget.mincentery = Math.round(prop.cy);
              } else {
                //汇顶
                widget.widget = 'watch_15'
              }
              widget.minanchorx = Math.round(widget.w / 2);
              widget.minanchory = Math.round(widget.h / 2);
            } else {
              delete widget.minute;
            }
            break;
          case 'second':
            widget.second = this.processImagesAndZip(
              dialConfig,
              prop.imgGroup,
              prop.imgs,
              zip,
              imageMap,
              false,
              true
            );
            if (widget.second) {
              this.processBaseProps(prop, widget);
              if (!prop.imgGroup) {
                widget.seccenterx = Math.round(prop.cx);
                widget.seccentery = Math.round(prop.cy);
              } else {
                //汇顶
                widget.widget = 'watch_15'
              }
              widget.secanchorx = Math.round(widget.w / 2);
              widget.secanchory = Math.round(widget.h / 2);
            } else {
              delete widget.second;
            }
            break;
          default:
            break;
        }
      });
    }
  },

  /**
   * 表盘刻度处理,和 ICON 一样
   * */
  processDialScale(dialConfig, it, zip, imageMap, attr) {
    this.processDialIcon(dialConfig, it, zip, imageMap, attr);
  },

  /**
   * 表盘ICON处理
   * */
  processDialIcon(dialConfig, it, zip, imageMap, attr, propSingle) {
    const prop = propSingle ? it : this.getActiveProps(it)[0];
    if (prop.funcCode) {
      // 快捷方式
      if (vm.$store.state.isLvgl) {
        const widgetIcon = this.processBase(dialConfig, it, {
          widget: 'custom',
          type: 'icon',
          attr
        });
        const widgetShortcut = this.processBase(dialConfig, it, {
          widget: 'custom',
          type: 'shortcut',
          attr
        });
        this.processBaseProps(prop, widgetIcon);
        if (widgetIcon.fgcolor) {
          widgetIcon.bgcolor = widgetIcon.fgcolor
          widgetShortcut.bgcolor = widgetIcon.fgcolor
          delete widgetIcon.fgcolor
          delete widgetShortcut.fgcolor
        }
        // 设置APP值
        widgetShortcut.app = prop.funcCode;
        if (prop.imgs && prop.imgs.length > 0) {
          const fileName = this.processImagesAndZip(
            dialConfig,
            null,
            prop.imgs,
            zip,
            imageMap,
            false,
            true,
          );
          widgetIcon.bg = fileName;
        }

      } else {
        const widget = this.processBase(dialConfig, it, {
          widget: 'custom',
          type: 'shortcut',
          attr
        });
        if (widget) {
          let cusPrefix = null;
          widget.app = prop.funcCode;
          cusPrefix = prop.funcCode;
          prop.imgGroup = {
            name: 'app',
            bpp: 16,
            format: 'bmp'
          };
          this.processBaseProps(prop, widget);
          if (widget.fgcolor) {
            widget.bgcolor = widget.fgcolor
            delete widget.fgcolor
          }

          if (prop.imgs && prop.imgs.length > 0) {
            const firstImg = prop.imgs[0];
            prop.imgGroup.bpp = firstImg.bpp;
            prop.imgGroup.format = firstImg.format;
            const fileName = this.processImagesAndZip(
              dialConfig,
              prop.imgGroup,
              prop.imgs,
              zip,
              imageMap,
              false,
              false,
              cusPrefix
            );
            if (fileName && widget.type !== 'shortcut') {
              widget.bg = fileName;
            }
          }
        }
      }

    } else {
      // 图片
      const widget = this.processBase(dialConfig, it, {
        widget: 'custom',
        type: 'icon',
        attr
      });
      if (widget) {
        this.processBaseProps(prop, widget);
        if (widget.fgcolor) {
          widget.bgcolor = widget.fgcolor
          delete widget.fgcolor
        }
        if (prop.imgs && prop.imgs.length > 0) {
          const fileName = this.processImagesAndZip(
            dialConfig,
            prop.imgGroup,
            prop.imgs,
            zip,
            imageMap,
            false,
            false,
            null
          );
          if (fileName) {
            widget.bg = fileName;
          }
        }
      }

    }
  },

  /**
   * 表盘文本处理
   * */
  processDialText(dialConfig, it, zip, imageMap, attr) {
    const widget = this.processBase(dialConfig, it, {
      widget: 'custom',
      type: 'content',
      isShowAddwh: true,
      attr
    });
    if (widget) {
      const prop = this.getActiveProps(it)[0];
      this.processBaseProps(prop, widget);
      if (prop.imgs && prop.imgs.length > 0) {
        widget.type = 'icon';
        const fileName = this.processImagesAndZip(
          dialConfig,
          prop.imgGroup,
          prop.imgs,
          zip,
          imageMap,
          false
        );
        if (fileName) {
          widget.bg = fileName;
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
  processDialClock(dialConfig, it, zip, imageMap, attr) {
    if (this.processBase(dialConfig, it, { attr })) {
      const props = this.getActiveProps(it);
      props.filter(item => item.show).forEach(prop => {
        let indexFileName = true;
        let useFileName = false;
        let widgetType = 'hour';
        let groupName = "";
        let bit = '';
        if (prop.bit && prop.bit.length === 1) {
          bit = prop.bit[0]
          if (bit === 'hi' || bit === 'lo' || bit === 'left' || bit === 'right') {
            widgetType = widgetType + bit
          } else {
            bit = '';
          }
        }
        if (prop.type === 'minute') {
          widgetType = 'min' + bit;
        } else if (prop.type === 'second') {
          widgetType = 'second' + bit;
        } else if (prop.type === 'time') {
          widgetType = 'time';
        } else if (prop.type === 'apm') {
          widgetType = 'apm';
          groupName = 'apm';
          indexFileName = false;
          useFileName = true;
        }
        // prop.x += 2
        // prop.y += 2
        // prop.w -= 4
        const widget = this.processBase(dialConfig, prop, {
          widget: 'custom',
          type: widgetType,
          isShowAddwh: true,
          attr
        });
        if (widget) {
          this.processBaseProps(prop, widget);
          if (prop.imgs && prop.imgs.length > 0) {
            if (prop.imgGroup) {
              widget.font = this.processImagesAndZip(
                dialConfig,
                prop.imgGroup,
                prop.imgs,
                zip,
                imageMap,
                indexFileName,
                useFileName
              );
              widget.fontnum = prop.imgs.length;
            }
          } else {
            // 如果没有上传图片，需要自己生成
            let base64Arr = [];
            if (prop.type === 'time') {
              // 时分需要生成11张图片，其他生成10张
              for (let i = 0; i < 11; i++) {
                let drawObj = {
                  text: i < 10 ? i + '' : ':',
                  h: prop.h,
                  fontsize: Number(prop.fontSize),
                  fontFamily: prop.fontFamily,
                  fontWeight: prop.fontWeight,
                  leftRightPadding: prop.letterSpacing,
                  color: prop.fgcolor,
                  name: i < 10 ? i + '' : ':',
                };
                let obj = ImageUtil.drawTextImageReturnBase64(drawObj);
                base64Arr.push(obj);
                if (obj.width) {
                  widget.w = obj.width * 5;
                };
              }
            } else if (prop.type === 'apm') {
              let APM = ['AM', 'PM'];
              let apm = ['am', 'pm'];
              for (let i = 0; i < 2; i++) {
                let drawObj = {
                  text: APM[i],
                  h: prop.h,
                  fontsize: Number(prop.fontSize),
                  fontFamily: prop.fontFamily,
                  fontWeight: prop.fontWeight,
                  leftRightPadding: prop.letterSpacing,
                  color: prop.fgcolor,
                  innerText: APM[1],
                  name: prop.language + '_' + apm[i],

                };
                let obj = ImageUtil.drawTextImageReturnBase64(drawObj);
                base64Arr.push(obj);
                if (obj.width) {
                  widget.w = obj.width;
                };
              }
            } else {
              for (let i = 0; i < 10; i++) {
                let drawObj = {
                  text: i + '',
                  h: prop.h,
                  fontsize: Number(prop.fontSize),
                  fontFamily: prop.fontFamily,
                  fontWeight: prop.fontWeight,
                  leftRightPadding: prop.letterSpacing,
                  color: prop.fgcolor,
                  name: i + '',
                };
                let obj = ImageUtil.drawTextImageReturnBase64(drawObj);
                base64Arr.push(obj);
                if (obj.width) {
                  widget.w = obj.width * 2;
                };
              }
            }

            widget.font = this.processTextToImagesAndZip(
              dialConfig,
              base64Arr,
              zip,
              useFileName,
              groupName
            );
            widget.fontnum = base64Arr.length;
          }
        }
      });
    }
  },

  /**
   * 表盘日期控件处理
   * */
  processDialDate(dialConfig, it, zip, imageMap, attr) {
    if (this.processBase(dialConfig, it, { attr })) {
      const props = this.getActiveProps(it);
      // 本处区分LGVL的MM+DD+FF和普通的(LGVGL必须要上传图片，不做自己生成图片处理)
      if (vm.$store.state.isLvgl && props[0].sjgs == 6) {
        let monthProp = props[5];
        let dayProp = props[6];
        let weekProp = props[7];
        const widget = this.processBase(dialConfig, monthProp, {
          widget: 'custom',
          type: 'combine_widget',
          isShowAddwh: true,
          attr
        });
        if (widget) {
          this.processBaseProps(monthProp, widget);
          widget.style = 3;
          widget.icon_num_internal1 = Number(monthProp.icon_num_internal1);
          widget.icon_num_internal2 = Number(monthProp.icon_num_internal2);
          if (monthProp.imgs && monthProp.imgs.length > 0) {
            if (monthProp.imgGroup) {
              widget.font1 = this.processImagesAndZip(
                dialConfig,
                monthProp.imgGroup,
                monthProp.imgs,
                zip,
                imageMap,
                false,
                true
              );
              widget.fontnum1 = monthProp.imgs.length;
            }
          }
          if (dayProp.imgs && dayProp.imgs.length > 0) {
            if (dayProp.imgGroup) {
              widget.font2 = this.processImagesAndZip(
                dialConfig,
                dayProp.imgGroup,
                dayProp.imgs,
                zip,
                imageMap,
                true,
                false
              );
              widget.fontnum2 = dayProp.imgs.length;
            }
          }
          if (weekProp.imgs && weekProp.imgs.length > 0) {
            if (weekProp.imgGroup) {
              widget.font3 = this.processImagesAndZip(
                dialConfig,
                weekProp.imgGroup,
                weekProp.imgs,
                zip,
                imageMap,
                false,
                true
              );
              widget.fontnum3 = weekProp.imgs.length;
            }
          }
        }
      } else {
        props.forEach(prop => {
          let indexFileName = true;
          let useFileName = false;
          let groupName = "";
          let widgetType = 'year';
          if (prop.type === 'date') {
            widgetType = 'date';
          }
          if (prop.type === 'day') {
            widgetType = 'day';
          }
          if (prop.type === 'month') {
            widgetType = 'month';
            groupName = 'month';
            indexFileName = false;
            useFileName = true;
          }
          if (prop.type === 'week') {
            widgetType = 'week';
            groupName = 'week';
            indexFileName = false;
            useFileName = true;
          }
          // prop.x += 2
          // prop.y += 2
          const widget = this.processBase(dialConfig, prop, {
            widget: 'custom',
            type: widgetType,
            attr,
            x: Math.round(prop.x),
            y: Math.round(it.y),
            w: Math.round(it.w),
            h: Math.round(it.h),
          });
          if (widget) {
            this.processBaseProps(prop, widget);
            if (prop.type === 'week' || prop.type === 'month') {
              //星期0-5依次对应风格MON、mon、monday、Monday、MONDAY、Man
              //月份0-5依次对应风格"JAN","jan","january","January","JANUARY","Jan"
              widget.style = prop.style ? Number(prop.style) : 0;
            }
            if (vm.$store.state.isLvgl && prop.type === 'month') {//只有LVGL项目下会有dmonth字段（MM时显示的月份风格）
              //月份0-5依次对应风格"JAN","jan","january","January","JANUARY","Jan"
              widget.dmonth = prop.dmonth ? Number(prop.dmonth) : 0;
            }
            if (prop.type === 'date') {
              //月日0  日月1
              widget.style = prop.sjgs ? Number(prop.sjgs) : 0;
            }
            if (vm.$store.state.isLvgl && prop.type === 'day' && prop.click_color) {//当日期格式选择DD时
              widget.click_color = 1;
            }
            if (vm.$store.state.isLvgl && prop.type === 'day' && prop.multiple_style) {//当日期格式选择DD时
              widget.multiple_style = 1;
            }
            if (vm.$store.state.isLvgl && prop.type === 'week' && prop.click_color) {//当星期勾选时
              widget.click_color = 1;
            }
            if (prop.imgs && prop.imgs.length > 0) {
              if (prop.imgGroup) {
                widget.font = this.processImagesAndZip(
                  dialConfig,
                  prop.imgGroup,
                  prop.imgs,
                  zip,
                  imageMap,
                  indexFileName,
                  useFileName
                );
                widget.fontnum = prop.imgs.length;
              }
            } else {
              // 如果没有上传图片，需要自己生成
              let base64Arr = [];
              // date需要生成11张图片，年月日生成10张，week生成7张
              if (prop.type === 'date') {
                for (let i = 0; i < 11; i++) {
                  let drawObj = {
                    text: i < 10 ? i + '' : '/',
                    h: prop.h,
                    fontsize: Number(prop.fontSize),
                    fontFamily: prop.fontFamily,
                    fontWeight: prop.fontWeight,
                    leftRightPadding: prop.letterSpacing,
                    color: prop.fgcolor,
                    name: i < 10 ? i + '' : '/',
                  };
                  let obj = ImageUtil.drawTextImageReturnBase64(drawObj);
                  base64Arr.push(obj);
                  if (obj.width) {
                    widget.w = obj.width * 5;
                  };
                }
              } else if (prop.type === 'week') {
                let MON = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
                let week = ['sun', 'mon', 'tue', 'wed', 'thur', 'fri', 'sat'];
                for (let i = 0; i < 7; i++) {
                  let drawObj = {
                    text: MON[i],
                    h: prop.h,
                    fontsize: Number(prop.fontSize),
                    fontFamily: prop.fontFamily,
                    fontWeight: prop.fontWeight,
                    leftRightPadding: prop.letterSpacing,
                    color: prop.fgcolor,
                    innerText: MON[1],
                    name: prop.language + '_' + week[i],
                  };
                  let obj = ImageUtil.drawTextImageReturnBase64(drawObj);
                  base64Arr.push(obj);
                  if (obj.width) {
                    widget.w = obj.width;
                  };
                }
              } else if (prop.type === 'month') {
                let MONTH = [
                  "JAN",
                  "FEB",
                  "MAR",
                  "APR",
                  "MAY",
                  "JUN",
                  "JUL",
                  "AUG",
                  "SEP",
                  "OCT",
                  "NOV",
                  "DEC",
                ];
                let month = [
                  'jan',
                  'feb',
                  'mar',
                  'apr',
                  'may',
                  'june',
                  'july',
                  'aug',
                  'sept',
                  'oct',
                  'nov',
                  'dec'
                ];
                for (let i = 0; i < 12; i++) {
                  let drawObj = {
                    text: MONTH[i],
                    h: prop.h,
                    fontsize: Number(prop.fontSize),
                    fontFamily: prop.fontFamily,
                    fontWeight: prop.fontWeight,
                    leftRightPadding: prop.letterSpacing,
                    color: prop.fgcolor,
                    innerText: MONTH[4],
                    name: prop.language + '_' + month[i],
                  };
                  let obj = ImageUtil.drawTextImageReturnBase64(drawObj);
                  base64Arr.push(obj);
                  if (obj.width) {
                    widget.w = obj.width;
                  };
                }
              } else {
                for (let i = 0; i < 10; i++) {
                  let drawObj = {
                    text: i + '',
                    h: prop.h,
                    fontsize: Number(prop.fontSize),
                    fontFamily: prop.fontFamily,
                    fontWeight: prop.fontWeight,
                    leftRightPadding: prop.letterSpacing,
                    color: prop.fgcolor,
                    name: i + '',
                  };
                  let obj = ImageUtil.drawTextImageReturnBase64(drawObj);
                  base64Arr.push(obj);
                  if (obj.width) {
                    if (prop.type === 'year') {
                      widget.w = obj.width * 4;
                    } else {
                      widget.w = obj.width * 2;
                    }
                  };
                }
              }
              widget.font = this.processTextToImagesAndZip(
                dialConfig,
                base64Arr,
                zip,
                useFileName,
                groupName
              );
              widget.fontnum = base64Arr.length;
            }
          }
        });
      };
    }
  },

  /**
   * 表盘数据控件处理
   * */
  processDialData(dialConfig, it, zip, imageMap, attr) {
    // lvgl版本处理
    if (vm.$store.state.isLvgl) {
      if (this.processBase(dialConfig, it, { attr })) {
        const props = this.getActiveProps(it);

        let isWeather = false;
        let dataItem = null;
        let dataTypeWidget = null;
        let dataItemTarget = null;
        //numwidth 是单个字符的宽度或单个图片的宽度,协议默认字符是16
        let numwidth = 16;
        let widgetType = null;
        let dataType = null;
        props.forEach(prop => {
          switch (prop.type) {
            case 'number':
              dataType = prop.dataType;
              dataItem = prop.dataItem;

              if (dataItem === 'weather') {
                //天气
                isWeather = true;
                widgetType = 'weather';
              } else {
                widgetType = dataItem;
                if (dataItem === 'step') {
                  dataItemTarget = 1;
                }
                if (dataItem === 'calorie') {
                  dataItemTarget = 2;
                }
                if (dataItem === 'distance') {
                  dataItemTarget = 4;
                }
                if (dataItem === 'heartrate') {
                  dataItemTarget = 7;
                }
              }
              if (widgetType !== null) {
                let widget = this.processBase(dialConfig, prop, {
                  widget: 'custom',
                  type: widgetType,
                  isShowAddwh: true,
                  attr
                });
                widget.rotangle = prop.rotationAngle ? Number(prop.rotationAngle) : 0;
                if (widget) {
                  this.processBaseProps(prop, widget);
                  dataTypeWidget = widget;
                  //2022.5.30，修改需求，协议文件未说明，根据颜工微信说明（以前确实没有这个字段，后续才开始加的），距离需要加上 metricinch=1，以解决手表转换公英制数据能变化
                  if (widgetType === 'distance') {
                    widget.metricinch = 1;
                  }

                  // 1数字切图 2内部字库 3内部字库 使用内部字库时图片无需处理，也不生成图片；反之正常处理
                  if ([2, 3].includes(prop.style)) {
                    widget.fontsize = Number(prop.fontSize);
                    widget.fontWeight = prop.fontWeight;
                    widget.fontFamily = prop.fontFamily;
                  } else {
                    delete widget.fontsize;//协议端判断是否采用内部字库，是通过判断fontsize字段（来自周小龙给的答复）
                    if (prop.imgs && prop.imgs.length > 0) {
                      numwidth = prop.imgs[0].width;
                      if (prop.imgGroup) {
                        widget.font = this.processImagesAndZip(
                          dialConfig,
                          prop.imgGroup,
                          prop.imgs,
                          zip,
                          imageMap,
                          true,
                          false
                        );
                        widget.fontnum = prop.imgs.length;
                      }
                    }
                  }
                  if (widgetType == 'battery') {
                    //协议端判断是否采用内部字库，是通过判断fontsize字段，再配合style表示不同的风格，如果不使用内部字库，fontSize一定要拿掉（来自周小龙给的答复）
                    if (prop.style == 1) {
                      widget.style = 0;//数字切图时style给0
                    } else if (prop.style == 2) {
                      widget.style = 1;//内部字库时style给1（0和1是两种不同的内部字库）
                    } else if (prop.style == 3) {
                      widget.style = 0;//内部字库时style给0（0和1是两种不同的内部字库）
                    }
                  } else if (widgetType == 'weather') {
                    if (prop.style == 1) {
                      widget.style = 2;
                    } else if (prop.style == 2) {
                      widget.style = 4;
                    } else if (prop.style == 3) {
                      widget.style = 5;
                    }
                    widget.layout = 0;//“layout”：区分单位的显示是在数据右方还是下方，0代表右方，1代表下方（仅天气使用）
                  } else {
                    // widget.style = prop.style;
                    if (widget.style) {
                      delete widget.style
                    }
                  }
                }
              }
              break;
            case 'units': //单位
              if (prop.follow !== undefined || prop.follow !== null) {
                prop.follow = parseInt(prop.follow)
              }
              if (!isWeather && prop.follow !== -1 && dataItemTarget !== null) {
                let widget = this.processBase(dialConfig, prop, {
                  widget: 'custom',
                  type: 'units',
                  isShowAddwh: true,
                  attr
                });
                if (widget) {
                  this.processBaseProps(prop, widget);
                  //hard code
                  widget.align = 'left';
                  widget.follow = parseInt(prop.follow);
                  //如果跟随，需要等于数字控件的 x
                  if (widget.follow === 1 && dataTypeWidget) {
                    widget.x = dataTypeWidget.x;
                    widget.y = dataTypeWidget.y;
                    widget.interval = prop.interval;
                  }

                  widget.style = prop.style ? prop.style : 2;
                  widget.target = dataItemTarget;

                  // 1数字切图 2内部字库 3内部字库 使用内部字库时图片无需处理，也不生成图片；反之正常处理
                  if ([1].includes(prop.style)) {
                    if (widget.style) {
                      delete widget.style
                    }
                    if (prop.imgs && prop.imgs.length > 0) {
                      if (prop.dataItem === "distance" && vm.$store.state.isLvgl) {
                        widget.icon_width = numwidth;
                        widget.data_width = numwidth;
                      }
                      if (prop.imgGroup) {
                        widget.font = this.processImagesAndZip(
                          dialConfig,
                          prop.imgGroup,
                          prop.imgs,
                          zip,
                          imageMap,
                          false,
                          true
                        );
                        widget.fontnum = prop.imgs.length;
                        widget.numwidth = numwidth;
                      }
                      if (widget.follow === 1 && dataTypeWidget) {
                        widget.w = prop.imgs[0].width + dataTypeWidget.w || 10000
                        widget.h = prop.imgs[0].height
                      }
                    }
                  }
                }
              }
              break;
            default:
              break;
          }
        });
      }
    } else {
      // 非lvgl版本处理
      if (this.processBase(dialConfig, it, { attr })) {
        const props = this.getActiveProps(it);

        let isWeather = false;
        let dataItem = null;
        let dataTypeWidget = null;
        let dataItemTarget = null;
        //numwidth 是单个字符的宽度或单个图片的宽度,协议默认字符是16
        let numwidth = 16;
        let widgetType = null;
        let dataType = null;
        let widthArry = [];
        props.forEach(prop => {
          switch (prop.type) {
            case 'number':
              dataType = prop.dataType;
              dataItem = prop.dataItem;

              if (dataType === 0) {
                //天气
                isWeather = true;
                widgetType = 'weather';
              } else {
                //dataItem 0、2、4、7依次对应类型steps、calorie、distance、heartrate
                widgetType = dataItem;
                if (dataItem === 'step') {
                  dataItemTarget = 1;
                }
                if (dataItem === 'calorie') {
                  dataItemTarget = 2;
                }
                if (dataItem === 'distance') {
                  dataItemTarget = 4;
                }
                if (dataItem === 'heartrate') {
                  dataItemTarget = 7;
                }
              }
              if (widgetType !== null) {
                let widget = this.processBase(dialConfig, prop, {
                  widget: 'custom',
                  type: widgetType,
                  isShowAddwh: true,
                  attr
                });
                if (widget) {
                  this.processBaseProps(prop, widget);

                  if (widgetType === 'weather') {
                    widget.style = 2;//style=1为图标，style=2为数据加单位；
                  }

                  //2022.5.30，修改需求，协议文件未说明，根据颜工微信说明（以前确实没有这个字段，后续才开始加的），距离需要加上 metricinch=1，以解决手表转换公英制数据能变化
                  if (widgetType === 'distance') {
                    widget.metricinch = 1;
                  }

                  dataTypeWidget = widget;
                  if (prop.imgs && prop.imgs.length > 0) {
                    numwidth = prop.imgs[0].width;
                    if (prop.imgGroup) {
                      widget.font = this.processImagesAndZip(
                        dialConfig,
                        prop.imgGroup,
                        prop.imgs,
                        zip,
                        imageMap,
                        true,
                        false
                      );
                      widget.fontnum = prop.imgs.length;
                    }
                  } else {
                    // 如果没有上传图片，需要自己生成
                    // 距离是10张图片加一个小数点
                    // 心率是10张图片加一个空数据
                    // 其他都是10张图片
                    let base64Arr = [];
                    let forEachLength = 10;
                    if (['distance', 'heartrate'].includes(widgetType)) {
                      forEachLength = 11;
                    };
                    for (let i = 0; i < forEachLength; i++) {
                      let text = '';
                      if (widgetType == 'distance') {
                        text = i < 10 ? i : '.';
                      } else if (widgetType == 'heartrate') {
                        text = i < 10 ? i : '-';
                      } else {
                        text = i;
                      };
                      let drawObj = {
                        text,
                        h: prop.h,
                        fontsize: Number(prop.fontSize),
                        fontFamily: prop.fontFamily,
                        fontWeight: prop.fontWeight,
                        leftRightPadding: prop.letterSpacing,
                        color: prop.fgcolor,
                        name: i
                      };
                      let obj = ImageUtil.drawTextImageReturnBase64(drawObj);
                      if (obj.width) {
                        base64Arr.push(obj);
                        widthArry.push(obj.width)
                      };
                    }
                    if (widgetType == 'distance') {//距离的宽等于数字图片+小数点图片
                      widget.w = widthArry[3] * (String(prop.yl).length - 1) + Number(widthArry[widthArry.length - 1]);
                    } else if (widgetType == 'heartrate') {
                      widget.w = widthArry[3] * String(prop.yl).length
                    } else {
                      widget.w = widthArry[3] * String(prop.yl).length
                    };

                    widget.font = this.processTextToImagesAndZip(
                      dialConfig,
                      base64Arr,
                      zip,
                      false
                    );
                    widget.fontnum = base64Arr.length;
                  }
                } else {
                  if (widget.h < 32) {
                    //文字模式预留160,10个字符
                    widget.h = 32;
                  }
                }
              }
              break;
            case 'units': //单位
              if (prop.follow !== undefined || prop.follow !== null) {
                prop.follow = parseInt(prop.follow)
              }
              if (!isWeather && prop.follow !== -1 && dataItemTarget !== null) {
                let widget = this.processBase(dialConfig, prop, {
                  widget: 'custom',
                  type: 'units',
                  isShowAddwh: true,
                  attr
                });
                if (widget) {
                  this.processBaseProps(prop, widget);
                  //hard code
                  widget.align = 'left';
                  widget.follow = parseInt(prop.follow);
                  //如果跟随，需要等于数字控件的 x
                  if (widget.follow === 1 && dataTypeWidget) {
                    widget.x = dataTypeWidget.x;
                    widget.y = dataTypeWidget.y;
                    widget.interval = prop.interval;
                  }

                  widget.style = prop.style ? prop.style : 2;
                  widget.target = dataItemTarget;
                  if (prop.imgs && prop.imgs.length > 0) {
                    if (prop.imgGroup) {
                      widget.font = this.processImagesAndZip(
                        dialConfig,
                        prop.imgGroup,
                        prop.imgs,
                        zip,
                        imageMap,
                        false,
                        true
                      );
                      widget.fontnum = prop.imgs.length;
                      widget.numwidth = numwidth;
                    }
                    if (widget.follow === 1 && dataTypeWidget) {
                      widget.w = prop.imgs[0].width + dataTypeWidget.w || 10000
                      widget.h = prop.imgs[0].height
                    }
                  } else {
                    // 如果没有上传图片，需要自己生成
                    // let unitArr = ["steps", "steps", "kcal", "kcal", "km", "mi", "mi", "bpm", "bpm" ]
                    let base64Arr = [];
                    let drawObj = {
                      text: prop.unit, // 文字内容要根据单位的值来
                      h: prop.h,
                      fontsize: Number(prop.fontSize),
                      fontFamily: prop.fontFamily,
                      fontWeight: prop.fontWeight,
                      leftRightPadding: prop.letterSpacing,
                      color: prop.fgcolor,
                      innerText: prop.unit,
                      name: 'unit_' + prop.unit,
                      name: ['steps', 'kcal', 'cal', 'mi', 'km', 'bmp'].includes(prop.unit) ? 'unit_' + prop.unit : prop.unit,
                    };
                    let obj = ImageUtil.drawTextImageReturnBase64(drawObj);
                    base64Arr.push(obj);
                    if (obj.width) {
                      widget.w = obj.width;
                    };

                    widget.font = this.processTextToImagesAndZip(
                      dialConfig,
                      base64Arr,
                      zip,
                      true,
                      'units'
                    );
                    widget.fontnum = base64Arr.length;

                    if (prop.dataItem === "distance" && vm.$store.state.isLvgl) {
                      widget.data_width = widthArry[2];
                      widget.icon_width = widthArry[widthArry.length - 1];
                    }
                    if (widget.w < 96) {
                      //文字模式预留160,10个字符
                      widget.w = 96;
                    }
                    if (widget.h < 32) {
                      //文字模式预留160,10个字符
                      widget.h = 32;
                    }
                  }
                }
              }
              break;
            default:
              break;
          }
        });
      }
    }
  },

  /**
   * 表盘组合数字控件处理
   * */
  processDialCombineWidget(dialConfig, it, zip, imageMap, attr) {
    const widget = this.processBase(dialConfig, it, {
      widget: 'custom',
      type: 'combine_widget',
      isShowAddwh: true,
      attr
    });
    if (widget) {
      const props = this.getActiveProps(it);
      //numwidth 是单个字符的宽度或单个图片的宽度,协议默认字符是16
      let numwidth = 16;
      let widthArry = [];
      props.forEach(prop => {
        switch (prop.type) {
          case 'number':
            widget.align = prop.align;
            widget.style = prop.style;
            widget.fgcolor = prop.fgcolor;
            widget.bgcolor = prop.bgcolor;
            widget.num_y = it.y + prop.y;
            widget.icon_num_internal1 = Number(prop.icon_num_internal1);

            // 颜色值转化
            this.processBaseProps(prop, widget);

            if (prop.imgs && prop.imgs.length > 0) {
              numwidth = prop.imgs[0].width;
              if (prop.imgGroup) {
                widget.font = this.processImagesAndZip(
                  dialConfig,
                  prop.imgGroup,
                  prop.imgs,
                  zip,
                  imageMap,
                  true,
                  false
                );
                widget.fontnum = prop.imgs.length;
              }
            } else {
              // 如果没有上传图片，需要自己生成
              // 距离是10张图片加一个小数点
              // 心率是10张图片加一个杠
              // 其他都是10张图片
              let base64Arr = [];
              let forEachLength = 10;
              if (widget.style == 2 || widget.style == 4) {
                forEachLength = 11;
              };
              for (let i = 0; i < forEachLength; i++) {
                let text = '';
                if (widget.style == 2) {
                  text = i < 10 ? i : '.';
                } else {
                  text = i;
                };
                let drawObj = {
                  text,
                  h: prop.h,
                  fontsize: Number(prop.fontSize),
                  fontFamily: prop.fontFamily,
                  fontWeight: prop.fontWeight,
                  leftRightPadding: prop.letterSpacing,
                  color: prop.fgcolor,
                  name: i
                };
                let obj = ImageUtil.drawTextImageReturnBase64(drawObj);
                if (obj.width) {
                  base64Arr.push(obj);
                  widthArry.push(obj.width)
                };
              }
              if (widget.style == 2 || widget.style == 4) {//距离的宽等于数字图片+小数点图片
                widget.w = widthArry[3] * (String(prop.yl).length - 1) + widthArry[widthArry.length - 1];
              } else {
                widget.w = widthArry[3] * (String(prop.yl).length - 1)
              };

              widget.font = this.processTextToImagesAndZip(
                dialConfig,
                base64Arr,
                zip,
                false
              );
              widget.fontnum = base64Arr.length;
            }
            break;
          case 'icon':
            if (prop.imgs && prop.imgs.length > 0) {
              const fileName = this.processImagesAndZip(
                dialConfig,
                prop.imgGroup,
                prop.imgs,
                zip,
                imageMap,
                false
              );
              if (fileName) {
                widget.icon_bg = fileName;
              }
            }
          default:
            break;
        }
      });
    } else {
      if (widget.h < 32) {
        //文字模式预留160,10个字符
        widget.h = 32;
      }
    }
  },

  /**
     * 图形处理
     * */
  processDialDataPointer(dialConfig, it, zip, imageMap, attr) {
    if (this.processBase(dialConfig, it, { attr })) {
      const props = this.getActiveProps(it);
      props.forEach(prop => {
        switch (prop.type) {
          case 'image'://底图必须单独用一个icon来做，multimeter没有背景图字段
            this.processDialIcon(dialConfig, it, zip, imageMap, attr, false);
            break;
          case 'multimeter': //图形
            let widget = this.processBase(dialConfig, it, {
              widget: 'custom',
              type: 'multimeter',
              attr
            });
            widget.panchorx = Math.round(widget.w / 2);
            widget.panchory = Math.round(widget.h / 2);
            widget.pcenterx = prop.config.pcenterx;
            widget.pcentery = prop.config.pcentery;
            widget.startangle = prop.startangle;
            widget.endangle = prop.endangle;
            widget.content = prop.content;
            widget.direction = prop.direction;
            widget.pointer = this.processImagesAndZip(
              dialConfig,
              null,
              prop.imgs,
              zip,
              imageMap,
              false,
              false,
              false
            );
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
  processDialRing(dialConfig, it, zip, imageMap, attr) {
    if (this.processBase(dialConfig, it, { attr })) {
      if (vm.$store.state.isLvgl) {
        const prop = this.getActiveProps(it)[0]
        const round = prop.round;
        let iconBgWidget = null;
        // 组件共同属性预处理fgcolor、fgrender、align、bgcolor、bgrender   //ring还要生成一个圆环轨道custom类型
        let widget = this.processBase(dialConfig, it, { widget: 'ring', attr });
        widget.h = widget.w;
        // ring_round：是否圆角。取值「端点」，0表示圆角，1表示直角
        widget.ring_width = prop.barWidth;
        widget.ring_round = prop.round ? 1 : 0;
        // LVGL项目环形进度控件，iwf.json在原基础上新增 
        // fgcolor：前景色，bgcolor：背景色，ring_width：取值宽度，用于圆弧宽度显示，ring_round：是否圆角。取值「端点」，1表示圆角，0表示直角
        //LVGL项目 fgcolor：前景色，bgcolor：背景色，
        widget.fgcolor = prop.barValueColor; // 圆环亮色
        widget.bgcolor = prop.barColor;      //背景色
        // 圆环起始角度
        if (prop.startangle < prop.endangle) {
          widget.startangle = prop.startangle; // 圆环起始角度
          widget.endangle = prop.endangle; // 圆环终点角度
        } else {
          widget.startangle = prop.endangle;
          widget.endangle = prop.startangle;
        }
        // 绘制方向，1 代表逆时针
        widget.direction = prop.direction
        // 渐变色
        widget.change_color0 = prop.change_color0 // 起始颜色
        widget.change_color1 = prop.change_color1 // 终止颜色
        // 协议去除背景色bgrender
        // delete widget.bgrender
        this.processBaseProps(widget, widget);
        // 处理类型
        widget.type = prop.dataType;
      } else {
        const prop = this.getActiveProps(it)[0]
        const round = prop.round;
        let iconBgWidget = null;
        let widgetIcon = null;
        // 组件共同属性预处理fgcolor、fgrender、align、bgcolor、bgrender   //ring还要生成一个圆环轨道custom类型
        let widget = this.processBase(dialConfig, it, { widget: 'ring', attr });
        widget.h = widget.w;
        // ring_round：是否圆角。取值「端点」，0表示圆角，1表示直角
        widget.ring_width = prop.barWidth;
        widget.ring_round = prop.round ? 1 : 0;
        // bgcolor：前景色，bgrender：背景色  (widgetIcon bgrender 背景色)
        widget.bgcolor = prop.barValueColor;
        widget.bgrender = prop.bgrender;
        if (prop.barColor) {
          // 不选背景色就不用生成以圆环的图作为背景进行上色的代码
          widgetIcon = this.processBase(dialConfig, it, {
            widget: 'custom',
            type: 'icon',
            attr
          });

          widgetIcon.h = widgetIcon.w;
          widgetIcon.bgcolor = prop.barColor;
          widgetIcon.bgrender = prop.bgrender;
        }
        if (prop.startangle < prop.endangle) {
          widget.startangle = prop.startangle;
          widget.endangle = prop.endangle;
        } else {
          widget.startangle = prop.endangle;
          widget.endangle = prop.startangle;
        }
        // 背景图处理
        if (prop.imgs && prop.imgs.length > 0) {
          const wbg = this.processImagesAndZip(
            dialConfig,
            prop.imgGroup,
            [prop.imgs[0]],
            zip,
            imageMap,
            false,
            false
          );
          widget.bg = wbg;
          if (prop.barColor) {
            widgetIcon.bg = wbg;
          }
          if (round && prop.imgs.length > 1) {
            //带圆角图
            widget.ringedge = this.processImagesAndZip(
              dialConfig,
              prop.imgGroup,
              [prop.imgs[1]],
              zip,
              imageMap,
              false,
              false
            );
          }
          if (iconBgWidget) {
            // 如果圆环大于等于360度直接复用前景图
            if (prop.barValueColor && prop.endangle - prop.startangle >= 360) {
              const ibg = this.processImagesAndZip(
                dialConfig,
                prop.imgGroup,
                [prop.imgs[0]],
                zip,
                imageMap,
                false,
                false
              );
              iconBgWidget.bg = ibg;
            } else {
              let ibgIndex = 1;
              if (round) {
                ibgIndex = 2
              }
              if (prop.imgs.length > ibgIndex) {
                const ibg = this.processImagesAndZip(
                  dialConfig,
                  prop.imgGroup,
                  [prop.imgs[ibgIndex]],
                  zip,
                  imageMap,
                  false,
                  false
                );
                iconBgWidget.bg = ibg;
              }
            }
          }
        }
        this.processBaseProps(widget, widget);
        // 处理类型
        widget.type = prop.dataType;
      }
    }
  },


  /**
 * 表盘刻度进度处理
 * */
  processDialMeter(dialConfig, it, zip, imageMap, attr) {
    if (this.processBase(dialConfig, it, { attr })) {
      let widget = this.processBase(dialConfig, it, { widget: 'meter', attr });// 组件共同属性预处理fgcolor、fgrender、align、bgcolor、bgrender
      const prop = this.getActiveProps(it)[0]
      widget.arc_width = prop.arc_width;
      widget.arc_length = prop.arc_length;
      widget.cnt = prop.cnt;
      widget.arc_round = prop.round
      // fgcolor：前景色，bgcolor：背景色，
      widget.fgcolor = prop.barValueColor; // 圆弧的前景色
      widget.bgcolor = prop.barColor; // 圆弧的背景色
      // 圆环起始角度
      if (prop.startangle < prop.endangle) {
        widget.startangle = prop.startangle; // 圆环起始角度
        widget.endangle = prop.endangle; // 圆环终点角度
      } else {
        widget.startangle = prop.endangle;
        widget.endangle = prop.startangle;
      }
      // 处理类型
      widget.type = prop.dataType;
    }
  },

  /**
   * 表盘条形进度处理
   * */
  processDialProgressbar(dialConfig, it, zip, imageMap, attr) {
    const widget = this.processBase(dialConfig, it, { widget: 'progressbar', attr });
    //向右延伸为0，向左为1，向上为2，向下为3
    let rotateObj = {
      "0": 0,
      "90": 2,
      "180": 1,
      "270": 3,
      "360": 0,
      "undefind": 0,
      "null": 0,
    };
    if (widget) {
      const prop = this.getActiveProps(it)[0];
      this.processBaseProps(prop, widget);
      widget.type = prop.dataType;
      widget.bgcolor = prop.barColor;
      widget.fgcolor = prop.barValueColor;
      // ring_round：是否圆角。取值「端点」，1表示圆角，0表示直角
      widget.ring_width = prop.barWidth;
      widget.ring_round = prop.round ? 1 : 0;
      if (vm.$store.state.isLvgl) {
        widget.radius = prop.round ? 1 : 0;
      };
      // 非LVGL项目
      if (!vm.$store.state.isLvgl) {
        widget.style = rotateObj["" + it.r]
        if (prop.imgs && prop.imgs.length > 0) {
          if (!prop.round) {
            const wbg = this.processImagesAndZip(
              dialConfig,
              prop.imgGroup,
              [prop.imgs[0]],
              zip,
              imageMap,
              false,
              false
            );
            widget.bg = wbg;
            widget.progress = wbg;
          } else {
            const wbg = this.processImagesAndZip(
              dialConfig,
              prop.imgGroup,
              [prop.imgs[0]],
              zip,
              imageMap,
              false,
              false
            );
            widget.bg = wbg;
            if (prop.imgs.length > 2) {
              //半圆one
              widget.start_edge = this.processImagesAndZip(
                dialConfig,
                prop.imgGroup,
                [prop.imgs[1]],
                zip,
                imageMap,
                false,
                false
              );

              //半圆two
              widget.end_edge = this.processImagesAndZip(
                dialConfig,
                prop.imgGroup,
                [prop.imgs[2]],
                zip,
                imageMap,
                false,
                false
              );
            }
          }
        }
      } else {
        widget.direction = prop.style;
      }
    }
  },

  /**
   * 表盘自定义进度处理
   * */
  processDialCustomProgress(dialConfig, it, zip, imageMap, attr) {
    const widget = this.processBase(dialConfig, it, { widget: 'custom', attr });
    if (widget) {
      const prop = this.getActiveProps(it)[0];
      widget.type = prop.dataType;
      // 如果是idw系列，type固定gradient，content跟随dataType变
      if (this.IDWValid()) {
        widget.type = "gradient";
        widget.content = prop.dataType;
      }
      this.processBaseProps(prop, widget);
      //LVGL项目
      if (vm.$store.state.isLvgl && (widget.type == 'battery' || !!prop.limit)) {
        // 自定义进度当数据类型选择“电量”时，iwf.json数据节点"type":"battery"文件输出：   style：取值1，当使用自定义图片时取值1
        widget.style = 1;
      }
      if (prop.imgGroup) {
        widget.font = this.processImagesAndZip(
          dialConfig,
          prop.imgGroup,
          prop.imgs,
          zip,
          imageMap,
          true,
          false
        );
        widget.fontnum = prop.imgs.length;
      }
    }
  },

  /**
   * 表盘动画处理
   * */
  processDialAnima(dialConfig, it, zip, imageMap, attr) {
    const widget = this.processBase(dialConfig, it, {
      widget: 'custom',
      type: 'anima',
      attr
    });
    if (widget) {
      const prop = this.getActiveProps(it)[0];
      widget.time = prop.time;
      widget.turn = prop.turn;
      widget.animatype = prop.animatype;
      if (vm.$store.state.isLvgl && prop.animatype == 'animaclickpic' && prop.animaClickColor.length > 0) {
        // widget.animatype = 'animaclickpic';
        prop.animaClickColor.forEach((item, index) => {
          if (item.includes("#")) {
            widget['clickcolor' + (index + 1)] = item ? item.replace('#', '0xFF') : '0xFFFFFFFF';
          }
        });
        widget.btnx = it.x;
        widget.btny = it.y;
        widget.btnw = it.w;
        widget.btnh = it.h;
      };
      this.processBaseProps(prop, widget);
      if (prop.imgGroup) {
        widget.animaicon = this.processImagesAndZip(
          dialConfig,
          prop.imgGroup,
          prop.imgs,
          zip,
          imageMap,
          true,
          false
        );
        widget.frame = prop.imgs.length;
        widget.animabpp = prop.imgGroup.bpp;
        widget.animaformat = prop.imgGroup.format;
      }
    }
  },

  /**
   * 表盘健康三环处理
   * */
  processDialRing3(dialConfig, it, zip, imageMap, attr) {
    if (this.processBase(dialConfig, it, { attr })) {
      const props = this.getActiveProps(it);
      props.reverse().forEach(prop => {
        this.processDialRing(dialConfig, prop, zip, imageMap, true);
      });
    }
  },

  /**
   * 表盘状态处理
   * */
  processDialStatus(dialConfig, it, zip, imageMap, attr) {
    let widget = this.processBase(dialConfig, it, {
      widget: 'custom',
      type: it.funcCode != 'sleep' ? it.funcCode : vm.$store.state.isLvgl ? 'disturb' : 'sleep', //特殊处理，LVGL项目下，勿扰状态属性名为disturb，常规项目为sleep
      attr
    });

    if (widget) {
      const propItems = this.getActiveProps(it);
      const funcCode = it.funcCode;
      const activeItems = [];
      const images = [];
      propItems.forEach(item => {
        if (item.type === funcCode && item.imgs[0]) {
          activeItems.push(item);
          images.push(item.imgs[0]);
          widget.bgcolor = item.bgcolor;
          widget.bgrender = item.bgrender;
        }
      });
      if (images.length > 0) {
        const imgGroup = {};
        imgGroup.bpp = images[0].bpp;
        imgGroup.format = images[0].format;
        if (funcCode == "bluetooth") {
          imgGroup.name = "ble";
          // 固定2张：索引0=已连接，索引1=断开；IDW系列导出文件名 0/1 与常规相反
          const getBleFileNameIndex = (index) => {
            if (this.IDWValid()) {
              return index === 0 ? '1' : '0';
            }
            return index + '';
          };
          widget.animaicon = this.processImagesAndZip(
            dialConfig,
            imgGroup,
            images,
            zip,
            imageMap,
            true,
            false,
            undefined,
            getBleFileNameIndex
          );
          widget.turn = 0;
          widget.frame = images.length;
          // widget.animaicon = "anima";
          // widget.fontnum = images.length;
        };
        if (funcCode == "redpoint") {
          imgGroup.name = "red_point";
          widget.font = this.processImagesAndZip(
            dialConfig,
            imgGroup,
            images,
            zip,
            imageMap,
            true,
            false
          );
          widget.fontnum = images.length;
        };
        if (funcCode == "sleep") {
          const fileName = this.processImagesAndZip(
            dialConfig,
            null,
            images,
            zip,
            imageMap,
            false,
            false,
            'bgimage'
          );
          if (fileName) {
            widget.bg = fileName;
          }
        }
      }
    }
  },

  /**
    * 天气处理
    * */
  processDialWeather(dialConfig, it, zip, imageMap, attr) {
    if (this.processBase(dialConfig, it, { attr })) {
      const props = this.getActiveProps(it);
      props.forEach(prop => {
        let widget = this.processBase(dialConfig, it, {
          widget: 'custom',
          type: 'weather',
          attr
        });
        widget.style = prop.style;
        widget.fgcolor = prop.fgcolor;
        if (prop.imgGroup) {
          widget.font = this.processImagesAndZip(
            dialConfig,
            prop.imgGroup,
            prop.imgs,
            zip,
            imageMap,
            false,
            true,
            false,
          );
          widget.fontnum = prop.imgs.length;
        }
      });
    }
  },

};

export default ProtocolUtil;



// WEBPACK FOOTER //
// ./src/utils/ProtocolUtil.js