import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.beijingtu'),
      type: 'sunswitch',
      active: 'custom',
      show: true,
      lock: false,
      groupId: null,
      groupName: null,
      config: {
        x: 0,
        y: 0,
        w: 0,
        h: 0,
        font: "sunswitch",
        align: "left",
        fgcolor: "#fff",
        content: "icon",
        toBmp: false,
        opa:100,
      },
      custom: [
        {
          name: vm.$t('watchConfig.beijingturichu'),
          type: 'sunrise',
          show: true,
          active: null,
          config: {
            x: 0,
            y: 0,
            w: 0,
            h: 0,
            font: "sunswitch",
            align: "left",
            fgcolor: "",
            content: "icon",
          },
          imgs: []
        },
        {
          name: vm.$t('watchConfig.beijingturiluo'),
          type: 'sunset',
          show: true,
          active: null,
          config: {
            x: 0,
            y: 0,
            w: 0,
            h: 0,
            font: "sunswitch",
            align: "left",
            fgcolor: "",
            content: "icon",
          },
          imgs: []
        },
      ],
      default: [],
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Background.js