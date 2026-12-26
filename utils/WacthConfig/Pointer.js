import vm from '@/main.js';
export default {
  // rx 和ry的计算方式做调整（w/2 h/2 的方式只适用于全屏不让缩小的时候）
  getConfig (w, h) {
    return {
      name: vm.$t('watchConfig.biaopanzhizhen'),
      type: 'pointer',
      controlId: 2,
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
        fgcolor: '',
        toBmp: false,
        yl: '',
        stepless_rotation: 0,
        multiple_style: 0,
      },
      default: [
        {
          name: vm.$t('watchConfig.shizhen'),
          type: 'hour',
          show: true,
          showChild: true,
          active: null,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            fgcolor: '',
            cx: 0,
            cy: 0,
            rx: w / 2,
            ry: h / 2
          }
        },
        {
          name: vm.$t('watchConfig.fenzhen'),
          type: 'minute',
          show: true,
          showChild: true,
          active: null,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            fgcolor: '',
            cx: 0,
            cy: 0,
            rx: w / 2,
            ry: h / 2
          }
        },
        {
          name: vm.$t('watchConfig.miaozhen'),
          type: 'second',
          show: true,
          showChild: true,
          active: null,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            fgcolor: '',
            cx: 0,
            cy: 0,
            rx: w / 2,
            ry: h / 2
          }
        }
      ],
      custom: [
        {
          name: vm.$t('watchConfig.shizhen'),
          type: 'hour',
          show: true,
          showChild: true,
          active: 0,
          limit: 1,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            fgcolor: '',
            cx: 0,
            cy: 0,
            rx: w / 2,
            ry: h / 2
          }
        },
        {
          name: vm.$t('watchConfig.fenzhen'),
          type: 'minute',
          show: true,
          showChild: true,
          active: 0,
          limit: 1,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            fgcolor: '',
            cx: 0,
            cy: 0,
            rx: w / 2,
            ry: h / 2
          }
        },
        {
          name: vm.$t('watchConfig.miaozhen'),
          type: 'second',
          show: true,
          showChild: true,
          active: 0,
          limit: 1,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            fgcolor: '',
            cx: 0,
            cy: 0,
            rx: w / 2,
            ry: h / 2
          }
        }
      ],
      customTemplate: [
        {
          name: vm.$t('watchConfig.shizhen'),
          type: 'hour',
          show: true,
          showChild: true,
          active: 0,
          limit: 1,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            fgcolor: '',
            cx: 0,
            cy: 0,
            rx: w / 2,
            ry: h / 2
          }
        },
        {
          name: vm.$t('watchConfig.fenzhen'),
          type: 'minute',
          show: true,
          showChild: true,
          active: 0,
          limit: 1,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            fgcolor: '',
            cx: 0,
            cy: 0,
            rx: w / 2,
            ry: h / 2
          }
        },
        {
          name: vm.$t('watchConfig.miaozhen'),
          type: 'second',
          show: true,
          showChild: true,
          active: 0,
          limit: 1,
          imgs: [],
          config: {
            x: 0,
            y: 0,
            fgcolor: '',
            cx: 0,
            cy: 0,
            rx: w / 2,
            ry: h / 2
          }
        }
      ],
      multiStyleDial: [{
        name: vm.$t('watchConfig.dystt', { num: 1 }),
        active: true,
        customArr: [
          {
            name: vm.$t('watchConfig.shizhen'),
            type: 'hour',
            show: true,
            showChild: true,
            active: 0,
            limit: 1,
            imgs: [],
            config: {
              x: 0,
              y: 0,
              fgcolor: '',
              cx: 0,
              cy: 0,
              rx: w / 2,
              ry: h / 2
            }
          },
          {
            name: vm.$t('watchConfig.fenzhen'),
            type: 'minute',
            show: true,
            showChild: true,
            active: 0,
            limit: 1,
            imgs: [],
            config: {
              x: 0,
              y: 0,
              fgcolor: '',
              cx: 0,
              cy: 0,
              rx: w / 2,
              ry: h / 2
            }
          },
          {
            name: vm.$t('watchConfig.miaozhen'),
            type: 'second',
            show: true,
            showChild: true,
            active: 0,
            limit: 1,
            imgs: [],
            config: {
              x: 0,
              y: 0,
              fgcolor: '',
              cx: 0,
              cy: 0,
              rx: w / 2,
              ry: h / 2
            }
          }
        ],
      }]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Pointer.js