import ImageUtil from '../utils/ImageUtil';
import ApiService from './ApiService';
import Konva from 'konva';
import vm from '@/main.js';
// import { decode, encode } from 'jpeg-js';

/*
* 图片及文件资源服务
* Author：LK
* */
const ResourceService = {

  /*
* 获取上传的jpg Image转成jpg(yuv420格式)并return jpgImageResult json
* */
  imageFileToYuv420JpgImageResult (file, fileType) {
    return new Promise((resolve) => {
      if (['JPG', 'jpg', 'jpeg', 'JPEG'].includes(fileType)) {
        let form = new FormData();
        form.append("file", file);
        ApiService.uploadImageConvertYuv420Jpg(form)
          .then((res) => {
            let blob = new Blob([res._bodyBlob], { type: "image/" + fileType });
            ImageUtil.imageFileToImageResult(file, blob, res._bodyBlob.size).then(imgRes => {
              // imgRes.bpp = 16
              resolve(imgRes)
            })
          })
          .catch((err) => {

          });
      } else {
        vm.$message(vm.$t("settingPanel.znscyzggdtp"));
      }
    })
  },



  /*
  * 获取上传的Image转成bmp并return bmpImageResult json
  * */
  imageFileToBmpImageResult (file, fileType, toBmp) {
    if (toBmp && !['bmp', 'BMP'].includes(fileType)) {
      return new Promise((resolve) => {
        // 如果上传的图片是png，需要转成bmp
        if (['png', 'PNG', 'JPG', 'jpg', 'jpeg', 'JPEG'].includes(fileType)) {
          let form = new FormData();
          form.append("file", file);
          ApiService.uploadImageConvertBmp(form)
            .then((res) => {
              let blob = new Blob([res._bodyBlob], { type: "image/bmp" });
              ImageUtil.imageFileToBmpImageResult(file, blob).then(imgRes => {
                if (imgRes.format === 'png' || imgRes.format === 'PNG') {
                  //png都当做 16
                  imgRes.bpp = 16
                }
                resolve(imgRes)
              })
            })
            .catch((err) => {

            });
        } else {
          vm.$message(vm.$t("settingPanel.znscyzggdtp"));
        }
      })
    } else {
      return new Promise((resolve) => {
        ImageUtil.imageFileToImageResult(file).then(imgRes => {
          if (imgRes.format === 'png' || imgRes.format === 'PNG') {
            //png都当做 16
            imgRes.bpp = 16
          }
          resolve(imgRes)
        })
      })
    }
  },

  /*
  * 获取上传的Image并return ImageResult json
  * */
  imageFileToImageResult (file) {
    return new Promise((resolve) => {
      ImageUtil.imageFileToImageResult(file).then(imgRes => {
        if (imgRes.format === 'png' || imgRes.format === 'PNG') {
          //png都当做 16
          imgRes.bpp = 16
        }
        resolve(imgRes)
      })
    })
  },

  /*
  * 获取url的Image并return ImageResult json
  * */
  imageUrlToImageResult (url, fileName) {
    return new Promise((resolve) => {
      ImageUtil.imageUrlToImageResult(url, fileName).then(imgRes => {
        if (imgRes.format === 'png' || imgRes.format === 'PNG') {
          imgRes.bpp = 16
        }
        resolve(imgRes)
      })
    })
  },

  /*
  * 获取上传的gif打散成多个imageResult,执行时间较长，建议添加onStart,onFinish
  * */
  gifImageFileToImageResults (file, onStart, onFinish) {
    return ImageUtil.gifImageFileToImageResults(file, onStart, onFinish)
  },


  /*
  * 画出背景图的白图
  * */
  drawBkgImageToImageResult (width, height, filePrefix) {
    return this._drawBkg8BitBmpToImageResult(width, height, filePrefix)
  },

  /*
  * 画出背景8Bit Bmp
  * */
  _drawBkg8BitBmpToImageResult (width, height, filePrefix) {
    return ImageUtil.drawBmpToImageResult(width, height, 8, stage => {
      this.drawBkg8BitBmpFnc(stage, width, height)
    }, filePrefix)
  },

  /*
  * 画出背景8Bit Bmp deaw Fnc
  * */
  drawBkg8BitBmpFnc (stage, width, height) {
    // add canvas element
    const layer = new Konva.Layer();
    stage.add(layer);
    // create bg
    const bgbox = new Konva.Rect({
      x: 0,
      y: 0,
      width: width,
      height: height,
      fill: '#ffffff'
    });
    layer.add(bgbox);
  },

  /*
  * 画出环形进度的协议文件
  * */
  drawRingWidgetImageToImageResult (widgetWidth, progressWidth, filePrefix) {
    return this._drawRing8BitBmpToImageResult(widgetWidth, progressWidth, '#000000', '#000000', '#ffffff', filePrefix)
  },

  /*
  * 画出环形进度背景的协议文件
  * */
  drawRingWidgetBGImageToImageResult (widgetWidth, progressWidth, withRoundCorners, start, end, filePrefix) {
    return this._drawRingBG8BitBmpToImageResult(widgetWidth, progressWidth, withRoundCorners, start, end, '#000000', '#ffffff', filePrefix)
  },

  /*
  * 画出环形进度的圆点协议文件
  * */
  drawRingWidgetDotImageToImageResult (dotWidth, filePrefix) {
    return this._drawRing8BitBmpToImageResult(dotWidth, 0, '#000000', '#ffffff', '#000000', filePrefix)
  },


  /*
  * 画出环形进度8Bit Bmp
  * */
  _drawRing8BitBmpToImageResult (diameter, borderSize, bg, cbg, cbc, filePrefix) {
    return ImageUtil.drawBmpToImageResult(diameter, diameter, 8, stage => {
      this._drawRing8BitBmpFnc(stage, diameter, borderSize, bg, cbg, cbc)
    }, filePrefix)
  },

  /*
  * 画出环形进度背景8Bit Bmp
  * */
  _drawRingBG8BitBmpToImageResult (diameter, borderSize, withRoundCorners, start, end, bg, cbc, filePrefix) {
    return ImageUtil.drawBmpToImageResult(diameter, diameter, 8, stage => {
      this._drawRingBG8BitBmpFnc(stage, diameter, borderSize, withRoundCorners, start, end, bg, cbc)
    }, filePrefix)
  },


  /*
  * 画出环形进度背景8Bit Bmp deaw Fnc
  * */
  _drawRingBG8BitBmpFnc (stage, diameter, borderSize, withRoundCorners, start, end, bg, cbc) {
    //如果圆环大于等于360度直接画整圆
    if ((end - start) >= 360) {
      this._drawRing8BitBmpFnc(stage, diameter, borderSize, bg, '#000000', cbc)
    } else {
      // add canvas element
      const layer = new Konva.Layer();
      stage.add(layer);
      // create bg
      const bgbox = new Konva.Rect({
        x: 0,
        y: 0,
        width: diameter,
        height: diameter,
        fill: bg
      });
      layer.add(bgbox);

      const rx = diameter / 2 //外环圆心x坐标
      const ry = diameter / 2 //外环圆心y坐标
      const or = diameter / 2 //外环半径
      const nr = diameter / 2 - borderSize //内环半径
      const rr = or - (borderSize / 2) //圆环环心半径 ，RoundCorners需要使用

      if (withRoundCorners) {
        //利用直角三角形函数计算出带圆顶端需要减少和增加的角度
        //角度偏移量，如果没有 RoundCorners 则不需要计算偏移量
        const pangle = Math.round(Math.asin((borderSize / 2) / rr) / (Math.PI / 180))
        start = start + pangle //由于Konva 是逆时针，并且从左边180度开始画圆弧，所以开始角度是加偏移量
        end = end - pangle //由于Konva 是逆时针，并且从左边180度开始画圆弧，所以结束角度是减偏移量
        //起始点圆
        const c1Config = {
          //根据半价和角度计算坐标，-90是因为Konva 起始角度不同 rx ry圆心坐标 rr 半径
          x: rx + rr * Math.cos((start - 90) * Math.PI / 180),
          y: rx + rr * Math.sin((start - 90) * Math.PI / 180),
          radius: borderSize / 2,
          fill: cbc
        }
        //结束点圆
        const c2Config = {
          x: rx + rr * Math.cos((end - 90) * Math.PI / 180),
          y: rx + rr * Math.sin((end - 90) * Math.PI / 180),
          radius: borderSize / 2,
          fill: cbc
        }
        const circle1 = new Konva.Circle(c1Config);
        const circle2 = new Konva.Circle(c2Config);
        // add the shape to the layer
        layer.add(circle1);
        layer.add(circle2);
      }
      const cconfig = {
        x: rx,
        y: ry,
        //clockwise: true,
        innerRadius: nr,
        outerRadius: or,
        angle: end - start,
        rotation: start - 90, //由于Konva 是逆时针，并且从左边180度开始画圆弧，所以需要旋转
        fill: cbc
      }
      const arc = new Konva.Arc(cconfig);
      // add the shape to the layer
      layer.add(arc);
    }
  },

  /*
  * 画出环形进度8Bit Bmp deaw Fnc
  * */
  _drawRing8BitBmpFnc (stage, diameter, borderSize, bg, cbg, cbc) {
    // add canvas element
    const layer = new Konva.Layer();
    stage.add(layer);
    // create bg
    const bgbox = new Konva.Rect({
      x: 0,
      y: 0,
      width: diameter,
      height: diameter,
      fill: bg
    });
    layer.add(bgbox);
    const cconfig = {
      x: diameter / 2,
      y: diameter / 2,
      radius: diameter / 2 - borderSize / 2,
      fill: cbg
    }
    if (borderSize) {
      //cconfig.strokeWidth = borderSize/2
      cconfig.strokeWidth = borderSize
      if (cbc) {
        cconfig.stroke = cbc
      }
    }

    const circle = new Konva.Circle(cconfig);
    // add the shape to the layer
    layer.add(circle);
  },
  /*
  * 画出透明icon的协议文件
  * */
  drawIconOpacityToImageResult (width, height, filePrefix) {
    return ImageUtil.drawPngToImageResult(width, height, stage => {
      const layer = new Konva.Layer();
      stage.add(layer);
      const bgbox = new Konva.Rect({
        x: 0,
        y: 0,
        width: width,
        height: height,
        fill: "#ffffff",
        opacity: 0,
        cornerRadius: [],
      });
      layer.add(bgbox);
    }, filePrefix)
  },

  /*
  * 画出条形进度的协议文件
  * */
  drawBarWidgetImageToImageResult (widgetWidth, widgetHeight, filePrefix, type) {
    return this._drawBar8BitBmpToImageResult(widgetWidth, widgetHeight, '#ffffff', false, filePrefix, type)
  },

  /*
  * 画出条形进度带两边圆头的协议文件
  * */
  drawBarWidgetWithDotImageToImageResult (widgetWidth, widgetHeight, filePrefix, type) {
    return this._drawBar8BitBmpToImageResult(widgetWidth, widgetHeight, '#ffffff', true, filePrefix, type)
  },

  /*
  * 画出条形半个圆头的协议文件
  * */
  drawBarWidgetSemicircleDotImageToImageResult (diameter, orientation, oneOrTwo, filePrefix) {
    return this._drawBar8BitDotBmpToImageResult(diameter, '#000000', '#ffffff', orientation, oneOrTwo, filePrefix)
  },

  /*
  * 画出长方形8Bit Bmp
  * */
  _drawBar8BitBmpToImageResult (width, height, bg, isWithDot, filePrefix, type) {
    return ImageUtil.drawBmpToImageResult(width, height, 8, stage => {
      this._drawBar8BitBmpFnc(stage, width, height, bg, isWithDot, type)
    }, filePrefix, type)
  },

  /*
  * 画出长方形的半圆 8Bit Bmp
  * */
  _drawBar8BitDotBmpToImageResult (diameter, bg, cbg, orientation, oneOrTwo, filePrefix) {
    if (orientation == 'horizontal') {
      return ImageUtil.drawBmpToImageResult(diameter / 2, diameter, 8, stage => {
        this._drawBar8BitDotBmpFnc(stage, diameter, bg, cbg, orientation, oneOrTwo)
      }, filePrefix)
    };
    if (orientation == 'vertical') {
      return ImageUtil.drawBmpToImageResult(diameter, diameter / 2, 8, stage => {
        this._drawBar8BitDotBmpFnc(stage, diameter, bg, cbg, orientation, oneOrTwo)
      }, filePrefix)
    };
  },

  /*
  * 画出Bar进度8Bit Bmp deaw Fnc
  * */
  _drawBar8BitBmpFnc (stage, width, height, bg, isWithDot, type) {
    // add canvas element
    const layer = new Konva.Layer();
    stage.add(layer);
    if (type === "ver") {
      if (isWithDot) {
        this._drawBarDot(layer, width, 0, 0, '#000000', bg)
        this._drawBarDot(layer, width, 0, height - width, '#000000', bg)
      }
      // create bg
      const bgbox = new Konva.Rect({
        x: 0,
        y: isWithDot ? width / 2 : 0,
        width: width,
        height: isWithDot ? (height - width) : height,
        fill: bg,
        cornerRadius: [],
      });
      layer.add(bgbox);
    } else {
      // 没传或者传了hor都按水平方向绘制
      if (isWithDot) {
        this._drawBarDot(layer, height, 0, 0, '#000000', bg)
        this._drawBarDot(layer, height, width - height, 0, '#000000', bg)
      }
      // create bg
      const bgbox = new Konva.Rect({
        x: isWithDot ? height / 2 : 0,
        y: 0,
        width: isWithDot ? (width - height) : width,
        height: height,
        fill: bg,
        cornerRadius: [],
      });
      layer.add(bgbox);
    }
  },

  /*
  * 画出Bar Dot进度8Bit Bmp deaw Fnc
  * */
  _drawBar8BitDotBmpFnc (stage, diameter, bg, cbg, orientation, oneOrTwo) {
    const layer = new Konva.Layer();
    stage.add(layer);
    this._drawBarSemicircleDot(layer, diameter, 0, 0, bg, cbg, orientation, oneOrTwo)
  },

  /*
  * bar公共画半圆点
  * */
  _drawBarSemicircleDot (layer, diameter, x, y, bg, cbg, orientation, oneOrTwo) {
    // const bgbox = new Konva.Rect({
    //     x: x,
    //     y: y,
    //     width: diameter / 2,
    //     height: diameter,
    //     fill: bg,
    // });
    // layer.add(bgbox);
    if (orientation == 'horizontal') {
      const Wedge = new Konva.Wedge({
        x: oneOrTwo == 1 ? diameter / 2 : 0,
        y: diameter / 2,
        radius: diameter / 2,
        fill: cbg,
        angle: 180,
        rotation: oneOrTwo == 1 ? 90 : -90,
      });
      // add the shape to the layer
      layer.add(Wedge);
    };
    if (orientation == 'vertical') {
      const Wedge = new Konva.Wedge({
        x: diameter / 2,
        y: oneOrTwo == 1 ? diameter / 2 : 0,
        radius: diameter / 2,
        fill: cbg,
        angle: 180,
        rotation: oneOrTwo == 1 ? 180 : 0,
      });
      // add the shape to the layer
      layer.add(Wedge);
    };

  },

  /*
  * bar公共画圆点
  * */
  _drawBarDot (layer, diameter, x, y, bg, cbg) {
    const bgbox = new Konva.Rect({
      x: x,
      y: y,
      width: diameter,
      height: diameter,
      fill: bg,
    });
    layer.add(bgbox);
    const circle = new Konva.Circle({
      x: diameter / 2 + x,
      y: diameter / 2 + y,
      radius: diameter / 2,
      fill: cbg
    });
    // add the shape to the layer
    layer.add(circle);
  },


  /*
  * 画出环形进度的协议文件 下载测试
  * */
  drawRingWidgetImageDownload (widgetWidth, progressWidth, filePrefix) {
    this._drawRing8BitBmpDownload(widgetWidth, progressWidth, '#000000', '#000000', '#ffffff', filePrefix)
  },

  /*
   * 画出环形背景的协议文件 下载测试
   * */
  drawRingWidgetBGImageDownload (widgetWidth, progressWidth, withRoundCorners, start, end, filePrefix) {
    return this._drawRingBG8BitBmpDownload(widgetWidth, progressWidth, withRoundCorners, start, end, '#000000', '#ffffff', filePrefix)
  },

  /*
  * 画出环形进度的圆点协议文件 下载测试
  * */
  drawRingWidgetDotImageDownload (dotWidth, filePrefix) {
    return this._drawRing8BitBmpDownload(dotWidth, 0, '#000000', '#ffffff', '#000000', filePrefix)
  },

  /*
  * 画出环形进度8Bit Bmp 下载测试
  * */
  _drawRing8BitBmpDownload (diameter, borderSize, bg, cbg, cbc, filePrefix) {
    ImageUtil.drawBmpDownload(diameter, diameter, 8, stage => {
      this._drawRing8BitBmpFnc(stage, diameter, borderSize, bg, cbg, cbc)
    }, filePrefix)
  },

  /*
  * 画出环形进度8Bit Bmp 下载测试
  * */
  _drawRingBG8BitBmpDownload (diameter, borderSize, withRoundCorners, start, end, bg, cbc, filePrefix) {
    ImageUtil.drawBmpDownload(diameter, diameter, 8, stage => {
      this._drawRingBG8BitBmpFnc(stage, diameter, borderSize, withRoundCorners, start, end, bg, cbc)
    }, filePrefix)
  },

  /*
  * 画出条形进度的协议文件 下载测试
  * */
  drawBarWidgetImageDownload (widgetWidth, widgetHeight, filePrefix) {
    return this._drawBar8BitBmpDownload(widgetWidth, widgetHeight, '#ffffff', false, filePrefix)
  },

  /*
  * 画出条形进度带两边圆头的协议文件 下载测试
  * */
  drawBarWidgetWithDotImageDownload (widgetWidth, widgetHeight, filePrefix) {
    return this._drawBar8BitBmpDownload(widgetWidth, widgetHeight, '#ffffff', true, filePrefix)
  },

  /*
  * 画出条形单个圆头的协议文件 下载测试
  * */
  drawBarWidgetDotImageDownload (diameter, filePrefix) {
    return this._drawBar8BitDotBmpDownload(diameter, '#000000', '#ffffff', filePrefix)
  },

  /*
  * 画出长方形8Bit Bmp 下载测试
  * */
  _drawBar8BitBmpDownload (width, height, bg, isWithDot, filePrefix) {
    return ImageUtil.drawBmpDownload(width, height, 8, stage => {
      this._drawBar8BitBmpFnc(stage, width, height, bg, isWithDot)
    }, filePrefix)
  },

  /*
  * 画出长方形的圆形 8Bit Bmp 下载测试
  * */
  _drawBar8BitDotBmpDownload (diameter, bg, cbg, filePrefix) {
    return ImageUtil.drawBmpDownload(diameter, diameter, 8, stage => {
      this._drawBar8BitDotBmpFnc(stage, diameter, bg, cbg)
    }, filePrefix)
  },


};

export default ResourceService;



// WEBPACK FOOTER //
// ./src/service/ResourceService.js