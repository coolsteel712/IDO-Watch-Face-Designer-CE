import FetchUtil from './FetchUtil';
import vm from '@/main.js';
import store from '@/store/index';
import VeryFitTokenUtil, { VERYFIT_CONSOLE_CREDENTIALS } from '@/utils/VeryFitTokenUtil';
/*
 * 针对本项目适合的Utils封装
 * Author：LK
 * **/
const AppUtil = {
  // apiPrefix: 'http://cloud.consoleapi.veryfitplus.com:90',
  // apiPrefix: "http://10.1.2.64:8095",
  apiPrefix: '/iwfapi',
  consolApiPrefix: '/consolApiPrefix',
  veryFitLoginPath: '/userapi/public/account/login',
  authStroeKey: 'token',
  //开启mock api
  isMock: true,
  /*
  * 对登录API的单独封装
  * */
  auth (url, params) {
    let options = {};
    if (params) {
      options.body = params;
    }
    return FetchUtil.fetchPost(this.apiPrefix + url, options)
      .then(this.reponseHandler)
      .then(res => {
        if (res.success) {
          localStorage.setItem(this.authStroeKey, res.result);
        } else {
          localStorage.removeItem(this.authStroeKey);
        }
        return res;
      })
      .catch(this.exceptionHandler);
  },

  /*
   * 针对本项目的上传文件接口要求封装的ajax
   * **/
  uploadFile (url, params, isJson, apiType) {
    if (apiType === '/consolApiPrefix') {
      return this.runVeryFitRequest(url, params, isJson, 'uploadFile');
    }
    let options = this.handleToken(params.headers || {});
    options.isFile = true;
    if (params) {
      options.body = params;
    }
    return FetchUtil.fetchPost((apiType || this.apiPrefix) + url, options)
      .then(res => {
        return res;
      })
      .catch(this.exceptionHandler);
  },

  /*
   * 针对本项目的后端接口要求封装的ajax
   * **/
  post (url, params, isJson, apiType) {
    if (apiType === '/consolApiPrefix') {
      return this.runVeryFitRequest(url, params, isJson, 'post');
    }
    let options = this.handleToken({});
    if (params) {
      options.body = params;
    }
    if (isJson) {
      options.isJson = isJson;
    }
    return FetchUtil.fetchPost((apiType || this.apiPrefix) + url, options)
      .then(this.reponseHandler)
      .catch(this.exceptionHandler);
  },

  /*
   * 针对本项目的下载文件要求封装的ajax
   * **/
  downFile (url) {
    let options = this.handleToken({});
    return FetchUtil.fetchGET(url, options)
      .then((res) => {
        return res.blob();
      })
      .catch(this.exceptionHandler);
  },

  /*
   * 针对本项目的需要更改haeders的接口要求封装的ajax 
   * **/
  postAndHeader (url, params, isJson, apiType) {
    if (apiType === '/consolApiPrefix') {
      return this.runVeryFitRequest(url, params, isJson, 'postAndHeader');
    }
    let options = this.handleToken({});
    if (params) {
      options.body = params;
    }

    if (isJson) {
      options.isJson = isJson;
    }

    return FetchUtil.fetchPost((apiType || this.apiPrefix) + url, options)
      .then(res => {
        return res.blob();
      })
      .catch(this.exceptionHandler);
  },

  /*
   * 针对本项目的后端接口要求封装的ajax
   * **/
  get (url, params, isJson, apiType) {
    if (apiType === '/consolApiPrefix') {
      return this.runVeryFitRequest(url, params, isJson, 'get');
    }
    let options = this.handleToken({});
    if (params) {
      options.body = params;
    }
    if (isJson) {
      options.isJson = isJson;
    }
    return FetchUtil.fetchGET((apiType || this.apiPrefix) + url, options)
      .then(this.reponseHandler)
      .catch(this.exceptionHandler);
  },
  /*
  *给post和get方法调用初始化token
  * */
  handleToken (option) {
    const token = localStorage.getItem(this.authStroeKey);
    if (token) {
      let { headers = {} } = option;
      const authHeader = {
        Authorization: token
      };
      headers = Object.assign({}, headers, authHeader);
      option.headers = headers;
    }
    return option;
  },
  /*
  *veryFit接口：给post和get方法调用初始化token
  * */
  veryFitHandleToken (option) {
    let token = store.state.veryFitToken || VeryFitTokenUtil.getCached();
    if (token && !store.state.veryFitToken) {
      store.dispatch('changeVeryFitToken', token);
    }
    if (token) {
      let { headers = {} } = option;
      const authHeader = {
        Authorization: token
      };
      headers = Object.assign({}, headers, authHeader);
      option.headers = headers;
    }
    return option;
  },

  isVeryFitLoginUrl (url) {
    return url && url.indexOf(this.veryFitLoginPath) > -1;
  },

  isVeryFitTokenInvalid (res) {
    if (!res) {
      return false;
    }
    if (res.httpStatus === 401 || res.httpStatus === 403) {
      return true;
    }
    const status = res.resStatus;
    return status === 401 || status === 403;
  },

  refreshVeryFitToken () {
    VeryFitTokenUtil.clear();
    store.dispatch('changeVeryFitToken', '');
    let options = {};
    options.body = {
      username: vm.$encription(VERYFIT_CONSOLE_CREDENTIALS.username),
      password: vm.$encription(VERYFIT_CONSOLE_CREDENTIALS.password),
    };
    return FetchUtil.fetchPost(this.consolApiPrefix + this.veryFitLoginPath, options)
      .then(this.reponseHandler)
      .then((res) => {
        if (res.success && res.result) {
          store.dispatch('changeVeryFitToken', res.result);
          return true;
        }
        return false;
      })
      .catch(() => false);
  },

  runVeryFitRequest (url, params, isJson, method, retried) {
    const isLogin = this.isVeryFitLoginUrl(url);
    const execute = () => {
      let options = isLogin ? {} : this.veryFitHandleToken({});
      if (params) {
        options.body = params;
      }
      if (isJson) {
        options.isJson = isJson;
      }
      const fullUrl = this.consolApiPrefix + url;
      if (method === 'get') {
        return FetchUtil.fetchGET(fullUrl, options).then(this.reponseHandler);
      }
      if (method === 'postAndHeader') {
        return FetchUtil.fetchPost(fullUrl, options).then(res => res.blob());
      }
      if (method === 'uploadFile') {
        options.isFile = true;
        if (params && params.headers) {
          options.headers = Object.assign({}, options.headers, params.headers);
        }
        return FetchUtil.fetchPost(fullUrl, options).then((response) => {
          if (response.status === 401 || response.status === 403) {
            return {
              success: false,
              httpStatus: response.status,
              resStatus: response.status,
            };
          }
          return response;
        });
      }
      return FetchUtil.fetchPost(fullUrl, options).then(this.reponseHandler);
    };

    return execute()
      .then((res) => {
        if (isLogin || retried) {
          return res;
        }
        if (method === 'uploadFile' && res && typeof res.blob === 'function') {
          return res;
        }
        if (!this.isVeryFitTokenInvalid(res)) {
          return res;
        }
        return this.refreshVeryFitToken().then((refreshed) => {
          if (refreshed) {
            return this.runVeryFitRequest(url, params, isJson, method, true);
          }
          return res;
        });
      })
      .catch(this.exceptionHandler);
  },

  /*
*给post和get方法调用处理response
* */
  reponseHandler (response) {
    let res = { success: true, httpStatus: response.status };
    if (response.status !== 200) {
      res.success = false;
    }
    return response.json().then(resJson => {
      if (resJson.status !== 200 && resJson.status !== 'OK') {
        res.success = false;
      }
      if (resJson.status == 201030) {
        vm.$router.push({ path: '/login' });
      }
      res.resStatus = resJson.status;
      res.message = resJson.message;
      res.result = resJson.result;
      return res;
    });
  },

  /*
* 网络连接失败处理
* */
  exceptionHandler () {
    return {
      success: false,
      httpStatus: 0,
      resStatus: 0,
      message: vm.$t('other.wlljsbqjcwl')
    };
  },

  /*
* 用于对假数据组装成 Promise
* */
  mockData (value) {
    return new Promise(function (resolve) {
      resolve({
        success: true,
        httpStatus: 200,
        resStatus: 200,
        result: value
      });
    });
  },

  /*
* 模拟登录失效
* */
  mockAuthFailData () {
    return new Promise(function (resolve) {
      resolve({
        success: false,
        httpStatus: 403,
        resStatus: 201010,
        result: null
      });
    });
  },

  /*
  * 计算三环echart 的各个圆环需要设置的参数
  * w: 组件宽度
  * bw：圆环圆边的宽度
  * sp：圆环之间的间隔
  * */
  get3RingData (w, bw, sp) {
    //20220531 计算三环的时候，组件宽度需要减去边框（因为存在子控件，所以是减4）
    w -= 4;
    const r = w / 2;
    const r2 = r - bw - sp;
    const r3 = r - 2 * (bw + sp);
    const ring1 = {
      x: 0,
      y: 0,
      w: w,
      h: w,
      r: r,
      cycle: [((r - bw) / r) * 100, 100]
    };
    const ring2 = {
      x: bw + sp,
      y: bw + sp,
      w: 2 * r2,
      h: 2 * r2,
      r: r2,
      cycle: [((r2 - bw) / r2) * 100, 100]
    };
    const ring3 = {
      x: 2 * (bw + sp),
      y: 2 * (bw + sp),
      w: 2 * r3,
      h: 2 * r3,
      r: r3,
      cycle: [((r3 - bw) / r3) * 100, 100]
    };
    return [ring1, ring2, ring3];
  },

  /*
* 重新计算控件的宽高
* */
  calcWAndH (_edit) {
    // 特殊处理 数字、图标、表盘刻度、数字时钟、日期、动画、自定义进度根据图片宽高调整控件宽度
    _edit[_edit.active].forEach((el, index) => {
      if (el.imgs.length) {
        if (
          _edit.type == "image" ||
          _edit.type == "weather" ||
          _edit.type == "scale" ||
          _edit.type == "anima" ||
          _edit.type == "customProgress"
        ) {
          _edit.config.w = el.imgs[0].width;
          _edit.config.h = el.imgs[0].height;
          if (el.imgs[0].width > vm.$store.state.project.watchInfo.resolutionRatioWide) {
            _edit.config.w = vm.$store.state.project.watchInfo.resolutionRatioWide;
            _edit.config.x = 0;
          }
          if (
            el.imgs[0].height > vm.$store.state.project.watchInfo.resolutionRatioHigh
          ) {
            _edit.config.h = vm.$store.state.project.watchInfo.resolutionRatioHigh;
            _edit.config.y = 0;
          }
        }
        if (_edit.type == "clock" || _edit.type == "date") {
          // el.config.h = el.imgs[0].height + 2;
          el.config.h = el.imgs[0].height;
          if (el.show) {
            if (el.type == "hms") {
              //时分秒
              if (el.imgs.length > 10) {
                el.config.w = el.imgs[0].width * 6 + el.imgs[10].width * 2;
              } else {
                el.config.w = el.imgs[0].width * 8;
              }
            } else if (el.type == "time" || el.type == "date") {
              if (el.imgs.length > 10) {
                // el.config.w = el.imgs[0].width * 4 + el.imgs[10].width + 2;
                el.config.w = el.imgs[0].width * 4 + el.imgs[10].width;
              } else {
                // el.config.w = el.imgs[0].width * 5 + 2;
                el.config.w = el.imgs[0].width * 5;
              }
              _edit.config.w = el.config.w;
              _edit.config.h = el.config.h;
            } else if (
              el.type == "month" ||
              el.type == "week" ||
              el.type == "apm"
            ) {
              // el.config.w = el.imgs[0].width + 2;
              el.config.w = el.imgs[0].width;
            } else if (el.type == "year") {
              // el.config.w = el.imgs[0].width * 4 + 2;
              el.config.w = el.imgs[0].width * 4;
            } else {
              // el.config.w = el.imgs[0].width * 2 + 2;
              el.config.w = el.imgs[0].width * 2;
            }

            if (_edit.type == "date" && _edit.config.sjgs == 6) {
              if (el.type == "combine_widget_ri") {
                el.config.x =
                  Number(_edit[_edit.active][5].config.x) +
                  Number(Number(_edit.config.icon_num_internal1)) +
                  Number(_edit[_edit.active][5].config.w);
              }
              if (el.type == "week") {
                el.config.x =
                  Number(_edit[_edit.active][6].config.x) +
                  Number(_edit.config.icon_num_internal2) +
                  Number(_edit[_edit.active][6].config.w);
              }
            }
            _edit.config.w = el.config.w;
            _edit.config.h = el.config.h;
          }
        }
        if (_edit.type == "data" || _edit.type == "combine_widget") {
          // 数据--特殊处理，数据由多张数字组成，宽度由多张的计算（follow为1则需要加上单位的宽度）
          if (el.type == "number") {
            if (_edit.config.follow == 1) {
              _edit.config.w =
                el.imgs[0].width * String(_edit.config.yl).length +
                _edit[_edit.active].filter((item) => item.type == "units")[0]
                  .config.w +
                2;
              // _edit.config.h = el.imgs[0].height + 2;
              _edit.config.h = el.imgs[0].height;
              el.config.w = _edit.config.w;
              el.config.h = _edit.config.h;
            } else {
              _edit.config.w =
                el.imgs[0].width * String(_edit.config.yl).length;
              _edit.config.h = el.imgs[0].height;
              el.config.w = _edit.config.w;
              el.config.h = _edit.config.h;
            }
            if (_edit.config.w > vm.$store.state.project.watchInfo.resolutionRatioWide) {
              _edit.config.w = vm.$store.state.project.watchInfo.resolutionRatioWide;
              _edit.config.x = 0;
              el.config.w = vm.$store.state.project.watchInfo.resolutionRatioWide;
              el.config.x = 0;
            }
            if (_edit.config.h > vm.$store.state.project.watchInfo.resolutionRatioHigh) {
              _edit.config.h = vm.$store.state.project.watchInfo.resolutionRatioHigh;
              _edit.config.y = 0;
              el.config.h = vm.$store.state.project.watchInfo.resolutionRatioHigh;
              el.config.y = 0;
            }
          }
          if (el.type == "units") {
            if (_edit.config.follow == 1) {
              let length = _edit[_edit.active].filter(
                (item) => item.type == "number"
              )[0].imgs.length;
              if (length > 0) {
                _edit.config.w =
                  _edit[_edit.active].filter(
                    (item) => item.type == "number"
                  )[0].imgs[0].width *
                  String(_edit.config.yl).length +
                  el.imgs[0].width +
                  2;
                _edit[_edit.active].forEach((item) => {
                  if (item.type == "number") {
                    item.config.w = _edit.config.w;
                  }
                });
              } else {
                _edit.config.w = 140;
                _edit.config.h = 32;
              }
            } else {
              _edit.config.w =
                _edit[_edit.active].filter((item) => item.type == "number")[0]
                  .config.w + el.imgs[0].width;
              el.config.w = el.imgs[0].width;
              // el.config.h = el.imgs[0].height + 2;
              el.config.h = el.imgs[0].height;
            }
            if (_edit.config.w > vm.$store.state.project.watchInfo.resolutionRatioWide) {
              _edit.config.w = vm.$store.state.project.watchInfo.resolutionRatioWide;
              _edit.config.x = 0;
              el.config.w = vm.$store.state.project.watchInfo.resolutionRatioWide;
              el.config.x = 0;
            }
            if (_edit.config.h > vm.$store.state.project.watchInfo.resolutionRatioHigh) {
              _edit.config.h = vm.$store.state.project.watchInfo.resolutionRatioHigh;
              _edit.config.y = 0;
              el.config.h = vm.$store.state.project.watchInfo.resolutionRatioHigh;
              el.config.y = 0;
            }
          }
        }
        // if (_edit.type == "combine_widget") {
        //   // 数字组合控件特殊处理
        //   if (el.type == "number") {
        //     _edit.config.w =
        //       el.imgs[0].width * String(_edit.config.yl).length +
        //       _edit[_edit.active].filter((item) => item.type == "icon")[0]
        //         .config.w + Number(_edit.config.icon_num_internal1);
        //     // 非思澈只有icon+图标，没有单位；思澈有单位
        //     // follow 为-1的时候，表示隐藏单位；为1时是跟随单位（宽度计算到number子控件里），为0时是固定单位（宽度单独计算）,还要加一个图标和数字之间的间距icon_num_internal1
        //     if (vm.$store.state.project.watchInfo.projectType == 3) {
        //       if (_edit.config.follow != -1) {
        //         _edit.config.w =
        //           _edit.config.w +
        //           _edit[_edit.active].filter(
        //             (item) => item.type == "units"
        //           )[0].config.w;
        //         if (_edit.config.follow == 1) {
        //           el.config.w =
        //             el.imgs[0].width * String(_edit.config.yl).length +
        //             _edit[_edit.active].filter(
        //               (item) => item.type == "units"
        //             )[0].config.w;
        //         } else {
        //           el.config.w =
        //             el.imgs[0].width * String(_edit.config.yl).length;
        //         }
        //       }
        //     }
        //     el.config.h = el.imgs[0].height;
        //     // _edit.config.h = el.imgs[0].height;
        //     // console.log(el.config.x , _edit.config.x,999)
        //     // console.log(el.config.y , _edit.config.y,999)
        //     // _edit.config.x = Number(el.config.x) + Number(_edit.config.x);
        //     // _edit.config.y = Number(el.config.y) + Number(_edit.config.y);
        //     // el.config.x = 0;
        //     // el.config.y = 0;

        //     if (_edit.config.w > vm.$store.state.project.watchInfo.resolutionRatioWide) {
        //       _edit.config.w = vm.$store.state.project.watchInfo.resolutionRatioWide;
        //       _edit.config.x = 0;
        //       el.config.w = vm.$store.state.project.watchInfo.resolutionRatioWide;
        //       el.config.x = 0;
        //     }
        //     if (_edit.config.h > vm.$store.state.project.watchInfo.resolutionRatioHigh) {
        //       _edit.config.h = vm.$store.state.project.watchInfo.resolutionRatioHigh;
        //       _edit.config.y = 0;
        //       el.config.h = vm.$store.state.project.watchInfo.resolutionRatioHigh;
        //       el.config.y = 0;
        //     }
        //   }
        //   if (el.type == "icon") {
        //     let length = _edit[_edit.active].filter(
        //       (item) => item.type == "number"
        //     )[0].imgs.length;
        //     if (length > 0) {
        //       _edit.config.w =
        //         _edit[_edit.active].filter((item) => item.type == "number")[0]
        //           .imgs[0].width *
        //         String(_edit.config.yl).length +
        //         el.imgs[0].width + Number(_edit.config.icon_num_internal1);
        //       // 非思澈只有icon+图标，没有单位；思澈有单位
        //       // follow 为-1的时候，表示隐藏单位；为1时是跟随单位（宽度计算到number子控件里），为0时是固定单位（宽度单独计算）
        //       if (vm.$store.state.project.watchInfo.projectType == 3) {
        //         if (_edit.config.follow != -1) {
        //           _edit.config.w =
        //             _edit.config.w +
        //             _edit[_edit.active].filter(
        //               (item) => item.type == "units"
        //             )[0].config.w;
        //         }
        //       }
        //       el.config.w = el.imgs[0].width;
        //     } else {
        //       _edit.config.w = 50;
        //       _edit.config.h = 32;
        //     }
        //     if (_edit.config.w > vm.$store.state.project.watchInfo.resolutionRatioWide) {
        //       _edit.config.w = vm.$store.state.project.watchInfo.resolutionRatioWide;
        //       _edit.config.x = 0;
        //       el.config.w = vm.$store.state.project.watchInfo.resolutionRatioWide;
        //       el.config.x = 0;
        //     }
        //     if (_edit.config.h > vm.$store.state.project.watchInfo.resolutionRatioHigh) {
        //       _edit.config.h = vm.$store.state.project.watchInfo.resolutionRatioHigh;
        //       _edit.config.y = 0;
        //       el.config.h = vm.$store.state.project.watchInfo.resolutionRatioHigh;
        //       el.config.y = 0;
        //     }
        //   }
        //   if (vm.$store.state.project.watchInfo.projectType == 3 && el.type == "units") {
        //     if (_edit.config.follow == 1) {
        //       let length = _edit[_edit.active].filter(
        //         (item) => item.type == "number"
        //       )[0].imgs.length;
        //       if (length > 0 && _edit.config.follow != -1) {
        //         _edit.config.w =
        //           _edit[_edit.active].filter(
        //             (item) => item.type == "number"
        //           )[0].imgs[0].width *
        //           String(_edit.config.yl).length +
        //           _edit[_edit.active].filter((item) => item.type == "icon")[0]
        //             .config.w +
        //           el.imgs[0].width + Number(_edit.config.icon_num_internal1);
        //         _edit[_edit.active].forEach((item) => {
        //           if (item.type == "number") {
        //             item.config.w = _edit.config.w;
        //           }
        //         });
        //       } else {
        //         _edit.config.w = 120;
        //         _edit.config.h = 32;
        //       }
        //     } else {
        //       _edit.config.w =
        //         _edit[_edit.active].filter((item) => item.type == "number")[0]
        //           .config.w +
        //         _edit[_edit.active].filter((item) => item.type == "icon")[0]
        //           .config.w + Number(_edit.config.icon_num_internal1);
        //       el.config.w = el.imgs[0].width;
        //       el.config.h = el.imgs[0].height;
        //     }
        //     if (_edit.config.w > vm.$store.state.project.watchInfo.resolutionRatioWide) {
        //       _edit.config.w = vm.$store.state.project.watchInfo.resolutionRatioWide;
        //       _edit.config.x = 0;
        //       el.config.w = vm.$store.state.project.watchInfo.resolutionRatioWide;
        //       el.config.x = 0;
        //     }
        //     if (_edit.config.h > vm.$store.state.project.watchInfo.resolutionRatioHigh) {
        //       _edit.config.h = vm.$store.state.project.watchInfo.resolutionRatioHigh;
        //       _edit.config.y = 0;
        //       el.config.h = vm.$store.state.project.watchInfo.resolutionRatioHigh;
        //       el.config.y = 0;
        //     }
        //   }
        // }
      } else {
        if (_edit.type == "data") {
          if (el.type == "number") {
            _edit.config.w = 140;
            _edit.config.h = 32;
            el.config.w = 140;
            el.config.h = 32;
          }
          if (el.type == "units") {
            el.config.w = 70;
            el.config.h = 32;
          }
        }
        if (_edit.type == "combine_widget") {
          if (el.type == "number") {
            _edit.config.w = 120;
            _edit.config.h = 32;
            el.config.w = 70;
            el.config.h = 32;
          }
          if (el.type == "icon") {
            el.config.w = 50;
            el.config.h = 32;
          }
        }
      }
    });
    return _edit;
  },


  /*
  * 通过所有子控件计算主控件的xywh
  * */
  countParentXYWH (childs) {
    let x = null,
      y = null,
      w = 0,
      h = 0;
    childs.forEach(it => {
      const itc = Object.assign({}, it);
      itc.x = Math.round(itc.x)
      itc.y = Math.round(itc.y)
      itc.w = Math.round(itc.w)
      itc.h = Math.round(itc.h)
      if (x === null) {
        x = itc.x;
      }
      if (y === null) {
        y = itc.y;
      }
      if (x > itc.x) {
        x = itc.x;
      }
      if (y > itc.y) {
        y = itc.y;
      }
    });
    childs.forEach(it => {
      const itc = Object.assign({}, it);
      itc.x = Math.round(itc.x)
      itc.y = Math.round(itc.y)
      itc.w = Math.round(itc.w)
      itc.h = Math.round(itc.h)
      if ((x + w) < (itc.x + itc.w)) {
        w = itc.x + itc.w - x;
      }
      if ((y + h) < (itc.y + itc.h)) {
        h = itc.y + itc.h - y;
      }
      it.x = it.x - x;
      it.y = it.y - y;
    });
    return { x: x, y: y, w: w, h: h, childs: childs };
  }
};

export default AppUtil;



// WEBPACK FOOTER //
// ./src/utils/AppUtil.js