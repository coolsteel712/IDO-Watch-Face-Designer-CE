import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.kuaijiejian'),
      type: 'image',
      tag: "shortcut",
      controlId: 12,
      active: 'custom',
      show: true,
      lock: false,
      groupId: null,
      groupName: null,
      select: null,
      config: {
        x: 0,
        y: 0,
        w: 50,
        h: 50,
        fgcolor: '',
        funcCode: '',
        bgcolor: '',
        bgrender: '',
        opacity: 0,
        opa:100,
        toBmp: false,
        tag: "shortcut",
      },
      default: [
        {
          name: vm.$t('watchConfig.tubiao'),
          type: 'image',
          show: true,
          active: null,
          config: {},
          imgs: []
        }
      ],
      custom: [
        {
          name: vm.$t('watchConfig.tubiao'),
          type: 'image',
          show: true,
          active: 0,
          config: {},
          imgs: []
        }
      ]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Shortcut.js