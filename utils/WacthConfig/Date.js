import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.riqi'),
      type: 'date',
      controlId: 13,
      active: 'custom',
      show: true,
      lock: false,
      groupId: null,
      groupName: null,
      select: null,
      config: {
        x: 0,
        y: 0,
        w: 140,
        h: 34,
        fgcolor: '',
        fgrender: '',
        fontFamily: 'OPPOSans',
        fontWeight: '300',
        letterSpacing: 0,
        fontSize: 24,
        align: 'left',
        yl: '',
        sjgs: '0',
        week: false,
        sqxx: '0',
        toBmp: false,
        dmonth: '',
        icon_num_internal1: '',
        icon_num_internal2: '',
        click_color: '',
        multiple_style: 0,
        fg_opa: 0,
        bg_opa: 0,
      },
      default: [],
      custom: [
        {
          name: vm.$t('watchConfig.yueri'),
          type: 'date',
          show: false,
          active: null,
          imgs: [],
          limit: 11,
          style: 0,
          config: {
            x: 0,
            y: 0,
            w: 80,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.riyue'),
          type: 'date',
          show: false,
          active: null,
          imgs: [],
          limit: 11,
          style: 1,
          config: {
            x: 0,
            y: 0,
            w: 80,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.nian'),
          type: 'year',
          tag:0,
          show: false,
          active: null,
          imgs: [],
          limit: 10,
          config: {
            x: 0,
            y: 0,
            w: 60,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.niannian'),
          type: 'yy',
          tag:1,
          show: false,
          active: null,
          imgs: [],
          limit: 10,
          config: {
            x: 0,
            y: 0,
            w: 60,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.yue'),
          type: 'month',
          show: false,
          active: null,
          imgs: [],
          limit: 12,
          language: 'en',
          languageImgs: [],
          config: {
            x: 0,
            y: 0,
            w: 52,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.ri'),
          type: 'day',
          show: false,
          active: null,
          imgs: [],
          limit: 10,
          config: {
            x: 0,
            y: 0,
            w: 32,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.yueyue'),
          type: 'combine_widget_yue',
          show: false,
          active: null,
          imgs: [],
          limit: 12,
          language: 'en',
          languageImgs: [],
          config: {
            x: 0,
            y: 0,
            w: 60,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.riri'),
          type: 'combine_widget_ri',
          show: false,
          active: null,
          imgs: [],
          limit: 10,
          config: {
            x: 60,
            y: 0,
            w: 60,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.xingqi'),
          type: 'week',
          show: false,
          active: null,
          imgs: [],
          limit: 7,
          language: 'en',
          languageImgs: [],
          config: {
            x: 120,
            y: 0,
            w: 60,
            h: 32,
            fgcolor: ''
          }
        }
      ],
      customTemplate: [
        {
          name: vm.$t('watchConfig.yueri'),
          type: 'date',
          show: false,
          active: null,
          imgs: [],
          limit: 11,
          style: 0,
          config: {
            x: 0,
            y: 0,
            w: 80,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.riyue'),
          type: 'date',
          show: false,
          active: null,
          imgs: [],
          limit: 11,
          style: 1,
          config: {
            x: 0,
            y: 0,
            w: 80,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.nian'),
          type: 'year',
          tag:0,
          show: false,
          active: null,
          imgs: [],
          limit: 10,
          config: {
            x: 0,
            y: 0,
            w: 60,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.niannian'),
          type: 'yy',
          tag:1,
          show: false,
          active: null,
          imgs: [],
          limit: 10,
          config: {
            x: 0,
            y: 0,
            w: 60,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.yue'),
          type: 'month',
          show: false,
          active: null,
          imgs: [],
          limit: 12,
          language: 'en',
          languageImgs: [],
          config: {
            x: 0,
            y: 0,
            w: 52,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.ri'),
          type: 'day',
          show: false,
          active: null,
          imgs: [],
          limit: 10,
          config: {
            x: 0,
            y: 0,
            w: 32,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.yueyue'),
          type: 'combine_widget_yue',
          show: false,
          active: null,
          imgs: [],
          limit: 12,
          language: 'en',
          languageImgs: [],
          config: {
            x: 0,
            y: 0,
            w: 60,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.riri'),
          type: 'combine_widget_ri',
          show: false,
          active: null,
          imgs: [],
          limit: 10,
          config: {
            x: 60,
            y: 0,
            w: 60,
            h: 32,
            fgcolor: ''
          }
        },
        {
          name: vm.$t('watchConfig.xingqi'),
          type: 'week',
          show: false,
          active: null,
          imgs: [],
          limit: 7,
          language: 'en',
          languageImgs: [],
          config: {
            x: 120,
            y: 0,
            w: 60,
            h: 32,
            fgcolor: ''
          }
        }
      ],
      multiStyleDial: [{
        name: vm.$t('watchConfig.dystt', {num:1}),
        active:true,
        customArr: [
          {
            name: vm.$t('watchConfig.yueri'),
            type: 'date',
            show: false,
            active: null,
            imgs: [],
            limit: 11,
            style: 0,
            config: {
              x: 0,
              y: 0,
              w: 80,
              h: 32,
              fgcolor: ''
            }
          },
          {
            name: vm.$t('watchConfig.riyue'),
            type: 'date',
            show: false,
            active: null,
            imgs: [],
            limit: 11,
            style: 1,
            config: {
              x: 0,
              y: 0,
              w: 80,
              h: 32,
              fgcolor: ''
            }
          },
          {
            name: vm.$t('watchConfig.nian'),
            type: 'year',
            tag:0,
            show: false,
            active: null,
            imgs: [],
            limit: 10,
            config: {
              x: 0,
              y: 0,
              w: 60,
              h: 32,
              fgcolor: ''
            }
          },
          {
            name: vm.$t('watchConfig.niannian'),
            type: 'yy',
            tag:1,
            show: false,
            active: null,
            imgs: [],
            limit: 10,
            config: {
              x: 0,
              y: 0,
              w: 60,
              h: 32,
              fgcolor: ''
            }
          },
          {
            name: vm.$t('watchConfig.yue'),
            type: 'month',
            show: false,
            active: null,
            imgs: [],
            limit: 12,
            language: 'en',
            languageImgs: [],
            config: {
              x: 0,
              y: 0,
              w: 52,
              h: 32,
              fgcolor: ''
            }
          },
          {
            name: vm.$t('watchConfig.ri'),
            type: 'day',
            show: false,
            active: null,
            imgs: [],
            limit: 10,
            config: {
              x: 0,
              y: 0,
              w: 32,
              h: 32,
              fgcolor: ''
            }
          },
          {
            name: vm.$t('watchConfig.yueyue'),
            type: 'combine_widget_yue',
            show: false,
            active: null,
            imgs: [],
            limit: 12,
            language: 'en',
            languageImgs: [],
            config: {
              x: 0,
              y: 0,
              w: 60,
              h: 32,
              fgcolor: ''
            }
          },
          {
            name: vm.$t('watchConfig.riri'),
            type: 'combine_widget_ri',
            show: false,
            active: null,
            imgs: [],
            limit: 10,
            config: {
              x: 60,
              y: 0,
              w: 60,
              h: 32,
              fgcolor: ''
            }
          },
          {
            name: vm.$t('watchConfig.xingqi'),
            type: 'week',
            show: false,
            active: null,
            imgs: [],
            limit: 7,
            language: 'en',
            languageImgs: [],
            config: {
              x: 120,
              y: 0,
              w: 60,
              h: 32,
              fgcolor: ''
            }
          }
        ],
      }]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Date.js