import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.shujuzuhekongjian'),
      type: 'combine_widget',
      controlId: 17,
      active: 'custom',
      show: true,
      lock: false,
      groupId: null,
      groupName: null,
      select: null,
      config: {
        x: 0,
        y: 0,
        w: 150,
        h: 32,
        num_y: 0,
        fgcolor: '',
        bgcolor: '',
        fontFamily: 'OPPOSans',
        fontWeight: '300',
        fontSize: 24,
        icon_bg: '',
        yl: '99999',
        icon: 'icon',
        numwidth: 16,
        icon_num_internal1: 0,
        style: 0,
        layout: 0,
      },
      default: [],
      custom: [
        {
          name: vm.$t('watchConfig.tubiao'),
          type: 'icon',
          icon: 'icon',
          show: true,
          active: 'custom',
          limit: 1,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            w: 0,
            h: 32
          }
        },
        {
          name: vm.$t('watchConfig.shuzi'),
          type: 'number',
          show: true,
          active: 'custom',
          imgs: [],
          limit: 10,
          config: {
            x: 0,
            y: 0,
            w: 150,
            h: 32
          }
        },
        {
          name: vm.$t('watchConfig.danwei'),
          type: 'units',
          unit: 'unit',
          show: false,
          active: 'custom',
          limit: 1,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            w: 30,
            h: 32
          }
        }
      ]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/CombineWidget.js