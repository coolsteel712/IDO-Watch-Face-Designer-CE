import AppUtil from '../utils/AppUtil';
import ImageUtil from '../utils/ImageUtil';

/*
* 模拟数据服务类
* Author：LK
* **/
const MockApiService = {

  editUserInfoMock() {
    return AppUtil.mockData(true)
  },
  updateLanguageMock(params) {
    localStorage.setItem('language', params.language)
    return AppUtil.mockData(true)
  },
  userAddFeedbackMock() {
    return AppUtil.mockData(true)
  },
  uploadImageConvertBmpMock(formData) {
    const file = formData.get('file')
    if (!file) {
      return Promise.reject(new Error('No image file was provided for BMP conversion'))
    }
    return ImageUtil.imageFileToBmpBlob(file).then(blob => ({ _bodyBlob: blob }))
  },
  uploadImageConvertYuv420JpgMock(formData) {
    const file = formData.get('file')
    if (!file) {
      return Promise.reject(new Error('No image file was provided for JPEG conversion'))
    }
    return Promise.resolve({ _bodyBlob: file })
  },
  getListGroupByCategoryMock() {
    return AppUtil.mockData([
      {
        key: "asideMenu.shijian",
        controls: [
          { code: "scale", key: "asideMenu.biaopankedu" },
          { code: "pointer", key: "asideMenu.biaopanzhizhen" },
          { code: "clock", key: "asideMenu.shuzishizhong" },
          { code: "date", key: "asideMenu.riqi" }
        ]
      },
      {
        key: "asideMenu.shuju",
        controls: [
          { code: "data", key: "asideMenu.shuzi" },
          { code: "dataPointer", key: "asideMenu.tuxing" }
        ]
      },
      {
        key: "asideMenu.jindu",
        controls: [
          { code: "ring", key: "asideMenu.huanxingjindu" },
          { code: "progressbar", key: "asideMenu.xianxingjindu" },
          { code: "customProgress", key: "asideMenu.zidingyijindu" }
        ]
      },
      {
        key: "asideMenu.yingyong",
        controls: [
          { code: "anima", key: "asideMenu.donghua" },
          { code: "ring3", key: "asideMenu.sanhuan" },
          { code: "status", key: "asideMenu.biaopzhuangtai" },
          { code: "image", key: "asideMenu.tuxiang" },
          { code: "shortcut", key: "asideMenu.kuaijiejian" },
          { code: "weather", key: "asideMenu.tianqi" }
        ]
      }
    ])
  },
  getDialWeatherMock() {
    return AppUtil.mockData([])
  },
  getWeatherListMock() {
    return AppUtil.mockData({
      items: [
        { weatherName: "Sunny", weatherCode: "sunny" },
        { weatherName: "Cloudy", weatherCode: "cloudy" },
        { weatherName: "Rain", weatherCode: "rain" },
        { weatherName: "Snow", weatherCode: "snow" },
        { weatherName: "Wind", weatherCode: "wind" }
      ]
    })
  },
  getDialAllDeviceListMock() {
    return AppUtil.mockData({
      items: [
        {
          deviceId: "ID206",
          firmwareId: 121,
          firmwareName: "379",
          resolutionRatioWide: 240,
          resolutionRatioHigh: 280,
          dialShape: 2
        },
        {
          deviceId: "IDW20",
          firmwareId: 121,
          firmwareName: "840",
          resolutionRatioWide: 320,
          resolutionRatioHigh: 385,
          dialShape: 2
        },
        {
          deviceId: "ID207",
          firmwareId: 655,
          firmwareName: "419",
          resolutionRatioWide: 240,
          resolutionRatioHigh: 280,
          dialShape: 2
        },
        {
          deviceId: "GT02",
          firmwareId: 704,
          firmwareName: "440",
          resolutionRatioWide: 360,
          resolutionRatioHigh: 360,
          dialShape: 1
        }
      ]
    })
  },
  getDialDataTypeMock() {
    return AppUtil.mockData([
      {
        "dataType": 0,
        "id": 0,
        "name": "Weather"
      },
      {
        "dataType": 2,
        "id": 2,
        "name": "Health"
      },
      {
        "dataType": 1,
        "id": 1,
        "name": "Sport"
      },
      {
        "dataType": 9,
        "id": 9,
        "name": "Other"
      }
    ])
  },
  getDialDataOptionMock(params) {
    const optionsByCategory = {
      0: [
        { funcName: "Weather", funcCode: "weather" },
        { funcName: "Temperature", funcCode: "temprature", unit: "℃", defaultValue: 30 },
        { funcName: "Humidity", funcCode: "humidity", unit: "%" },
        { funcName: "Minimum temperature", funcCode: "min_temp", unit: "℃" },
        { funcName: "Maximum temperature", funcCode: "max_temp", unit: "℃" }
      ],
      1: [
        {
          funcName: "Steps",
          funcCode: "step",
          unit: "steps",
          defaultValue: 99999
        },
        {
          funcName: "Distance",
          funcCode: "distance",
          unit: "km",
          defaultValue: 99.99
        },
        {
          funcName: "Calories",
          funcCode: "calorie",
          unit: "kcal",
          defaultValue: 9999
        },
        {
          funcName: "Exercise duration",
          funcCode: "exercise",
          unit: "min",
          defaultValue: 999
        }
      ],
      2: [
        {
          funcName: "Heart rate",
          funcCode: "heartrate",
          unit: "bpm",
          defaultValue: 220
        },
        {
          funcName: "Blood oxygen",
          funcCode: "blood_oxygen",
          unit: "%"
        },
        {
          funcName: "Stress",
          funcCode: "stress"
        }
      ],
      9: [
        {
          funcName: "Battery",
          funcCode: "battery",
          unit: "%",
          defaultValue: 100
        }
      ]
    }
    const categoryId = params && params.funcCategoryId !== undefined
      ? params.funcCategoryId
      : params && params.dataType
    const items = categoryId === undefined || categoryId === null || categoryId === ""
      ? Object.keys(optionsByCategory).reduce((allItems, key) => allItems.concat(optionsByCategory[key]), [])
      : optionsByCategory[categoryId] || []
    return AppUtil.mockData({ items })
  },
  getDialFunctionMock() {
    return AppUtil.mockData([
      { 'funcName': '健康数据', 'funcCode': 'health' },
      { 'funcName': '运动', 'funcCode': 'sport' },
      { 'funcName': '心率', 'funcCode': 'heartrate' },
      { 'funcName': '压力', 'funcCode': 'stress' },
      { 'funcName': '血氧', 'funcCode': 'oxygen' },
      { 'funcName': '呼吸', 'funcCode': 'breathe' },
      { 'funcName': '天气', 'funcCode': 'weather' },
      { 'funcName': '秒表', 'funcCode': 'chronograph' },
      { 'funcName': '计时器', 'funcCode': 'timer' },
      { 'funcName': '音乐', 'funcCode': 'music' },
      { 'funcName': '闹钟', 'funcCode': 'clock' },
      { 'funcName': '指南针', 'funcCode': 'compass' },
      { 'funcName': '气压表', 'funcCode': 'barometer' },
      { 'funcName': '语音', 'funcCode': 'alexa' },
      { 'funcName': '蓝牙通话', 'funcCode': 'bt_call' },
      { 'funcName': '联系人', 'funcCode': 'contacts' },
      { 'funcName': '噪声', 'funcCode': 'noise' },
      { 'funcName': '快速拨号', 'funcCode': 'speed_dial' },
      { 'funcName': '女性健康（GT01PRO项目使用）', 'funcCode': 'liv' },
      { 'funcName': '女性健康（GT01PRO以前项目使用）', 'funcCode': 'LIV' },
      { 'funcName': '睡眠', 'funcCode': 'sleep' },
      { 'funcName': '相机', 'funcCode': 'camera' },
      { 'funcName': '世界时间', 'funcCode': 'UT' },
      { 'funcName': '通话记录', 'funcCode': 'call_logs' },
      { 'funcName': '日程', 'funcCode': 'schedule' },
      { 'funcName': '手电筒', 'funcCode': 'light' },
      { 'funcName': '温度', 'funcCode': 'temprature ' },
      { 'funcName': '电话列表', 'funcCode': 'call_list' },
      { 'funcName': '卡路里', 'funcCode': 'calorie' },
      { 'funcName': '锻炼', 'funcCode': 'exercise' },
      { 'funcName': '走路', 'funcCode': 'walk' }
    ])
  },
  getDialFuncDataTypeMock() {
    return AppUtil.mockData([
      { 'funcName': 'step', 'funcCode': '步数数据' },
      { 'funcName': 'calorie', 'funcCode': '卡路里数据' },
      { 'funcName': 'distance', 'funcCode': '距离数据' },
      { 'funcName': 'heartrate', 'funcCode': '心率数据' },
      { 'funcName': 'exercise', 'funcCode': '锻炼时长' },
      { 'funcName': 'active_time', 'funcCode': '锻炼时长(GT01PRO之前)' },
      { 'funcName': 'walk', 'funcCode': '走动时长' },
      { 'funcName': 'walk_time', 'funcCode': '走动时长(GT01PRO之前)' },
      { 'funcName': 'music', 'funcCode': '音乐' },
      { 'funcName': 'stress', 'funcCode': '压力' }
    ])
  },
  getDialDataPointerFuncDataTypeMock() {
    return AppUtil.mockData([
      { 'funcName': 'step', 'funcCode': '步数数据' },
      { 'funcName': 'calorie', 'funcCode': '卡路里数据' },
      { 'funcName': 'distance', 'funcCode': '距离数据' },
      { 'funcName': 'heartrate', 'funcCode': '心率数据' },
      { 'funcName': 'exercise', 'funcCode': '锻炼时长' },
      { 'funcName': 'active_time', 'funcCode': '锻炼时长(GT01PRO之前)' },
      { 'funcName': 'walk', 'funcCode': '走动时长' },
      { 'funcName': 'walk_time', 'funcCode': '走动时长(GT01PRO之前)' },
      { 'funcName': 'music', 'funcCode': '音乐' },
      { 'funcName': 'stress', 'funcCode': '压力' }
    ])
  },
  getDialColorsMock() {
    return AppUtil.mockData([])
    // [
    // '0x7F7F7F','0xF59A23','0xFFFFFF','0xa5ee6a','0x3c59f8','0xf32b67','0x8209a2','0x9f9e9e','0x1a651f','0xffe21b','0x720808','0x3d3d3d','0x054101','0x7e6d00'
    // ]
  },
  getDialDeviceMock(params) {
    let data = {}
    if (params.deviceId === "ID206") {
      data = {
        "id": 781584,
        "deviceId": "ID206",
        "imageUrl": "https://life-content.veryfitplus.com/dial/8da41101-5ad7-4da2-8a35-43d3600614ae.png",
        "resolutionRatioWide": 240,
        "resolutionRatioHigh": 280,
        "dialZipSize": 5000,
        "dialUnzipSize": 2000,
        "allowAnimate": false,
        "fpsMax": 24,
        "animateDurationMin": 48,
        "animateDurationMax": null,
        "dialShape": 2,
        "previewScale": 100,
        "borderRadian": 42,
        "projectType": 1,
        "enabled": true,
        "deleted": false,
        "type": null,
        "resolutionRatio": "240*280",
        "dialSize": "5000K/2000K",
        "createAt": null,
        "updatedAt": "2022-04-25 15:34:57",
        "createdBy": null,
        "updatedBy": null
      }
    }
    if (params.deviceId === "IDW13") {
      data = {
  "id": 781626,
  "deviceId": "IDW13",
  "imageUrl": "https://life-content.idoocloud.com/dial/262d01d6-7e35-45e1-8801-e26141c8829c.png",
  "resolutionRatioWide": 240,
  "resolutionRatioHigh": 284,
  "dialZipSize": 1000,
  "dialUnzipSize": 1000,
  "allowAnimate": true,
  "fpsMax": 10,
  "animateDurationMin": 0,
  "animateDurationMax": 3000,
  "dialShape": 2,
  "previewScale": 100,
  "borderRadian": 46,
  "projectType": 1,
  "enabled": true,
  "deleted": false,
  "isLvgl": false,
  "imageFormat": 133,
  "compressionMethod": 0,
  "tileW": 0,
  "tileH": 0,
  "supportDouiv6AnimaFastlz": false,
  "supportDecodeJpg": true,
  "supportArgb6666": true,
  "supportFirmwareCompressionMethod": true,
  "encodeWidthEvenAlign": false,
  "sifliNeed8kAlignment": false,
  "type": 1,
  "resolutionRatio": "240*284",
  "dialSize": null,
  "createAt": null,
  "updatedAt": "2023-08-03 11:57:47",
  "createdBy": null,
  "updatedBy": null
}
    }
    if (params.deviceId === "IDW20") {
      data = {
   "id":781649,
   "deviceId":"IDW20",
   "imageUrl":null,
   "resolutionRatioWide":320,
   "resolutionRatioHigh":385,
   "dialZipSize":10000,
   "dialUnzipSize":10000,
   "allowAnimate":true,
   "fpsMax":32,
   "animateDurationMin":1,
   "animateDurationMax":12,
   "dialShape":2,
   "previewScale":100,
   "borderRadian":76,
   "projectType":1,
   "enabled":true,
   "deleted":false,
   "isLvgl":false,
   "imageFormat":133,
   "compressionMethod":0,
   "tileW":0,
   "tileH":0,
   "supportDouiv6AnimaFastlz":false,
   "supportDecodeJpg":true,
   "supportArgb6666":true,
   "supportFirmwareCompressionMethod":true,
   "encodeWidthEvenAlign":false,
   "sifliNeed8kAlignment":false,
   "type":1,
   "resolutionRatio":"320*385",
   "dialSize":null,
   "createAt":null,
   "updatedAt":"2025-06-26 17:47:25",
   "createdBy":null,
   "updatedBy":null
}
    

    }
    if (params.deviceId === "ID207") {
      data = {
        "id": 781604,
        "deviceId": "ID207",
        "imageUrl": "https://life-content.veryfitplus.com/dial/355f1d61-285b-4308-b84e-90677579141d.png",
        "resolutionRatioWide": 240,
        "resolutionRatioHigh": 280,
        "dialZipSize": 500,
        "dialUnzipSize": 1000,
        "allowAnimate": true,
        "fpsMax": 10,
        "animateDurationMin": 0,
        "animateDurationMax": 60,
        "dialShape": 2,
        "previewScale": 80,
        "borderRadian": 42,
        "projectType": 2,
        "enabled": true,
        "deleted": false,
        "type": null,
        "resolutionRatio": "240*280",
        "dialSize": "500K/1000K",
        "createAt": null,
        "updatedAt": "2022-04-25 15:16:50",
        "createdBy": null,
        "updatedBy": null
      }
    }
    if (params.deviceId === "ID217") {
      data = {
        "id": 781587,
        "deviceId": "ID217",
        "imageUrl": "https://life-content.veryfitplus.com/device/2448d92f-4943-4db9-9633-317a1a99bc8c.png",
        "resolutionRatioWide": 240,
        "resolutionRatioHigh": 240,
        "dialZipSize": 800,
        "dialUnzipSize": 500,
        "allowAnimate": false,
        "fpsMax": null,
        "animateDurationMin": null,
        "animateDurationMax": null,
        "dialShape": null,
        "previewScale": null,
        "borderRadian": null,
        "projectType": null,
        "enabled": true,
        "deleted": true,
        "type": null,
        "resolutionRatio": "240*240",
        "dialSize": "800K/500K",
        "createAt": null,
        "updatedAt": "2022-03-08 10:21:34",
        "createdBy": null,
        "updatedBy": null
      }
    }
    if (params.deviceId === "ID217G") {
      data = {
        "id": 781585,
        "deviceId": "ID217G",
        "imageUrl": "https://life-content.veryfitplus.com/device/f2fb358b-facb-42ef-9fd7-64357bd04f76.png",
        "resolutionRatioWide": 240,
        "resolutionRatioHigh": 240,
        "dialZipSize": 800,
        "dialUnzipSize": 500,
        "allowAnimate": true,
        "fpsMax": 10,
        "animateDurationMin": 1,
        "animateDurationMax": 2,
        "dialShape": 1,
        "previewScale": null,
        "borderRadian": 0,
        "projectType": 1,
        "enabled": true,
        "deleted": false,
        "type": null,
        "resolutionRatio": "240*240",
        "dialSize": "800K/500K",
        "createAt": null,
        "updatedAt": "2022-03-11 18:22:28",
        "createdBy": null,
        "updatedBy": null
      }
    }
    if (params.deviceId === "GT01") {
      data = {
        "id": 781605,
        "deviceId": "GT01",
        "imageUrl": "https://life-content.veryfitplus.com/dial/24494560-6527-4d5d-befc-ee40083ada54.png",
        "resolutionRatioWide": 320,
        "resolutionRatioHigh": 360,
        "dialZipSize": 500,
        "dialUnzipSize": 1000,
        "allowAnimate": true,
        "fpsMax": 10,
        "animateDurationMin": 0,
        "animateDurationMax": 60,
        "dialShape": 2,
        "previewScale": 70,
        "borderRadian": 36,
        "projectType": 1,
        "enabled": true,
        "deleted": false,
        "type": null,
        "resolutionRatio": "320*360",
        "dialSize": "500K/1000K",
        "createAt": null,
        "updatedAt": "2022-04-26 16:22:45",
        "createdBy": null,
        "updatedBy": null
      }
    }
    if (params.deviceId === "GT02") {
      data = {
        "id": 781600,
        "deviceId": "GT02",
        "imageUrl": "https://life-content.veryfitplus.com/dial/7d726f6d-91a4-41f0-8eae-aa5cc58d94c5.png",
        "resolutionRatioWide": 360,
        "resolutionRatioHigh": 360,
        "dialZipSize": 800,
        "dialUnzipSize": 900,
        "allowAnimate": true,
        "fpsMax": 1,
        "animateDurationMin": 1,
        "animateDurationMax": 6,
        "dialShape": 1,
        "previewScale": 80,
        "borderRadian": 0,
        "projectType": 1,
        "enabled": true,
        "deleted": false,
        "type": null,
        "resolutionRatio": "360*360",
        "dialSize": "800K/900K",
        "createAt": null,
        "updatedAt": "2022-04-25 17:25:26",
        "createdBy": null,
        "updatedBy": null
      }
    }
    return AppUtil.mockData(data)
  },

  getDialIconMock() {
    return AppUtil.mockData([
      {
        "iconType": "其他",
        "images": [
          {
            "fileName": "倒计时",
            "url": [
              "https://life-content.veryfitplus.com/device/07d80cc1-8cda-4c31-808d-4bc5ba7bd5ff.png"
            ]
          },
          {
            "fileName": "电话",
            "url": [
              "https://life-content.veryfitplus.com/device/a085e371-4405-434a-80d0-6b4e233e952c.png"
            ]
          },
          {
            "fileName": "呼吸训练",
            "url": [
              "https://life-content.veryfitplus.com/device/9e37f796-8538-4efd-8af6-f3f43cdd4d5b.png"
            ]
          },
          {
            "fileName": "闹钟",
            "url": [
              "https://life-content.veryfitplus.com/device/b57eab0d-f4d3-477b-9a7f-a7a93eee983c.png"
            ]
          },
          {
            "fileName": "三环运动",
            "url": [
              "https://life-content.veryfitplus.com/device/a82877b8-7dbd-428e-a66d-e0d1c2be1502.png"
            ]
          },
          {
            "fileName": "世界时钟",
            "url": [
              "https://life-content.veryfitplus.com/device/976adac7-bd56-4927-bd6f-c0de18e4fc5f.png"
            ]
          },
          {
            "fileName": "睡眠",
            "url": [
              "https://life-content.veryfitplus.com/device/46b71262-66f9-494f-bad0-d33459f6c047.png"
            ]
          },
          {
            "fileName": "压力",
            "url": [
              "https://life-content.veryfitplus.com/device/7ee46ce1-b452-4348-ab31-a49442717ceb.png"
            ]
          },
          {
            "fileName": "音乐",
            "url": [
              "https://life-content.veryfitplus.com/device/c1e6ed10-2058-44e5-a61c-20234baefab4.png"
            ]
          },
          {
            "fileName": "Alexa",
            "url": [
              "https://life-content.veryfitplus.com/device/97ec3e96-b6b5-4a70-ab23-b9321df1a381.png"
            ]
          },
          {
            "fileName": "4898987978",
            "url": [
              "https://life-content.veryfitplus.com/dial/9c259284-1f1f-42af-afe9-dadd091586a6.png"
            ]
          }
        ]
      }
    ])
  },


  getDialScaleMock(params) {
    let data = []
    if (params.deviceId === "ID206" || params.deviceId === "ID207" || params.deviceId === "ID217") {
      data = [
        {
          "fileName": "样式一",
          "url": "https://life-content.veryfitplus.com/dial/c4add0ed-5187-45cd-9f3e-a46bc953e6be.png"
        },
        {
          "fileName": "样式三",
          "url": "https://life-content.veryfitplus.com/dial/b03d859c-0277-4021-a54d-5b4408eeb405.png"
        },
        {
          "fileName": "样式二",
          "url": "https://life-content.veryfitplus.com/dial/9a8e2e2f-4d16-46b1-802c-099b15b98a3d.png"
        },
        {
          "fileName": "样式四",
          "url": "https://life-content.veryfitplus.com/dial/2a0ee0b6-a09f-48af-9e36-2f1d19536038.png"
        }
      ]
    }
    if (params.deviceId === "GT217G") {
      data = [
        {
          "fileName": "样式一",
          "url": "https://life-content.veryfitplus.com/dial/5140ca8a-d45b-4b3b-8921-36067dd57655.png"
        },
        {
          "fileName": "样式二",
          "url": "https://life-content.veryfitplus.com/dial/d3e0c27e-b5fe-494a-88e5-1fafedf9fa71.png"
        },
        {
          "fileName": "样式五",
          "url": "https://life-content.veryfitplus.com/dial/37d1dc5e-9e15-44cf-9a5c-426026550fef.png"
        },
        {
          "fileName": "样式六",
          "url": "https://life-content.veryfitplus.com/dial/18054319-cf98-4698-a8d3-3bfc7a836dcb.png"
        },
        {
          "fileName": "样式四",
          "url": "https://life-content.veryfitplus.com/dial/3d35e9f8-dd73-4877-a5d5-72208dcc331b.png"
        }
      ]
    }
    if (params.deviceId === "GT01") {
      data = [
        {
          "fileName": "111121212121212121212121212121",
          "url": "https://life-content.veryfitplus.com/dial/47280bcb-afc1-42d7-aea4-bd641bb5f528.png"
        },
        {
          "fileName": "2",
          "url": "https://life-content.veryfitplus.com/dial/d1c5d414-7c4c-43da-8209-c94082803919.png"
        },
        {
          "fileName": "3",
          "url": "https://life-content.veryfitplus.com/dial/5c1723b8-5170-470b-9c1f-5e7b2d3601f6.png"
        },
        {
          "fileName": "fang",
          "url": "https://life-content.veryfitplus.com/dial/7c404b7d-6c88-4c15-8dc0-fd81e563ca8e.png"
        },
        {
          "fileName": "kedu",
          "url": "https://life-content.veryfitplus.com/dial/91956c8d-9819-40cf-a644-93267b421580.png"
        }
      ]
    }
    if (params.deviceId === "GT02") {
      data = []
    }

    return AppUtil.mockData(data)
  },


  getDialWatchbandMock(params) {
    let data = []
    if (params.deviceId === "ID206" || params.deviceId === "ID207") {
      data = [
        {
          "fileName": "样式一",
          "url": "https://life-content.veryfitplus.com/dial/83fb3b43-1175-4cec-b935-a393eb9cb46a.png"
        }
      ]
    }
    if (params.deviceId === "ID217G" || params.deviceId === "ID217") {
      data = [
        {
          "fileName": "上传失败",
          "url": "https://life-content.veryfitplus.com/dial/5c2082b2-232b-42e1-be35-7793f17e2961.png"
        },
        {
          "fileName": "样式一",
          "url": "https://life-content.veryfitplus.com/device/3b77f92c-677e-40b2-ac45-7cfdf90cc80b.png"
        }
      ]
    }
    if (params.deviceId === "GT01") {
      data = [
        {
          "fileName": "调试好的",
          "url": "https://life-content.veryfitplus.com/dial/b3c0ae0a-df69-409c-a4d4-04231c297e16.png"
        }
      ]
    }
    if (params.deviceId === "GT02") {
      data = [
        {
          "fileName": "调试好的",
          "url": "https://life-content.veryfitplus.com/dial/8a93c4a5-40bb-405b-8641-be4d7e4afd7d.png"
        }
      ]
    }
    return AppUtil.mockData(data)
  },

  getDialPointerMock(params) {
    let data = []
    if (params.deviceId === "ID206") {
      if (params.pointerType == 1) {
        data = [
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/953b74b7-5dcb-4c13-a877-28cfdfb918ba.png",
                "fileName": "watch_hand_h.png"
              }
            ],
            "pointerName": "样式一"
          },
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/1a5234b6-acec-459f-86d2-5b797aa08cc0.png",
                "fileName": "watch_hand_h.png"
              }
            ],
            "pointerName": "样式二"
          },
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/e5c84ab4-aa9e-4eef-a832-428f2ff2f1b0.png",
                "fileName": "watch_hand_h.png"
              }
            ],
            "pointerName": "样式三"
          }
        ]
      }
      if (params.pointerType == 2) {
        data = [
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/e875e3b9-07e3-48e2-8599-158bd3e39d26.png",
                "fileName": "watch_hand_m.png"
              }
            ],
            "pointerName": "样式一"
          },
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/9d0369d5-2f0e-4a32-9f4b-4949a54814fe.png",
                "fileName": "watch_hand_m.png"
              }
            ],
            "pointerName": "样式二"
          },
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/689cfa3a-8113-4c17-a079-e4daed29b0a1.png",
                "fileName": "watch_hand_m.png"
              }
            ],
            "pointerName": "样式三"
          }
        ]
      }
      if (params.pointerType == 3) {
        data = [
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/da5eb57b-417c-4006-990b-631fd8bab394.png",
                "fileName": "watch_hand_s.png"
              }
            ],
            "pointerName": "样式一"
          },
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/31daddbd-d89e-469b-bb45-2d9c78378371.png",
                "fileName": "watch_hand_s.png"
              }
            ],
            "pointerName": "样式二"
          },
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/71540ee6-0e61-4e7a-81b8-272e621b8f16.png",
                "fileName": "watch_hand_s.png"
              }
            ],
            "pointerName": "样式三"
          }
        ]
      }
    }
    if (params.deviceId === "IDW13") {
      if (params.pointerType == 1) {
        data = [
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/953b74b7-5dcb-4c13-a877-28cfdfb918ba.png",
                "fileName": "watch_hand_h.png"
              }
            ],
            "pointerName": "样式一"
          },
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/1a5234b6-acec-459f-86d2-5b797aa08cc0.png",
                "fileName": "watch_hand_h.png"
              }
            ],
            "pointerName": "样式二"
          },
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/e5c84ab4-aa9e-4eef-a832-428f2ff2f1b0.png",
                "fileName": "watch_hand_h.png"
              }
            ],
            "pointerName": "样式三"
          }
        ]
      }
      if (params.pointerType == 2) {
        data = [
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/e875e3b9-07e3-48e2-8599-158bd3e39d26.png",
                "fileName": "watch_hand_m.png"
              }
            ],
            "pointerName": "样式一"
          },
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/9d0369d5-2f0e-4a32-9f4b-4949a54814fe.png",
                "fileName": "watch_hand_m.png"
              }
            ],
            "pointerName": "样式二"
          },
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/689cfa3a-8113-4c17-a079-e4daed29b0a1.png",
                "fileName": "watch_hand_m.png"
              }
            ],
            "pointerName": "样式三"
          }
        ]
      }
      if (params.pointerType == 3) {
        data = [
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/da5eb57b-417c-4006-990b-631fd8bab394.png",
                "fileName": "watch_hand_s.png"
              }
            ],
            "pointerName": "样式一"
          },
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/31daddbd-d89e-469b-bb45-2d9c78378371.png",
                "fileName": "watch_hand_s.png"
              }
            ],
            "pointerName": "样式二"
          },
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/71540ee6-0e61-4e7a-81b8-272e621b8f16.png",
                "fileName": "watch_hand_s.png"
              }
            ],
            "pointerName": "样式三"
          }
        ]
      }
    }
    if (params.deviceId === "IDW20") {
      if (params.pointerType == 1) {
        data = [
          {
            "images": [
              {
                "url": process.env.PUBLIC_PATH + "watchPointerIDWxx/idw20H.png",
                "fileName": "watch_hand_h.png"
              }
            ],
            "pointerName": "样式一"
          },
        ]
      }
      if (params.pointerType == 2) {
        data = [
          {
            "images": [
              {
                "url": process.env.PUBLIC_PATH + "watchPointerIDWxx/idw20M.png",
                "fileName": "watch_hand_m.png"
              }
            ],
            "pointerName": "样式一"
          },
        ]
      }
      if (params.pointerType == 3) {
        data = [
          {
            "images": [
              {
                "url": process.env.PUBLIC_PATH + "watchPointerIDWxx/idw20S.png",
                "fileName": "watch_hand_s.png"
              }
            ],
            "pointerName": "样式一"
          }
        ]
      }
    }
    if (params.deviceId === "ID207") {
      if (params.pointerType == 1) {
        data = [
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/9511529f-b054-43b0-a272-f42133df6be4.png",
                "fileName": "0_9_120.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/20507b2e-d5e5-47e0-9d07-87992ece8734.png",
                "fileName": "1_10_121.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/ab03c662-ca5d-4772-9e54-2f1d97483ec8.png",
                "fileName": "2_11_120.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/7f35363a-f4df-4d57-9ceb-e12dc50500d6.png",
                "fileName": "3_11_117.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/ed7baf89-4762-4f10-8878-64ca24a8960e.png",
                "fileName": "4_12_115.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/cccbc08c-8554-44f7-b00b-f24766a8a99f.png",
                "fileName": "5_12_108.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/06e4956c-9d81-47b0-a6c5-aa2ae3db284e.png",
                "fileName": "6_12_104.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/8f852486-b298-418d-9afa-8887f21b0d61.png",
                "fileName": "7_12_96.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/870c9ca4-b3e6-47df-9aad-96d2d6aae87d.png",
                "fileName": "8_12_88.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/0598d889-7f1d-485c-a224-c49a97a22093.png",
                "fileName": "9_12_78.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/786ecc8a-72da-4c48-b231-3b61942abc9d.png",
                "fileName": "10_12_68.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/73a3172f-7c4d-4e7f-8dec-154e5235c4aa.png",
                "fileName": "11_11_58.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/9b77840e-19ae-4ef4-befd-0df741cea0e8.png",
                "fileName": "12_11_47.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/8df8df8b-13c2-40e2-9a6e-fb14e6bbf470.png",
                "fileName": "13_10_35.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/ef44e34e-743e-4f74-a93c-cdeb2f0e1876.png",
                "fileName": "14_9_22.png"
              }
            ],
            "pointerName": "样式一"
          }
        ]
      }
      if (params.pointerType == 2) {
        data = [
          {
            "images": [
              {
                "url": "https://life-content.veryfitplus.com/dial/03c34ff5-28a2-4451-a4df-4292a28a2b7b.png",
                "fileName": "0_9_120.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/b586f2a9-894d-49e1-9669-ea8804e7cce7.png",
                "fileName": "1_10_121.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/39402e76-dcc1-4cc1-ba09-f98aaaa5d803.png",
                "fileName": "2_11_120.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/dfd706fd-72b3-49bb-97f4-fb599594c956.png",
                "fileName": "3_11_117.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/c1315be2-8b7a-4eab-a53f-b1ed3d0f5b66.png",
                "fileName": "4_12_115.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/e7aec0ca-d8a8-4db1-9f2e-3a75c592e2f1.png",
                "fileName": "5_12_108.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/23282294-695e-4e6c-a633-4d27f15d8246.png",
                "fileName": "6_12_104.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/22b98a30-305f-4577-9e0d-b158230d4f11.png",
                "fileName": "7_12_96.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/258902c8-b483-4131-b831-0b8c885c87ca.png",
                "fileName": "8_12_88.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/baa2d4bc-b172-4ea8-be27-f3e1bfdc3dc5.png",
                "fileName": "9_12_78.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/03269f48-9037-49f3-8a8c-f74dd2c11a36.png",
                "fileName": "10_12_68.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/b3eb7713-fdc8-4d93-b57d-9f09c2c6fb82.png",
                "fileName": "11_11_58.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/6fb0a220-8832-4aa9-9314-aea452a1c347.png",
                "fileName": "12_11_47.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/3797023a-ba21-4b04-b25a-d387d6082f4a.png",
                "fileName": "13_10_35.png"
              },
              {
                "url": "https://life-content.veryfitplus.com/dial/9e34ebf0-bc2b-47ed-a5a4-e844b42a44f3.png",
                "fileName": "14_9_22.png"
              }
            ],
            "pointerName": "样式一"
          }
        ]
      }
      if (params.pointerType == 3) {
        data = []
      }
    }
    return AppUtil.mockData(data);
  },

  dialSaveMock() {
    return AppUtil.mockData(10086);
  },

  getDialProjectsMock() {
    return AppUtil.mockData({
      "items": [
      ]
    })
  },

  getDialAllModelMock() {
    return AppUtil.mockData([
      {
        "id": 650,
        "name": "GT01",
        "devices": [
          {
            "id": 98,
            "name": "336"
          }
        ]
      },
      {
        "id": 497,
        "name": "IDW13",
        "devices": [
          {
            "id": 497,
            "name": "497"
          }
        ]
      },
      {
        "id": 840,
        "name": "IDW20",
        "devices": [
          {
            "id": 840,
            "name": "840"
          }
        ]
      },
      {
        "id": 667,
        "name": "ID217G",
        "devices": [
          {
            "id": 619,
            "name": "389"
          }
        ]
      },
      {
        "id": 669,
        "name": "ID206",
        "devices": [
          {
            "id": 121,
            "name": "379"
          }
        ]
      },
      {
        "id": 676,
        "name": "ID217",
        "devices": [
          {
            "id": 618,
            "name": "381"
          }
        ]
      },
      {
        "id": 734,
        "name": "ID207",
        "devices": [
          {
            "id": 655,
            "name": "419"
          }
        ]
      },
      {
        "id": 770,
        "name": "GT02",
        "devices": [
          {
            "id": 704,
            "name": "440"
          }
        ]
      }
    ])
  },


  getDialByIdMock(params) {
    let data = {
      'createdBy': 'admin',
      'updatedBy': 'admin',
      'createdAt': '2022-02-28 15:11:35',
      'updatedAt': '2022-02-28 15:11:35',
      'appId': null,
      'orgId': null,
      'id': 10086,
      'deviceId': 'ID206',
      'dialName': 'LK表盘',
      'projectPackage': '{"projectId":0,"bkg":{"x":0,"y":0,"imgs":[]},"dialName":"LK表盘","author":"admin","watchInfo":{"createdBy":null,"updatedBy":null,"createdAt":"2022-02-25 17:13:55","updatedAt":"2022-02-25 17:13:55","appId":null,"orgId":null,"id":1,"deviceId":"ID206","imageUrl":"https://life-content.veryfitplus.com/device/159af2b2-33bf-47f2-b5ed-8e7f8ba32077.png","resolutionRatioWide":240,"resolutionRatioHigh":280,"dialZipSize":679,"dialUnzipSize":1480,"allowAnimate":true,"fpsMax":600,"animateDurationMin":30,"animateDurationMax":60,"dialShape":2,"enabled":true,"deleted":0,"type":null,"resolutionRatio":"240*280","dialSize":0.15,"dialShape": 2,"projectType": 1,"borderRadian": 15},"resSize":8,"hasError":false,"errors":[]}',
      'sortNo': null
    }
    if (params.id == 782016) {
      data = {
        "createdBy": null,
        "updatedBy": null,
        "createdAt": "2022-05-10 14:04:34",
        "updatedAt": "2022-05-10 14:04:34",
        "appId": null,
        "orgId": null,
        "id": null,
        "deviceId": "ID206",
        "dialName": "ID206TS",
        "projectPackage": "{\"previewImg\":null,\"bkg\":null,\"bgFiles\":{},\"resSize\":0.15,\"hasError\":false,\"projectId\":0,\"dialName\":\"ID206TS\",\"author\":\"admin\",\"watchInfo\":{\"id\":781584,\"deviceId\":\"ID206\",\"imageUrl\":\"https://life-content.veryfitplus.com/dial/8da41101-5ad7-4da2-8a35-43d3600614ae.png\",\"resolutionRatioWide\":240,\"resolutionRatioHigh\":280,\"dialZipSize\":5000,\"dialUnzipSize\":2000,\"allowAnimate\":false,\"fpsMax\":24,\"animateDurationMin\":48,\"animateDurationMax\":null,\"dialShape\":2,\"previewScale\":100,\"borderRadian\":42,\"projectType\":1,\"enabled\":true,\"deleted\":false,\"type\":null,\"resolutionRatio\":\"240*280\",\"dialSize\":\"5000K/2000K\",\"createAt\":null,\"updatedAt\":\"2022-04-25 15:34:57\",\"createdBy\":null,\"updatedBy\":null},\"images\":{\"index\":0,\"groupIndex\":0},\"layer\":\"[]\",\"components\":[]}",
        "dialPreview": null,
        "dialSize": 0.15,
        "sortNo": null,
        "enabled": null,
        "deleted": null
      }
    }
    if (params.id == 782015) {
      data = {
        "createdBy": null,
        "updatedBy": null,
        "createdAt": "2022-05-10 14:07:55",
        "updatedAt": "2022-05-10 14:07:55",
        "appId": null,
        "orgId": null,
        "id": null,
        "deviceId": "GT02",
        "dialName": "GT02TEST",
        "projectPackage": "{\"previewImg\":null,\"bkg\":{\"bgcolor\":\"\",\"show\":1,\"x\":0,\"y\":0,\"w\":360,\"h\":360,\"imgs\":[]},\"bgFiles\":{},\"resSize\":0.15,\"hasError\":false,\"projectId\":782015,\"dialName\":\"GT02TEST\",\"author\":\"admin\",\"watchInfo\":{\"id\":781600,\"deviceId\":\"GT02\",\"imageUrl\":\"https://life-content.veryfitplus.com/dial/7d726f6d-91a4-41f0-8eae-aa5cc58d94c5.png\",\"resolutionRatioWide\":360,\"resolutionRatioHigh\":360,\"dialZipSize\":800,\"dialUnzipSize\":900,\"allowAnimate\":true,\"fpsMax\":1,\"animateDurationMin\":1,\"animateDurationMax\":6,\"dialShape\":1,\"previewScale\":80,\"borderRadian\":0,\"projectType\":1,\"enabled\":true,\"deleted\":false,\"type\":null,\"resolutionRatio\":\"360*360\",\"dialSize\":\"800K/900K\",\"createAt\":null,\"updatedAt\":\"2022-04-25 17:25:26\",\"createdBy\":null,\"updatedBy\":null},\"images\":{\"index\":1,\"groupIndex\":1},\"layer\":\"[]\",\"components\":[]}",
        "dialPreview": "",
        "dialSize": 0.15,
        "sortNo": null,
        "enabled": null,
        "deleted": null
      }
    }
    if (params.id == 782014) {
      data = {
        "createdBy": null,
        "updatedBy": null,
        "createdAt": "2022-05-10 14:08:26",
        "updatedAt": "2022-05-10 14:08:26",
        "appId": null,
        "orgId": null,
        "id": null,
        "deviceId": "ID217G",
        "dialName": "ID217GTest",
        "projectPackage": "{\"previewImg\":null,\"bkg\":null,\"bgFiles\":{},\"resSize\":0.15,\"hasError\":false,\"projectId\":0,\"dialName\":\"ID217GTest\",\"author\":\"admin\",\"watchInfo\":{\"id\":781585,\"deviceId\":\"ID217G\",\"imageUrl\":\"https://life-content.veryfitplus.com/device/f2fb358b-facb-42ef-9fd7-64357bd04f76.png\",\"resolutionRatioWide\":240,\"resolutionRatioHigh\":240,\"dialZipSize\":800,\"dialUnzipSize\":500,\"allowAnimate\":true,\"fpsMax\":10,\"animateDurationMin\":1,\"animateDurationMax\":2,\"dialShape\":1,\"previewScale\":null,\"borderRadian\":0,\"projectType\":1,\"enabled\":true,\"deleted\":false,\"type\":null,\"resolutionRatio\":\"240*240\",\"dialSize\":\"800K/500K\",\"createAt\":null,\"updatedAt\":\"2022-03-11 18:22:28\",\"createdBy\":null,\"updatedBy\":null},\"images\":{\"index\":0,\"groupIndex\":0},\"layer\":\"[]\",\"components\":[]}",
        "dialPreview": null,
        "dialSize": 0.15,
        "sortNo": null,
        "enabled": null,
        "deleted": null
      }
    }
    if (params.id == 782013) {
      data = {
        "createdBy": null,
        "updatedBy": null,
        "createdAt": "2022-05-10 14:08:45",
        "updatedAt": "2022-05-10 14:08:45",
        "appId": null,
        "orgId": null,
        "id": null,
        "deviceId": "GT01",
        "dialName": "GT01Test",
        "projectPackage": "{\"previewImg\":null,\"bkg\":null,\"bgFiles\":{},\"resSize\":0.15,\"hasError\":false,\"projectId\":0,\"dialName\":\"GT01Test\",\"author\":\"admin\",\"watchInfo\":{\"id\":781605,\"deviceId\":\"GT01\",\"imageUrl\":\"https://life-content.veryfitplus.com/dial/24494560-6527-4d5d-befc-ee40083ada54.png\",\"resolutionRatioWide\":320,\"resolutionRatioHigh\":360,\"dialZipSize\":500,\"dialUnzipSize\":1000,\"allowAnimate\":true,\"fpsMax\":10,\"animateDurationMin\":0,\"animateDurationMax\":60,\"dialShape\":2,\"previewScale\":70,\"borderRadian\":36,\"projectType\":1,\"enabled\":true,\"deleted\":false,\"type\":null,\"resolutionRatio\":\"320*360\",\"dialSize\":\"500K/1000K\",\"createAt\":null,\"updatedAt\":\"2022-04-26 16:22:45\",\"createdBy\":null,\"updatedBy\":null},\"images\":{\"index\":0,\"groupIndex\":0},\"layer\":\"[]\",\"components\":[]}",
        "dialPreview": null,
        "dialSize": 0.15,
        "sortNo": null,
        "enabled": null,
        "deleted": null
      }
    }
    if (params.id == 782012) {
      data = {
        "createdBy": null,
        "updatedBy": null,
        "createdAt": "2022-05-10 14:09:10",
        "updatedAt": "2022-05-10 14:09:10",
        "appId": null,
        "orgId": null,
        "id": null,
        "deviceId": "ID207",
        "dialName": "207TEST",
        "projectPackage": "{\"previewImg\":null,\"bkg\":null,\"bgFiles\":{},\"resSize\":0.15,\"hasError\":false,\"projectId\":0,\"dialName\":\"207TEST\",\"author\":\"admin\",\"watchInfo\":{\"id\":781604,\"deviceId\":\"ID207\",\"imageUrl\":\"https://life-content.veryfitplus.com/dial/355f1d61-285b-4308-b84e-90677579141d.png\",\"resolutionRatioWide\":240,\"resolutionRatioHigh\":280,\"dialZipSize\":500,\"dialUnzipSize\":1000,\"allowAnimate\":true,\"fpsMax\":10,\"animateDurationMin\":0,\"animateDurationMax\":60,\"dialShape\":2,\"previewScale\":80,\"borderRadian\":42,\"projectType\":2,\"enabled\":true,\"deleted\":false,\"type\":null,\"resolutionRatio\":\"240*280\",\"dialSize\":\"500K/1000K\",\"createAt\":null,\"updatedAt\":\"2022-04-25 15:16:50\",\"createdBy\":null,\"updatedBy\":null},\"images\":{\"index\":0,\"groupIndex\":0},\"layer\":\"[]\",\"components\":[]}",
        "dialPreview": null,
        "dialSize": 0.15,
        "sortNo": null,
        "enabled": null,
        "deleted": null
      }
    }
    if (params.id == 782011) {
      data = {
        "createdBy": null,
        "updatedBy": null,
        "createdAt": "2022-05-10 14:09:31",
        "updatedAt": "2022-05-10 14:09:31",
        "appId": null,
        "orgId": null,
        "id": null,
        "deviceId": "ID217G",
        "dialName": "217GTEST",
        "projectPackage": "{\"previewImg\":null,\"bkg\":null,\"bgFiles\":{},\"resSize\":0.15,\"hasError\":false,\"projectId\":0,\"dialName\":\"217GTEST\",\"author\":\"admin\",\"watchInfo\":{\"id\":781585,\"deviceId\":\"ID217G\",\"imageUrl\":\"https://life-content.veryfitplus.com/device/f2fb358b-facb-42ef-9fd7-64357bd04f76.png\",\"resolutionRatioWide\":240,\"resolutionRatioHigh\":240,\"dialZipSize\":800,\"dialUnzipSize\":500,\"allowAnimate\":true,\"fpsMax\":10,\"animateDurationMin\":1,\"animateDurationMax\":2,\"dialShape\":1,\"previewScale\":null,\"borderRadian\":0,\"projectType\":1,\"enabled\":true,\"deleted\":false,\"type\":null,\"resolutionRatio\":\"240*240\",\"dialSize\":\"800K/500K\",\"createAt\":null,\"updatedAt\":\"2022-03-11 18:22:28\",\"createdBy\":null,\"updatedBy\":null},\"images\":{\"index\":0,\"groupIndex\":0},\"layer\":\"[]\",\"components\":[]}",
        "dialPreview": null,
        "dialSize": 0.15,
        "sortNo": null,
        "enabled": null,
        "deleted": null
      }
    }
    if (params.id == 782010) {
      data = {
        "createdBy": null,
        "updatedBy": null,
        "createdAt": "2022-05-10 14:09:31",
        "updatedAt": "2022-05-10 14:09:31",
        "appId": null,
        "orgId": null,
        "id": null,
        "deviceId": "ID217G",
        "dialName": "217GTEST",
        "projectPackage": "{\"previewImg\":null,\"bkg\":null,\"bgFiles\":{},\"resSize\":0.15,\"hasError\":false,\"projectId\":0,\"dialName\":\"217GTEST\",\"author\":\"admin\",\"watchInfo\":{\"id\":781585,\"deviceId\":\"ID217G\",\"imageUrl\":\"https://life-content.veryfitplus.com/device/f2fb358b-facb-42ef-9fd7-64357bd04f76.png\",\"resolutionRatioWide\":240,\"resolutionRatioHigh\":240,\"dialZipSize\":800,\"dialUnzipSize\":500,\"allowAnimate\":true,\"fpsMax\":10,\"animateDurationMin\":1,\"animateDurationMax\":2,\"dialShape\":1,\"previewScale\":null,\"borderRadian\":0,\"projectType\":1,\"enabled\":true,\"deleted\":false,\"type\":null,\"resolutionRatio\":\"240*240\",\"dialSize\":\"800K/500K\",\"createAt\":null,\"updatedAt\":\"2022-03-11 18:22:28\",\"createdBy\":null,\"updatedBy\":null},\"images\":{\"index\":0,\"groupIndex\":0},\"layer\":\"[]\",\"components\":[]}",
        "dialPreview": null,
        "dialSize": 0.15,
        "sortNo": null,
        "enabled": null,
        "deleted": null
      }
    }
    return AppUtil.mockData(data)
  },
  dialUpdateMock() {
    return AppUtil.mockData(1);
  },
  authMock() {
    return AppUtil.mockData('Bearer local-mock-token')
  },
  getUserInfo() {
    return AppUtil.mockData({
      "id": 1,
      "headUrl": "",
      "username": "Local",
      "account": "local",
      "contactInfo": "",
      "remark": "",
      "language": "en",
      "enabled": true,
      "language": localStorage.getItem('language') || "",
      "updatedAt": "",
      "updatedBy": null
    })
  }
}
export default MockApiService;



// WEBPACK FOOTER //
// ./src/service/MockApiService.js