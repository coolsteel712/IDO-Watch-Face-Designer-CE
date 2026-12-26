/*
 * 图片处理工具类
 * Author：LK
 * */
import Konva from 'konva';
import saveAs from 'file-saver';
import { fromCanvas, RGBA } from './BinaryBmp';
import DateUtil from './DateUtil';
import SuperGif from 'libgif';
import md5 from 'js-md5';


const ImageUtil = {
  imageFileToBmpBlob (file) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      const objectUrl = URL.createObjectURL(file);
      image.onload = () => {
        URL.revokeObjectURL(objectUrl);
        const canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext('2d');
        if (!context) {
          reject(new Error('Unable to create an image conversion canvas'));
          return;
        }
        context.drawImage(image, 0, 0);
        resolve(new Blob([fromCanvas(RGBA, canvas)], { type: 'image/bmp' }));
      };
      image.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Unable to decode the uploaded image'));
      };
      image.src = objectUrl;
    });
  },
  /*
 * 获取上传的image并return bmp  ImageResult json
 * */
  imageFileToBmpImageResult (file, blob) {
    const imgRes = {
      name: file.name.split('.').length > 0 ? file.name.split('.')[0] + '.bmp' : '',
      size: file.size,
      date: DateUtil.getDefaultCurrrentDateTimeString(),
      format: 'bmp'
    };
    return new Promise((resolve, reject) => {
      this.blobToBase64(blob)
        .then(imageBase64 => {
          imgRes.base64 = imageBase64;
          imgRes.md5b64 = md5(imageBase64);
          const img = new Image();
          img.src = imageBase64;
          if (
            imgRes.format !== undefined &&
            (imgRes.format === 'svg' || imgRes.format === 'SVG')
          ) {
            //SVG不计算BPP
            imgRes.bpp = 16;
          } else {
            imgRes.bpp = this.getImageBppByImgBase64(
              imgRes.format,
              imageBase64
            );
          }

          img.onload = () => {
            imgRes.width = img.width;
            imgRes.height = img.height;
            resolve(imgRes);
          };
        })
        .catch(error => {
          reject(error);
        });
    });
  },
  /*
   * 获取上传的Image并return ImageResult json
   * */
  imageFileToImageResult (file, blob, size) {
    const imgRes = {
      name: file.name,
      size: size ? size : file.size,
      date: DateUtil.getDefaultCurrrentDateTimeString(),
      format: this.getFileNameExt(file.name)
    };
    return new Promise((resolve, reject) => {
      this.blobToBase64(blob ? blob : file)
        .then(imageBase64 => {
          imgRes.base64 = imageBase64;
          imgRes.md5b64 = md5(imageBase64);
          const img = new Image();
          img.src = imageBase64;
          if (
            imgRes.format !== undefined &&
            (imgRes.format === 'svg' || imgRes.format === 'SVG')
          ) {
            //SVG不计算BPP
            imgRes.bpp = 16;
          } else {
            imgRes.bpp = this.getImageBppByImgBase64(
              imgRes.format,
              imageBase64
            );
          }

          img.onload = () => {
            imgRes.width = img.width;
            imgRes.height = img.height;
            resolve(imgRes);
          };
        })
        .catch(error => {
          reject(error);
        });
    });
  },


  /*
   * 获取url的Image并return ImageResult json
   * */
  imageUrlToImageResult (url, fileName) {
    return new Promise(resolve => {
      const img = new Image();
      let currentFileName = this.getUrlFileName(url);
      let fileExt = this.getFileNameExt(url);
      if (fileName && fileName !== '') {
        const fileNameExt = this.getFileNameExt(fileName);
        if (fileNameExt === '') {
          currentFileName = fileName + '.' + fileExt;
        } else {
          fileExt = fileNameExt;
          currentFileName = fileName;
        }
      }
      const fileMtype = 'image/' + fileExt;
      img.crossOrigin = '*';
      img.src = url + '?v=' + Math.random(); // 处理缓存
      // img.crossOrigin = "*"; // 支持跨域图片
      img.onload = () => {
        let canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        let ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, img.width, img.height);
        const imgBase64 = canvas.toDataURL('image/png');
        const imgRes = {
          name: currentFileName,
          base64: imgBase64,
          md5b64: md5(imgBase64),
          width: img.width,
          height: img.height,
          date: DateUtil.getDefaultCurrrentDateTimeString(),
          format: fileExt
        };
        canvas.toBlob(blob => {
          imgRes.size = blob.size;
          if (
            imgRes.format !== undefined &&
            (imgRes.format === 'svg' || imgRes.format === 'SVG')
          ) {
            //SVG不计算BPP
            imgRes.bpp = 16;
          } else {
            imgRes.bpp = this.getImageBppByImgBase64(fileExt, imgBase64);
          }
          //canvas.parentNode.removeChild(canvas)
          resolve(imgRes);
        }, fileMtype);
      };
    });
  },

  /*
 * 获取上传的gif打散成多个imageResult,执行时间较长，建议添加onStart,onFinish
 * */
  gifImageFileToImageResults (file, onStart, onFinish) {
    if (onStart) {
      onStart()
    }
    // const fileMtype = file.type
    const gifImg = document.createElement('img')
    return new Promise((resolve) => {
      this.blobToBase64(file).then(imgBase64 => {
        // gif库需要img标签配置下面两个属性
        gifImg.setAttribute('rel:animated_src', imgBase64);
        gifImg.setAttribute('rel:auto_play', '0');
        const gifEl = document.body.appendChild(gifImg);
        // 新建gif实例
        const rub = new SuperGif({ gif: gifImg });
        rub.load(() => {
          const imageRessPromiss = []
          for (let i = 1; i <= rub.get_length(); i++) {
            // Traversing through each frame of a GIF instance
            rub.move_to(i);
            // Converting each frame of canvas into a file object
            let cur_file = this.dataURLtoFile(rub.get_canvas().toDataURL('image/png'), file.name.replace('.gif', `-${i}.png`))
            imageRessPromiss.push(this.imageFileToImageResult(cur_file))
          }
          //Promise.all 按顺序执行多个promis
          Promise.all(imageRessPromiss).then(imagesRess => {
            gifEl.remove()
            if (onFinish) {
              onFinish()
            }
            resolve(imagesRess);
          })
        })

      })
    })
  },

  /*
   * 画png并return ImageResult json
   * */
  drawPngToImageResult (width, height, drawFnc, filePrefix) {
    return this.drawImage(width, height, stage => {
      drawFnc(stage);
      let canvas = stage.toCanvas();
      let blob = "";
      return new Promise((resolve, reject) => {
        canvas.toBlob((blobFile) => {
          blob = blobFile;
          this.blobToBase64(blob)
            .then(res => {
              const imgRes = {
                base64: res,
                md5b64: md5(res),
                width: width,
                height: height,
                size: blob.size,
                date: DateUtil.getDefaultCurrrentDateTimeString(),
                bpp: 32,
                format: 'png'
              };
              if (filePrefix) {
                imgRes.name = filePrefix + '.png';
              }
              resolve(imgRes);
            })
            .catch(error => {
              reject(error);
            })
            .finally(() => {
              stage.destroy();
            });
        });
      });
    });
  },

  /*
   * 画BMP并return ImageResult json
   * */
  drawBmpToImageResult (width, height, bpp, drawFnc, filePrefix) {
    return this.drawImage(width, height, stage => {
      drawFnc(stage);
      const bppBmp = fromCanvas(bpp, stage.toCanvas());
      const blob = new Blob([bppBmp], { type: 'image/bmp' });
      return new Promise((resolve, reject) => {
        this.blobToBase64(blob)
          .then(res => {
            const imgRes = {
              base64: res,
              md5b64: md5(res),
              width: width,
              height: height,
              size: blob.size,
              date: DateUtil.getDefaultCurrrentDateTimeString(),
              bpp: bpp,
              format: 'bmp'
            };
            if (filePrefix) {
              imgRes.name = filePrefix + '.bmp';
            }
            resolve(imgRes);
          })
          .catch(error => {
            reject(error);
          })
          .finally(() => {
            stage.destroy();
          });
      });
    });
  },

  /*
   * 画BMP并下载
   * */
  drawBmpDownload (width, height, bpp, drawFnc, filePrefix) {
    return this.drawImage(width, height, stage => {
      drawFnc(stage);
      const bppBmp = fromCanvas(bpp, stage.toCanvas());
      const blob = new Blob([bppBmp], { type: 'image/bmp' });
      saveAs(blob, filePrefix + '.bmp');
      stage.destroy();
      return;
    });
  },

  /*
   * 基本画图
   * */
  drawImage (width, height, processFnc) {
    const stage = new Konva.Stage({
      container: document.createElement('div'),
      width: width,
      height: height
    });
    return processFnc(stage);
  },

  /*
   * 通过文件blob获取图片bpp，支持bmp jpg jpeg png
   * */
  getImageBppByBlob (blob) {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.readAsArrayBuffer(blob);
      reader.onload = () => {
        const ab = reader.result;
        const fileExt = this.getFileNameExt(blob.name);
        resolve(this.getImageBppByArrayBuffer(fileExt, ab));
      };
    });
  },

  /*
   * 获取文件名后缀
   * */
  getFileNameExt (fileName) {
    const index = fileName.lastIndexOf('.');
    if (index !== undefined && index >= 0) {
      return fileName.substring(index + 1);
    }
    return '';
  },

  /*
   * 根据文件url获取文件名后缀
   * */
  getUrlFileName (url) {
    const index = url.lastIndexOf('/');
    if (index !== undefined && index >= 0) {
      return url.substring(index + 1);
    }
    return '';
  },

  /*
   * 通过ArrayBuffer获取图片bpp，支持bmp jpg jpeg png
   * */
  getImageBppByArrayBuffer (imageType, arrayBuffer) {
    const u8a = new Uint8Array(arrayBuffer);
    return this.getImageBppByUint8Array(imageType, u8a);
  },

  /*
   * 通过图片Base64获取图片bpp，支持bmp jpg jpeg png
   * */
  getImageBppByImgBase64 (imageType, base64Str) {
    return this.getImageBppByUint8Array(
      imageType,
      this.base64ToUint8Array(base64Str)
    );
  },

  /*
   * 通过二进制数组Uint8Array获取图片bpp，支持bmp jpg jpeg png
   * */
  getImageBppByUint8Array (imageType, uint8Array) {
    let bpp = 0;
    let i = 2;
    let _status = true;
    switch (imageType) {
      case 'bmp':
        bpp = (uint8Array[28] & 0xff) | ((uint8Array[29] & 0xff) << 8);
        break;
      case 'png':
        bpp = uint8Array[24] & 0xff;
        if ((uint8Array[25] & 0xff) === 2) {
          bpp *= 3;
        } else if ((uint8Array[25] & 0xff) === 6) {
          bpp *= 4;
        }
        break;
      case 'jpg':
      case 'jpeg':
        // let i = 2;
        while (_status) {
          const marker =
            ((uint8Array[i] & 0xff) << 8) | (uint8Array[i + 1] & 0xff);
          const size =
            ((uint8Array[i + 2] & 0xff) << 8) | (uint8Array[i + 3] & 0xff);
          if (
            marker >= 0xffc0 &&
            marker <= 0xffcf &&
            marker !== 0xffc4 &&
            marker !== 0xffc8
          ) {
            bpp = (uint8Array[i + 4] & 0xff) * (uint8Array[i + 9] & 0xff);
            break;
          } else {
            i += size + 2;
          }
        }
        break;
      default:
        break;
    }
    return bpp;
  },

  /*
   * base64转二进制数组Uint8Array
   * */
  base64ToUint8Array (base64String) {
    const BASE64_MARKER = ';base64,';
    const base64Index =
      base64String.indexOf(BASE64_MARKER) + BASE64_MARKER.length;
    const base64 = base64String.substring(base64Index);
    const raw = window.atob(base64);
    const rawLength = raw.length;
    const array = new Uint8Array(new ArrayBuffer(rawLength));
    for (let i = 0; i < rawLength; i++) {
      array[i] = raw.charCodeAt(i);
    }
    return array;
  },

  /*
   * 二进制数组Uint8Array转base64
   * */
  uint8arrayToBase64 (u8Arr, format) {
    let CHUNK_SIZE = 0x8000; //arbitrary number
    let index = 0;
    let length = u8Arr.length;
    let result = '';
    let slice;
    while (index < length) {
      slice = u8Arr.subarray(index, Math.min(index + CHUNK_SIZE, length));
      result += String.fromCharCode.apply(null, slice);
      index += CHUNK_SIZE;
    }
    // web image base64图片格式: "data:image/png;base64," + b64encoded;
    // return  "data:image/png;base64," + btoa(result);
    if (format) {
      return 'data:image/' + format + ';base64,' + btoa(result);
    } else {
      return btoa(result);
    }
  },


  /*
   * base64转blob
   * */
  dataURLtoFile (dataurl, filename) {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    var n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  },


  /*
   * blob转base64
   * */
  blobToBase64 (blob) {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.onload = e => {
        resolve(e.target.result);
      };
      // readAsDataURL
      fileReader.readAsDataURL(blob);
      fileReader.onerror = () => {
        reject(new Error('blobToBase64 error'));
      };
    });
  },

  // 绘制文字图片 return base64
  drawTextImageReturnBase64 (drawObj) {
    // console.log(drawObj)
    // drawObj:{h,leftRightPadding,topBtotomPadding,text,fontSize,fontFamily,color,fontWeight,name}

    // 1.创建标签，文字设置文字内容为4，设置对应的字体系列，粗细，大小，然后获取dom文字宽度
    let textDiv = document.createElement('span');
    textDiv.innerText = drawObj.innerText ? drawObj.innerText : '4';
    // textDiv.style.cssText = `fontSize:${drawObj.fontSize}px;fontFamily:${drawObj.fontFamily};fontWeight:${drawObj.fontWeight};`
    textDiv.style.fontSize = `${drawObj.fontSize}px`;
    textDiv.style.fontFamily = `${drawObj.fontFamily}`;
    textDiv.style.fontWeight = `${drawObj.fontWeight}`;
    document.body.appendChild(textDiv);
    let textDivWidht = textDiv.offsetWidth;
    // let textDivHeight = textDiv.offsetHeight;
    document.body.removeChild(textDiv);
    let color = "";
    if (drawObj.color && drawObj.color.includes('0xFF')) {
      color = '#' + drawObj.color.replace('0xFF', '');
    }
    // 2.在dom宽度的基础上，加上左右间距作为图片的宽度，在高度的基础上，加上上下间距作为图片的高度
    let stage = new Konva.Stage({
      container: document.createElement('div'),
      width: textDivWidht + (Number(drawObj.leftRightPadding) || 0),//10为左右各5px的间距
      // height: textDivHeight + (drawObj.topBtotomPadding || 0),//4为上下各2px的间距
      height: drawObj.h,//4为上下各2px的间距
    });
    let layer = new Konva.Layer();

    let simpleText = new Konva.Text({
      x: stage.width() / 2,
      y: stage.height() / 2,
      text: drawObj.text,
      fontSize: Number(drawObj.fontSize),
      fontFamily: drawObj.fontFamily,
      fill: color || '#333',
      fontStyle: drawObj.fontWeight || 300,
      align: 'center',
      verticalAlign: 'middle',
    });

    simpleText.offsetX(simpleText.width() / 2);
    simpleText.offsetY(simpleText.height() / 2 - (drawObj.topBtotomPadding || 0));
    layer.add(simpleText);
    stage.add(layer);
    const bppBmp = stage.toCanvas();
    const blob = bppBmp.toDataURL('image/png');
    // console.log(stage.width(),'xxx')
    // console.log(drawObj.text,'aaaaaa')
    return {
      base64Url: blob,
      name: drawObj.name,
      width: stage.width()
    };
  },

  // 数字0-9图片合并成一张竖向长图
  drawDigitalLongImageReturnBase64 (imageUrls) {
    return new Promise((resolve, reject) => {
      // 创建一个临时的 Konva 舞台
      const stage = new Konva.Stage({
        container: document.createElement('div'), // 使用临时容器
        width: 1,
        height: 1
      });

      const layer = new Konva.Layer();
      stage.add(layer);

      const images = [];
      let imagesLoaded = 0;

      // 加载图片
      imageUrls.forEach((url, index) => {
        const imageObj = new Image();
        imageObj.crossOrigin = 'Anonymous'; // 避免跨域问题
        imageObj.src = url;
        imageObj.onload = () => {
          images[index] = imageObj;
          imagesLoaded++;
          if (imagesLoaded === imageUrls.length) {
            // 所有图片加载完成，开始拼接
            drawImages();
          }
        };
        imageObj.onerror = () => {
          reject(new Error(`Failed to load image at URL: ${url}`));
        };
      });

      function drawImages () {
        // 计算舞台的宽度和高度
        let maxWidth = 0;
        let totalHeight = 0;
        images.forEach((img) => {
          maxWidth = Math.max(maxWidth, img.width); // 最大宽度
          totalHeight += img.height; // 累加高度
        });

        // 调整舞台大小
        stage.width(maxWidth);
        stage.height(totalHeight);

        // 添加图片到图层
        let y = 0;
        images.forEach((img) => {
          const konvaImage = new Konva.Image({
            x: (maxWidth - img.width) / 2, // 居中对齐
            y: y,
            image: img,
            width: img.width,
            height: img.height
          });
          layer.add(konvaImage);
          y += img.height;
        });

        // 渲染图层
        layer.draw();

        // 导出为 Base64
        const base64 = stage.toDataURL({
          mimeType: 'image/png', // 使用 PNG 格式以保留透明度
          quality: 1 // 设置最高质量
        });

        // 清理 Konva 舞台
        stage.destroy();

        // 返回 Base64 数据
        resolve(base64);
      }
    });
  },

  // 绘制小数点 return base64
  drawPointReturnBase64 (drawObj) {
    // console.log(drawObj)
    // drawObj:{h,leftRightPadding,topBtotomPadding,text,fontSize,fontFamily,color,fontWeight,name}

    // 1.创建标签，文字设置文字内容为4，设置对应的字体系列，粗细，大小，然后获取dom文字宽度
    let textDiv = document.createElement('span');
    textDiv.innerText = '.';
    // textDiv.style.cssText = `fontSize:${drawObj.fontSize}px;fontFamily:${drawObj.fontFamily};fontWeight:${drawObj.fontWeight};`
    textDiv.style.fontSize = `${drawObj.fontSize}px`;
    textDiv.style.fontFamily = `${drawObj.fontFamily}`;
    textDiv.style.fontWeight = `${drawObj.fontWeight}`;
    document.body.appendChild(textDiv);
    let textDivWidht = textDiv.offsetWidth;
    // let textDivHeight = textDiv.offsetHeight;
    document.body.removeChild(textDiv);
    let color = "";
    if (drawObj.color && drawObj.color.includes('0xFF')) {
      color = '#' + drawObj.color.replace('0xFF', '');
    }
    // 2.在dom宽度的基础上，加上左右间距作为图片的宽度，在高度的基础上，加上上下间距作为图片的高度
    let stage = new Konva.Stage({
      container: document.createElement('div'),
      width: textDivWidht + (Number(drawObj.leftRightPadding) || 0),//10为左右各5px的间距
      // height: textDivHeight + (drawObj.topBtotomPadding || 0),//4为上下各2px的间距
      height: drawObj.h,//4为上下各2px的间距
    });
    let layer = new Konva.Layer();

    let simpleText = new Konva.Text({
      x: stage.width() / 2,
      y: stage.height() / 2,
      text: '.',
      fontSize: Number(drawObj.fontSize),
      fontFamily: drawObj.fontFamily,
      fill: color || '#333',
      fontStyle: drawObj.fontWeight || 300,
      align: 'center',
      verticalAlign: 'middle',
    });

    simpleText.offsetX(simpleText.width() / 2);
    simpleText.offsetY(simpleText.height() / 2 - (drawObj.topBtotomPadding || 0));
    layer.add(simpleText);
    stage.add(layer);
    const bppBmp = stage.toCanvas();
    const blob = bppBmp.toDataURL('image/png');
    return {
      base64Url: blob,
      name: drawObj.name,
      width: stage.width()
    };
  },
};


export default ImageUtil;



// WEBPACK FOOTER //
// ./src/utils/ImageUtil.js