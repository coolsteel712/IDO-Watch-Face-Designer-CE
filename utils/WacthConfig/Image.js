import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.tuxiang'),
      type: 'image',
      tag: "image",
      controlId: 14,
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
        opacity:0,
        toBmp: false,
        multiple_style: 0,
        opa:100,
        mode:0,
        freq:50,
        tag: "image",
      },
      default: [
        {
          name: vm.$t('watchConfig.tuxiang'),
          type: 'image',
          show: true,
          active: null,
          config: {},
          imgs: []
        }
      ],
      custom: [
        {
          name: vm.$t('watchConfig.tuxiang'),
          type: 'image',
          limit:1,
          show: true,
          active: 0,
          config: {},
          imgs: []
        }
      ],
      customTemplate: [
        {
          name: vm.$t('watchConfig.tuxiang'),
          type: 'image',
          show: true,
          active: 0,
          config: {},
          imgs: []
        }
      ],
      multiStyleDial: [
        {
          name: vm.$t('watchConfig.dystt', { num: 1 }),
          active: true,
          customArr: [
            {
              name: vm.$t('watchConfig.tuxiang'),
              type: 'image',
              show: true,
              active: 0,
              config: {},
              imgs: []
            }
          ],
        }
      ]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Image.js