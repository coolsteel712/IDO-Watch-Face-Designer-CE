import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.shuju'),
      type: 'data',
      controlId: 4,
      active: 'custom',
      show: true,
      lock: false,
      groupId: null,
      groupName: null,
      select: null,
      config: {
        x: 0,
        y: 0,
        w: 210,
        h: 32,
        fgcolor: '',
        fgrender: '',
        fontFamily:'OPPOSans',
        fontWeight:'300',
        fontSize:24,
        letterSpacing:0,
        dataType: '',
        dataItem: '',
        yl: '20',
        unit: '',
        follow: '1',
        align: 'left',
        toBmp: false,
        numwidth: 16,
        interval:0,
        style:2,
        layout:0,
        icon_width:0,
        data_width:0,
        unitFormat:0,
      },
      default: [],
      custom: [
        {
          name: vm.$t('watchConfig.shuzi'),
          type: 'number',
          show: true,
          active: null,
          imgs: [],
          limit: 10,
          config: {
            x: 0,
            y: 0,
            w: 140,
            h: 32
          }
        },
        {
          name: vm.$t('watchConfig.danwei'),
          type: 'units',
          show: false,
          active: null,
          limit: 1,
          imgs: [],
          config: {
            x: 140,
            y: 0,
            w: 70,
            h: 32
          }
        }
      ]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Data.js