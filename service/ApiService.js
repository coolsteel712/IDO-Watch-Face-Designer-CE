import { Headers } from "cross-fetch";
import AppUtil from '../utils/AppUtil';
import MockApiService from './MockApiService';
import vm from '@/main.js';

/*
* 后端接口服务类
* Author：LK
* **/
const ApiService = {

  /*
  * 1.获取设备型号所支持的色系
   POST /api/dial/color/find
   Params: {
        "deviceId": "ID207",
        "firmwareId":21,
        "colorType":"RGB"
     }
   Result: {
        "message": "Ok",
        "result": ["0x7F7F7F","0xF59A23"],
        "status": 200
     }
  **/
  getDialColors (params) {
    if (AppUtil.isMock) {
      return MockApiService.getDialColorsMock()
    }
    return AppUtil.post('/api/dial/color/find', params)
  },

  /*
  * 2.获取设备信息
   POST /api/dial/param/find
   Params: {
        "deviceId": "ID207"
      }
   Result: {
  "message": "Ok",
  "result": {
              "imageUrl": "https://life-content.veryfitplus.com/device/159af2b2-33bf-47f2-b5ed-8e7f8ba32077.png",
              "deviceModel": "ID206",
              "firmwareId": "231",
              "firmwareVersion": "1",
              "resolutionRatio": "240X240",
              "dialSize": "679k",
              "allowAnimate":"true",
              "fpsMax":60,
              "animateDurationMin": 3000,
              "animateDurationMax": 6000,
              "dialShape": 1 //1：圆形，2：方形
          "status": 200
      }
  **/
  getDialDevice (params) {
    if (params && typeof params.deviceId === 'string') {
      params = { ...params, deviceId: params.deviceId.trim() }
    }
    if (AppUtil.isMock) {
      return MockApiService.getDialDeviceMock(params)
    }
    return AppUtil.post('/api/dial/param/find', params)
  },

  /*
  * 3.获取指针素材
   POST /api/dial/pointer/find
   Params: {
        "projectType": 2,//有常规1和汇顶2 两种
        "pointerType":3 //指针类型1  2  3分别对应时分秒
      }
   Result:{
  "message": "Ok",
  "result": [
      {
          "pointerName": "分针1",
          "images":[
              { "fileName": "1-9-3.png",
                "url": "https://life-content.veryfitplus.com/device/f1a8b956-5eb7-45f3-a27f-3c3200deb7c7.png"},
              { "fileName": "1-9-4.png",
                "url": "https://life-content.veryfitplus.com/device/f1a8b956-5eb7-45f3-a27f-3c3200deb7c7.png"}
          ]
      }
          ]
      },
      {
          "pointerName": "分针2",
          "images":[
              { "fileName": "2-9-3.png",
                "url": "https://life-content.veryfitplus.com/device/f1a8b956-5eb7-45f3-a27f-3c3200deb7c7.png"},
              { "fileName": "2-9-4.png",
                "url": "https://life-content.veryfitplus.com/device/f1a8b956-5eb7-45f3-a27f-3c3200deb7c7.png"}
          ]
      }
          ],
  "status": 200
}
  **/
  getDialPointer (params) {
    if (AppUtil.isMock) {
      return MockApiService.getDialPointerMock(params)
    }
    return AppUtil.post('/api/dial/pointer/find', params)
  },

  /*
  * 4.获取icon素材
   POST /api/dial/icon/find
   Params: 无
   Result: {
          "message": "Ok",
          "result": {
          "message": "Ok",
          "result": [
              {"iconType":"天气类型",
               "images":[
              {"url": "https://life-content.veryfitplus.com/device/f1a8b956-5eb7-45f3-a27f-3c3200deb7c7.png",
                  "fileName": "icon1"},
              {"url":"https://life-content.veryfitplus.com/device/15ac80ff-3fa3-4208-adc1-583d485757bb.png",
                  "fileName": "icon2"}
              ]},
              {"iconType":"运动类型",
               "images":[
              {"url": "https://life-content.veryfitplus.com/device/f1a8b956-5eb7-45f3-a27f-3c3200deb7c7.png",
                  "fileName": "icon1"},
              {"url":"https://life-content.veryfitplus.com/device/15ac80ff-3fa3-4208-adc1-583d485757bb.png",
                  "fileName": "icon2"}
              ]},
              {"iconType":"健康类型",
               "images":[
              {"url": "https://life-content.veryfitplus.com/device/f1a8b956-5eb7-45f3-a27f-3c3200deb7c7.png",
                  "fileName": "icon1"},
              {"url":"https://life-content.veryfitplus.com/device/15ac80ff-3fa3-4208-adc1-583d485757bb.png",
                  "fileName": "icon2"}
              ]}
                    ],
          "status": 200
      }
  **/
  getDialIcon () {
    if (AppUtil.isMock) {
      return MockApiService.getDialIconMock()
    }
    return AppUtil.post('/api/dial/icon/find')
  },

  /*
  * 5.获取设备型号所支持的功能参数
   POST /api/dial/func/queryByLastFrameVersion
   params: {
        "deviceId": "ID207"
      }
   return: {
          "message": "Ok",
          "result": [
              {"funcName":"健康数据","funcCode":"health"},
              {"funcName":"运动","funcCode":"sport"},
              {"funcName":"心率","funcCode":"heartrate"},
              {"funcName":"压力","funcCode":"stress"},
              {"funcName":"血氧","funcCode":"oxygen"},
              {"funcName":"呼吸","funcCode":"breathe"},
              {"funcName":"天气","funcCode":"weather"},
              {"funcName":"秒表","funcCode":"chronograph"},
              {"funcName":"计时器","funcCode":"timer"},
              {"funcName":"音乐","funcCode":"music"},
              {"funcName":"闹钟","funcCode":"clock"},
              {"funcName":"指南针","funcCode":"compass"},
              {"funcName":"气压表","funcCode":"barometer"},
              {"funcName":"语音","funcCode":"alexa"},
              {"funcName":"蓝牙通话","funcCode":"bt_call"},
              {"funcName":"联系人","funcCode":"contacts"},
              {"funcName":"噪声","funcCode":"noise"},
              {"funcName":"快速拨号","funcCode":"speed_dial"},
              {"funcName":"女性健康（GT01PRO项目使用）","funcCode":"liv"},
              {"funcName":"女性健康（GT01PRO以前项目使用）","funcCode":"LIV"},
              {"funcName":"睡眠","funcCode":"sleep"},
              {"funcName":"相机","funcCode":"camera"},
              {"funcName":"世界时间","funcCode":"UT"},
              {"funcName":"通话记录","funcCode":"call_logs"},
              {"funcName":"日程","funcCode":"schedule"},
              {"funcName":"手电筒","funcCode":"light"},
              {"funcName":"温度","funcCode":"temprature "},
              {"funcName":"电话列表","funcCode":"call_list"},
              {"funcName":"卡路里","funcCode":"calorie"},
              {"funcName":"锻炼","funcCode":"exercise"},
              {"funcName":"走路","funcCode":"walk"}
          ],
          "status": 200
      }
  **/
  getDialFunction (params) {
    if (AppUtil.isMock) {
      return MockApiService.getDialFunctionMock()
    }
    return AppUtil.post('/api/dial/func/queryByLastFrameVersion', params)
  },

  /*
  * 6.获取刻度素材
   POST /api/dial/scale/find
   Params: {
        "deviceId": "ID207"
      }
   Result: {
          "message": "Ok",
          "result": [
              {
                  "url": "https://life-content.veryfitplus.com/device/f1a8b956-5eb7-45f3-a27f-3c3200deb7c7.png",
                  "fileName": "刻度1"
              },
              {
                  "url":"https://life-content.veryfitplus.com/device/15ac80ff-3fa3-4208-adc1-583d485757bb.png",
                  "fileName": "刻度2"
              }
          ],
          "status": 200
      }
  **/
  getDialScale (params) {
    if (AppUtil.isMock) {
      return MockApiService.getDialScaleMock(params)
    }
    return AppUtil.post('/api/dial/scale/find', params)
  },

  /*
  * 7.获取表带素材
   POST /api/dial/watchband/find
   Params: {
        "deviceId": "ID207"
      }
   Result: {
  "message": "Ok",
  "result": [
              {
                  "url": "https://life-content.veryfitplus.com/device/f1a8b956-5eb7-45f3-a27f-3c3200deb7c7.png",
                  "fileName": "表带素材1"
              },
              {
                  "url":"https://life-content.veryfitplus.com/device/15ac80ff-3fa3-4208-adc1-583d485757bb.png",
                  "fileName": "表带素材2"
              }
          ],
      "status": 200
      }
  **/
  getDialWatchband (params) {
    if (AppUtil.isMock) {
      return MockApiService.getDialWatchbandMock(params)
    }
    return AppUtil.post('/api/dial/watchband/find', params)
  },

  /*
  * 8.保存表盘接口
   POST /api/dial/save
   Params: {
        "deviceId": "ID207",
        "dialName":"表盘设计1",
        "projectPackage":""
      }
   Result: {
  "message": "Ok",
  "result": {
          "message": "Ok",
          "result": 275,
          "status": 200
      }
  **/
  dialSave (params) {
    if (AppUtil.isMock) {
      return MockApiService.dialSaveMock(params)
    }
    return AppUtil.post('/api/dial/save', params, true)
  },

  /*
  * 9.获取最近编辑的top10项目文件
   POST /api/dial/query
   Params: {
        "pageNum": 1,
        "pageSize": 10
      }
   Result: {
        "status": 200,
        "message": "Ok",
        "result": {
  "message": "Ok",
  "result": [{
                      "id": 781573,
                      "deviceId": "ID206",
                      "dialName": "表盘设计2",
                      "imageUrl": "https://life-content.veryfitplus.com/device/159af2b2-33bf-47f2-b5ed-8e7f8ba32077.png",
                      "resolutionRatioWide": 240,
                      "resolutionRatioHigh": 380,
                      "dialZipSize": 679,
                      "dialUnzipSize": 1480,
                      "allowAnimate": true,
                      "fpsMax": 60,
                      "animateDurationMin": 30,
                      "animateDurationMax": 60,
                      "dialShape": 2
                  },
                  {
                      "id": 781574,
                      "deviceId": "ID206",
                      "dialName": "表盘设计3",
                      "imageUrl": "https://life-content.veryfitplus.com/device/159af2b2-33bf-47f2-b5ed-8e7f8ba32077.png",
                      "resolutionRatioWide": 240,
                      "resolutionRatioHigh": 380,
                      "dialZipSize": 679,
                      "dialUnzipSize": 1480,
                      "allowAnimate": true,
                      "fpsMax": 60,
                      "animateDurationMin": 30,
                      "animateDurationMax": 60,
                      "dialShape": 2
                  }],
          "status": 200
      }
  **/
  getDialProjects (params) {
    if (AppUtil.isMock) {
      return MockApiService.getDialProjectsMock()
    }
    return AppUtil.post('/api/dial/query', params)
  },

  /*
  * 10.获取设备型号所支持的数据类型
   POST /api/dial/datatype/find
   Params: {
        "deviceId": "ID207"
      }
   Result: {
          "message": "Ok",
          "result": [
              {"dataType":0,"typeName":"天气"},
              {"dataType":1,"typeName":"运动"},
              {"dataType":2,"typeName":"健康"}
           ],
          "status": 200
      }
  **/
  getDialDataType () {
    if (AppUtil.isMock) {
      return MockApiService.getDialDataTypeMock()
    }
    return AppUtil.post('/api/dial/func/category/list')
  },

  /*
  * 11.获取数据类型下的数据项
   POST /api/dial/dataOption/find
   Params: {
        "dataType": "GT01"
      }
   Result: {
          "message": "Ok",
          "result": [
              {"dataItem":0,"itemName":"实时步数","unit":"steps"},
              {"dataItem":4,"itemName":"距离","unit":"km"},
              {"dataItem":2,"itemName":"卡路里","unit":"kcal"},
              {"dataItem":7,"itemName":"心率","unit":"bpm"}
          ],
          "status": 200
      }
  **/
  getDialDataOption (params) {
    if (AppUtil.isMock) {
      return MockApiService.getDialDataOptionMock(params)
    }
    return AppUtil.post('/api/dial/func/queryByLastFrameVersion', params)
  },

  /*
  * 12.获取所有设备名称
   GET /api/device/model/get
   Params: 无
   Result: {
          "message": "OK",
          "result": [{"id":649,"name":"ID206","devices":[{}...]},
                     {"id":649,"name":"205U","devices":[{}...]},
                     {"id":649,"name":"GT01","devices":[{}...]}],
          "status": 200
      }
  **/
  getDialAllModel () {
    if (AppUtil.isMock) {
      return MockApiService.getDialAllModelMock()
    }
    return AppUtil.post('/api/device/base/list')
  },

  // /*
  // * 12.获取所有设备名称
  //  POST /api/dial/param/query
  //  Params: {
  //       "pageNum": 1,
  //       "pageSize": 10
  //     }
  //  Result: {
  //         "message": "OK",
  //         "result": [{"id":649,"name":"ID206","devices":[{}...]},
  //                    {"id":649,"name":"205U","devices":[{}...]},
  //                    {"id":649,"name":"GT01","devices":[{}...]}],
  //         "status": 200
  //     }
  // **/
  // getDialAllModel(params) {
  //     return AppUtil.POST("/api/dial/param/query",params,true)
  // },

  /*
  * 13.根据id获取项目
   POST /api/dial/getById
   Params: {
        "id": 1
      }
   Result: {
        "status": 200,
        "message": "Ok",
        "result": {
          "createdBy": null,
          "updatedBy": null,
          "createdAt": "2022-02-28 15:11:35",
          "updatedAt": "2022-02-28 15:11:35",
          "appId": null,
          "orgId": null,
          "id": null,
          "deviceId": null,
          "dialName": "LK表盘",
          "projectPackage": "{\"projectId\":0,\"dialName\":\"LK表盘\",\"author\":\"admin\",\"watchInfo\":{\"createdBy\":null,\"updatedBy\":null,\"createdAt\":\"2022-02-25 17:13:55\",\"updatedAt\":\"2022-02-25 17:13:55\",\"appId\":null,\"orgId\":null,\"id\":1,\"deviceId\":\"ID206\",\"imageUrl\":\"https://life-content.veryfitplus.com/device/159af2b2-33bf-47f2-b5ed-8e7f8ba32077.png\",\"resolutionRatioWide\":240,\"resolutionRatioHigh\":380,\"dialZipSize\":679,\"dialUnzipSize\":1480,\"allowAnimate\":true,\"fpsMax\":600,\"animateDurationMin\":30,\"animateDurationMax\":60,\"dialShape\":2,\"enabled\":true,\"deleted\":0,\"type\":null,\"resolutionRatio\":\"240*380\",\"dialSize\":\"679K/1480K\"},\"resSize\":8,\"hasError\":false,\"errors\":[]}",
          "sortNo": null
        }
      }
  **/
  getDialById (params) {
    if (AppUtil.isMock) {
      return MockApiService.getDialByIdMock(params)
    }
    return AppUtil.post('/api/dial/getById', params)
  },

  /*
  * 14.更新表盘项目工程文件
   POST /api/dial/update
   Params: {
        "id":156
        "deviceId": :"ID207",
        "dialName":"表盘设计1",
        "projectPackage":""
      }
   Result: {
          "message": "Ok",
          "result": null,
          "status": 200
      }
  **/
  dialUpdate (params) {
    if (AppUtil.isMock) {
      return MockApiService.dialUpdateMock()
    }
    return AppUtil.post('/api/dial/update', params, true)
  },

  /*
  * 15. Auth
   POST /userapi/public/account/login
   Params: {
        "username":156
        "password": :"ID207"
      }
   Result: {
          "message": "Ok",
          "result": "Bearer TOKEN",
          "status": 200
      }
  **/
  auth (params) {
    if (AppUtil.isMock) {
      return MockApiService.authMock().then(res => {
        if (res.success) {
          localStorage.setItem(AppUtil.authStroeKey, res.result)
        }
        return res
      })
    }
    return AppUtil.auth('/userapi/dial/public/account/login', params)
    // return AppUtil.auth('/userapi/dial/public/account/login/aa', params)
  },

  /*
  * 15.获取设备型号所支持的功能数据类型，用于进度和圆环
   POST /api/dial/func/queryByLastFrameVersion
   Params: {
        "deviceId": "ID207"
      }
   Result: {
          "message": "Ok",
          "result": [
              {"funcName":"step","funcCode":"步数数据"},
              {"funcName":"step","funcCode":"步数数据"},
              {"funcName":"calorie","funcCode":"卡路里数据"},
              {"funcName":"distance","funcCode":"距离数据"},
              {"funcName":"heartrate","funcCode":"心率数据"},
              {"funcName":"exercise","funcCode":"锻炼时长(GT01PRO)"},
              {"funcName":"active_time","funcCode":"锻炼时长(GT01PRO之前)"},
              {"funcName":"walk","funcCode":"走动时长(GT01PRO)"},
              {"funcName":"walk_time","funcCode":"走动时长(GT01PRO之前)"},
              {"funcName":"music","funcCode":"音乐"},
              {"funcName":"stress","funcCode":"压力"}
           ],
          "status": 200
      }
  **/
  getDialFuncDataType (params) {
    if (AppUtil.isMock) {
      return MockApiService.getDialFuncDataTypeMock()
    }
    return AppUtil.post('/api/dial/func/queryByLastFrameVersion', params)
  },

  /*
  * 16.获取设备型号所支持的功能数据类型，用于图形
   POST /api/dial/pointerFunction/find
   Params: {
        "deviceId": "ID207"
      }
   Result: {
          "message": "Ok",
          "result": [
              {"funcName":"step","funcCode":"步数数据"},
              {"funcName":"step","funcCode":"步数数据"},
              {"funcName":"calorie","funcCode":"卡路里数据"},
              {"funcName":"distance","funcCode":"距离数据"},
              {"funcName":"heartrate","funcCode":"心率数据"},
              {"funcName":"exercise","funcCode":"锻炼时长(GT01PRO)"},
              {"funcName":"active_time","funcCode":"锻炼时长(GT01PRO之前)"},
              {"funcName":"walk","funcCode":"走动时长(GT01PRO)"},
              {"funcName":"walk_time","funcCode":"走动时长(GT01PRO之前)"},
              {"funcName":"music","funcCode":"音乐"},
              {"funcName":"stress","funcCode":"压力"}
           ],
          "status": 200
      }
  **/
  getDialDataPointerFuncDataType (params) {
    if (AppUtil.isMock) {
      return MockApiService.getDialDataPointerFuncDataTypeMock()
    }
    return AppUtil.post('/api/dial/pointerFunction/find', params)
  },

  /*
 * 17. 获取用户信息
  get /api/dial/user/app/find
  Result: {
          "id": 1,
          "headUrl": "https://life-content.veryfitplus.com/device/c4681117-e4b9-4252-87ba-6e06c921722c.png", ##头像地址
          "username": "萨博", ##用户名称
          "account": "1350827738", ##登录账号
          "contactInfo": "13502445715", ##联系信息
          "remark": "嘻嘻", ##备注
          "enabled": true, ##是否可用
          "updatedAt": "2022-07-19 15:30:30",
          "updatedBy": 333262563133493248
     }
 **/
  getUserInfo (params) {
    if (AppUtil.isMock) {
      return MockApiService.getUserInfo()
    }
    return AppUtil.get('/api/dial/user/app/find', params)
  },

  /*
 * 18. 修改用户信息
  get /api/dial/user/app/update
  Params: {
        "headUrl": "",
        "username": "",
        "password": "",
      }
  Result: {
          "status": 200,
          "message": "Ok",
          "result": true
     }
 **/
  editUserInfo (params) {
    if (AppUtil.isMock) {
      return MockApiService.editUserInfoMock(params)
    }
    return AppUtil.post('/api/dial/user/app/update', params, true)
  },

  /*
 * 19. 上传png转成bmp
  post /api/picture/upload/convertBmp
  Params: {
        "file": 图片文件,
      }
  Result: 流文件  bmp格式
 **/
  uploadImageConvertBmp (params) {
    if (AppUtil.isMock) {
      return MockApiService.uploadImageConvertBmpMock(params)
    }
    return AppUtil.uploadFile('/api/picture/upload/convertBmp', params, true)
  },

  /*
* 19. 上传jpg转成yuv420 图像编码的jpg
post /api/picture/upload/convertBmp
Params: {
      "file": 图片文件,
    }
Result: 流文件  jpg格式
**/
  uploadImageConvertYuv420Jpg (params) {
    if (AppUtil.isMock) {
      return MockApiService.uploadImageConvertYuv420JpgMock(params)
    }
    return AppUtil.uploadFile('/api/picture/upload/convertYuv420', params, true)
  },

  /*
    * 19. 修改用户语言设置
    post /api/dial/user/update/language
    Params: {
      "id": 1,
      "language": "en"
     }
    Result: {
    "status": 200,
    "message": "Ok",
    "result": {
        "createdBy": 198467182986924032,
        "updatedBy": 198467182986924032,
        "createdAt": "2022-07-15 15:15:57",
        "updatedAt": "2022-07-15 16:08:51",
        "appId": null,
        "orgId": null,
        "id": 1,
        "headUrl": "https://life-content.veryfitplus.com/device/c4681117-e4b9-4252-87ba-6e06c921722c.png",
        "username": "萨博111",
        "account": "343754522",
        "password": "9626c7444717aab7a3bbdd509bcafa35a7491e9478d421b38e539a621f695edd",
        "salt": null,
        "contactInfo": "13502445715",
        "remark": "嘻嘻",
        "enabled": true,
        "language": "en"
    }
}
    **/
  updateLanguage (params) {
    if (AppUtil.isMock) {
      return MockApiService.updateLanguageMock(params)
    }
    return AppUtil.post('/api/dial/user/update/language', params, true)
  },

  /*
    * 19. 用户新增反馈意见
    post /api/dial/user/feedback/add
    Params: {
      "content": "",
      "status": "",
      "email": "",
     }
    Result: {
    "status": 200,
    "message": "Ok",
    "result": {
        "status": 200,
        "message": "Ok",
        "result": true
    }
}
    **/
  userAddFeedback (params) {
    if (AppUtil.isMock) {
      return MockApiService.userAddFeedbackMock(params)
    }
    return AppUtil.post('/api/dial/user/feedback/add', params, true)
  },

  //20.获取国家编码信息
  getCountryCode () {
    return AppUtil.post('/api/dial/sys/country/info/list')
  },

  //20.获取验证码
  getVerifyCodeApi (params) {
    return AppUtil.post('/messageapi/verify/create', params)
  },

  //21.用户注册
  userRegisterApi (params) {
    return AppUtil.post('/userapi/dial/public/account/reg', params, true)
  },

  //22.忘记密码重置密码
  forgetPassword (params) {
    return AppUtil.post('/userapi/dial/public/account/passwd/forget', params, true)
  },

  //23.获取系统所有字体
  getAllFonts (params) {
    // return AppUtil.post('/api/dial/getAvailableFontFamilyNames', params, true)
  },

  //24.表盘包上传
  uploadPackage (params) {
    return AppUtil.uploadFile('/api/dial/upload', params, true)
  },

  //25.表盘包下发
  sendPackage (params) {
    return AppUtil.uploadFile('/api/dial/sendPackage', params, true)
  },

  //26.根据设备型号获取表盘参数信息
  getDialInfo (params) {
    if (params && typeof params.deviceId === 'string') {
      params = { ...params, deviceId: params.deviceId.trim() }
    }
    if (AppUtil.isMock) {
      return MockApiService.getDialDeviceMock(params)
    }
    return AppUtil.post('/api/dial/param/find', params)
  },

  //27.获取天气列表
  getWeatherList (params) {
    if (AppUtil.isMock) {
      return MockApiService.getWeatherListMock()
    }
    return AppUtil.post('/api/dial/weather/queryByLastFrameVersion', params)
  },

  //28.获取控件列表
  getListGroupByCategory () {
    if (AppUtil.isMock) {
      return MockApiService.getListGroupByCategoryMock()
    }
    return AppUtil.get('/api/dial/control/listGroupByCategory')
  },

  //29.获取所有设备列表
  getDialAllDeviceList (params) {
    if (AppUtil.isMock) {
      return MockApiService.getDialAllDeviceListMock(params)
    }
    return AppUtil.post(`/api/dial/param/query?dialShape=${params.dialShape}&resolutionRatioHigh=${params.resolutionRatioHigh}&resolutionRatioWide=${params.resolutionRatioWide}`)
  },

  //30.获取所有天气列表
  getDialWeather (params) {
    if (AppUtil.isMock) {
      return MockApiService.getDialWeatherMock()
    }
    return AppUtil.post("/api/dial/weather/find", params, true)
  },

  //31.提测
  getDialSubmitTest (params) {
    return AppUtil.post("/api/face/test/add", params, true)
  },

  //32.获取所有项目列表（提测时所选择的项目列表）
  getAllSubmitTestProjectList (params) {
    return AppUtil.post("/api/face/test/project/list/all", params, true)
  },

  //33.获取思澈的文件SConscript（外层）
  getSConscriptOut () {
    return AppUtil.downFile(process.env.PUBLIC_PATH + "iwfres/dial/iwf/SConscript")
  },

  //33.获取思澈的文件SConscript（src目录下的）
  getSConscriptInner () {
    return AppUtil.downFile(process.env.PUBLIC_PATH + "iwfres/dial/iwf/src/SConscript")
  },

  //33.获取思澈的语言包文件
  getMultiLanguage () {
    return AppUtil.downFile(process.env.PUBLIC_PATH + "iwfres/dial/iwf/multi_language_table.xlsx")
  },

  //33.上传json文件并获取返回的c语言文件
  uploadJsonGetCFile (params) {
    return AppUtil.postAndHeader('/api/dial/freemarker/template/iwf', params, true)
  },

  //34.上传json文件并获取返回的c语言文件并存储记录
  uploadJsonGetCFileTwo (params) {
    return AppUtil.postAndHeader('/api/dial/freemarker/template/recode/iwf', params, true)
  },

  //35. 发起c语言文件编译请求
  compilationRequest (params) {
    return AppUtil.post("/api/dial/code/compile/setup", params, true)
  },

  //36. 设计器客户端 获取c语言文件编译结果
  queryCompilationResult (params) {
    return AppUtil.get("/api/dial/code/compile/getNewest", params)
  },

  //37.通用的下载文件
  downFile (url) {
    return AppUtil.downFile(url);
  },

  //38.获取作者列表（提测时所选择的作者列表）
  getAuthorList (params) {
    return AppUtil.get("/api/dial/user/queryAll", params, true)
  },

  //39.获取项目列表（提测时所选择的项目列表）
  getProjectMineList (params) {
    return AppUtil.post("/api/face/test/project/list/mine", params, true)
  },

  //40.获取上一次的提测记录
   getTestHistory (params) {
    return AppUtil.post(`/api/face/test/find?faceId=${params.faceId}`)
  },

  //41.图片上传
  uploadImage (params) {
    return AppUtil.uploadFile('/api/dial/image/upload', params, true)
  },







   //以下为veryFit控制台的接口

  //  获取veryFit控制台 token
   getVeryFitToken (params) {
    return AppUtil.post('/userapi/public/account/login', params, false,'/consolApiPrefix')
  },

  uploadImgApi (params) {
    return AppUtil.uploadFile('/api/image/device/upload', params, true,'/consolApiPrefix')
  },

  // 通用上传
  uploadGeneralImgApi (params,type) {
    let url = type?`/api/image/${type}/oss/upload`:'/api/image/device/upload';
    return AppUtil.uploadFile('url', params, true,'/consolApiPrefix')
  },

  // APP语言代码 列表 - 不分页
  allAppCodeListApi (params) {
    return AppUtil.post(`/api/lang/code/list`, params, false,'/consolApiPrefix')
  },
  
  // 根据appId筛选设备型号
  appIdToDeviceModels (params) {
    return AppUtil.get(`/api/device/model/get`, params, false,'/consolApiPrefix')
  },

  // 表盘分类 - 查询所有一级分类
  getClassifyByLevel (params) {
    return AppUtil.post(`/api/face/category/getCategoriesByLevel`, params, false,'/consolApiPrefix')
  },

  // 表盘资源 - 根据多个分类等级查询表盘所有分类 
  getCategoriesByLevel (params) {
    return AppUtil.post(`/api/face/category/getCategoriesByLevel/v2`, params, true,'/consolApiPrefix')
  },

  // 表盘标签 查询 不分页
  dialLabelList (params) {
    return AppUtil.post(`/api/dial/tag/list`, params, false,'/consolApiPrefix')
  },

  // 价格表列表不分页
  allPriceList (params) {
    return AppUtil.post(`/api/pay/priceList/list`, params, false,'/consolApiPrefix')
  },

  // 价格表详情
  priceListDetail (params) {
    return AppUtil.post(`/api/pay/priceList/find`, params, false,'/consolApiPrefix')
  },

  // 表盘资源新增或编辑
  dialResourceAddOrEdit (params) {
    let url = '';
    if (params.otaFaceId) {
      url =`/api/ota/face/dial/update`;
    }else{
      url = `/api/ota/face/dial/add`;
    }
    params.id = params.otaFaceId;
    return AppUtil.post(url, params, true,'/consolApiPrefix')
  },

  // 表盘资源详情
  dialResourceFind (params) {
    return AppUtil.post(`/api/ota/face/find`, params, false,'/consolApiPrefix')
  },






}

export default ApiService;



// WEBPACK FOOTER //
// ./src/service/ApiService.js