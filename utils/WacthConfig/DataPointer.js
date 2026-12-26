import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.tuxing'),
      type: 'dataPointer',
      controlId: 5,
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
        yl: "",
        content: "",
        pointer: "",
        pcenterx: "",
        pcentery: "",
        panchorx: "",
        panchory: "",
        startangle: "",
        endangle: "",
        direction:'',
        toBmp: false,
      },
      custom: [
        {
          name: vm.$t('watchConfig.ditu'),
          type: 'image',
          show: true,
          active: null,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            w: 50,
            h: 50,
          }
        },
        {
          name: vm.$t('watchConfig.zhizhen'),
          type: 'multimeter',
          show: true,
          active: null,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            yl: "",
            content: "",
            pointer: "",
            pcenterx: 25,
            pcentery: 25,
            panchorx: "",
            panchory: "",
            startangle: "",
            endangle: "",
          }
        }
      ],
      default: [
        {
          name: vm.$t('watchConfig.ditu'),
          type: 'icon',
          show: true,
          active: null,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            w: 50,
            h: 50,
            yl: "",
          }
        },
        {
          name: vm.$t('watchConfig.zhizhen'),
          type: 'multimeter',
          show: true,
          active: null,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            yl: "",
            content: "",
            pointer: "",
            pcenterx: "",
            pcentery: "",
            panchorx: "",
            panchory: "",
            startangle: "",
            endangle: "",
          }
        }
      ],
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/DataPointer.js