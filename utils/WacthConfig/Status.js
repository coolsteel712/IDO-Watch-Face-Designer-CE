import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.biaopanzhuangtai'),
      type: 'status',
      controlId: 11,
      active: 'custom',
      show: true,
      lock: false,
      groupId: null,
      groupName: null,
      select: null,
      config: {
        x: 0,
        y: 0,
        w: 30,
        h: 30,
        funcCode: '',
        bgcolor: '',
        bgrender: '',
        toBmp: false,
      },
      default: [],
      custom: [
        {
          name: vm.$t('watchConfig.lanyayijinglianjie'),
          type: 'bluetooth',
          show: false,
          active: false,
          config: {},
          imgs: [],
          bgcolor: '',
          bgrender: '',
        },
        {
          name: vm.$t('watchConfig.lanyaduankailianjie'),
          type: 'bluetooth',
          show: false,
          active: false,
          config: {},
          imgs: [],
          bgcolor: '',
          bgrender: '',
        },
        // {
        //   name: vm.$t('watchConfig.lanyanlianjiezhong'),
        //   type: 'bluetooth',
        //   show: false,
        //   active: false,
        //   config: {},
        //   imgs: [],
        //   bgcolor: '#FFFFFF',
        //   bgrender: '#FFFFFF',
        // },
        {
          name: vm.$t('watchConfig.wuraozhuangtai'),
          type: 'sleep',
          show: false,
          active: false,
          config: {},
          imgs: [],
          bgcolor: '',
          bgrender: '',
        },
        {
          name: vm.$t('watchConfig.wurao'),
          type: 'redpoint',
          show: false,
          active: false,
          config: {},
          imgs: [],
          bgcolor: '',
          bgrender: '',
        },
        {
          name: vm.$t('watchConfig.didian'),
          type: 'redpoint',
          show: false,
          active: false,
          config: {},
          imgs: [],
          bgcolor: '',
          bgrender: '',
        },
        {
          name: vm.$t('watchConfig.chongdian'),
          type: 'redpoint',
          show: false,
          active: false,
          config: {},
          imgs: [],
          bgcolor: '',
          bgrender: '',
        },
        {
          name: vm.$t('watchConfig.weiduxiaoxi'),
          type: 'redpoint',
          show: false,
          active: false,
          config: {},
          imgs: [],
          bgcolor: '',
          bgrender: '',
        },
      ]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Status.js