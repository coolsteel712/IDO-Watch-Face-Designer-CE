import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.zidingyijindu'),
      type: 'customProgress',
      controlId: 8,
      active: 'custom',
      show: true,
      lock: false,
      groupId: null,
      groupName: null,
      select: null,
      config: {
        x: 0,
        y: 0,
        w: 100,
        h: 100,
        dataType: '',
        yl: 10,
        bgcolor: '',
        bgrender: '',
        toBmp: false,
        opa:100,
        imageNum:11,
      },
      default: [],
      custom: [
        {
          name: vm.$t('watchConfig.zidingyijindu'),
          type: 'customProgress',
          show: true,
          limit: 11,
          imgs: []
        }
      ]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/CustomProgress.js