import vm from '@/main.js';
export default {
  getConfig (w, h) {
    return {
      name: vm.$t('watchConfig.biaopan'),
      type: 'scale',
      controlId: 1,
      active: 'custom',
      show: true,
      lock: false,
      groupId: null,
      groupName: null,
      select: null,
      config: {
        x: 0,
        y: 0,
        w: w,
        h: h,
        toBmp: false,
        fgcolor: ''
      },
      default: [
        {
          name: vm.$t('watchConfig.biaopan'),
          type: 'scale',
          show: true,
          active: null,
          config: {
            x: 0,
            y: 0,
            w: w,
            h: h
          },
          imgs: []
        }
      ],
      custom: [
        {
          name: vm.$t('watchConfig.biaopan'),
          type: 'scale',
          show: true,
          active: 0,
          config: {
            x: 0,
            y: 0,
            w: w,
            h: h,
            fgcolor: ''
          },
          imgs: []
        }
      ]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Scale.js