import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.shuzishizhong'),
      type: 'clock',
      controlId: 3,
      active: 'custom',
      show: true,
      lock: false,
      groupId: null,
      groupName: null,
      select: null,
      config: {
        x: 0,
        y: 0,
        w: 66,
        h: 32,
        fgcolor: '',
        fgrender: '',
        fontFamily:'OPPOSans',
        fontWeight:'300',
        fontSize:24,
        letterSpacing:0,
        align: 'left',
        yl: '',
        sjgs: '2',
        szlx:'clock',
        bit: ['hi', 'lo'],
        sjxx: [],
        toBmp: false,
      },
      default: [],
      custom: [
        {
          name: vm.$t('watchConfig.shifenmiao'),
          type: 'hms',
          show: false,
          active: 0,
          imgs: [],
          limit: 11,
          config: {
            x: 0,
            y: 0,
            w: 66,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.shifen'),
          type: 'time',
          show: true,
          active: 0,
          imgs: [],
          limit: 11,
          config: {
            x: 0,
            y: 0,
            w: 66,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.shifen'),
          type: 'time1',
          show: false,
          active: 0,
          imgs: [],
          limit: 11,
          config: {
            x: 0,
            y: 0,
            w: 66,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.shi'),
          type: 'hour',
          show: false,
          active: 0,
          imgs: [],
          limit: 10,
          config: {
            x: 0,
            y: 0,
            w: 62,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.fen'),
          type: 'minute',
          show: false,
          active: 0,
          imgs: [],
          limit: 10,
          config: {
            x: 0,
            y: 0,
            w: 62,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.miao'),
          type: 'second',
          show: false,
          active: 0,
          imgs: [],
          limit: 10,
          config: {
            x: 0,
            y: 0,
            w: 62,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: 'apm',
          type: 'apm',
          show: false,
          active: 0,
          imgs: [],
          language: 'en',
          languageImgs: [],
          limit: 2,
          config: {
            x: 80,
            y: 0,
            w: 50,
            h: 32,
            fgcolor: ''
          }
        }
      ]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Clock.js