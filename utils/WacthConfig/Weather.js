import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.tianqi'),
      type: 'weather',
      controlId: 15,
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
        dataType: "",
        toBmp: false,
        style: 1,
        opa:100,
      },
      default: [
        {
          name: vm.$t('watchConfig.tubiao'),
          type: 'weather',
          show: true,
          active: null,
          imgs: [],
          limit: vm.$store.state.setting.weather.length,
          config: {
            x: 0,
            y: 0,
            w: 140,
            h: 32
          }
        },
      ],
      custom: [
        {
          name: vm.$t('watchConfig.tubiao'),
          type: 'weather',
          show: true,
          active: null,
          imgs: [],
          limit: vm.$store.state.setting.weather.length,
          config: {
            x: 0,
            y: 0,
            w: 140,
            h: 32
          }
        },
      ]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Weather.js