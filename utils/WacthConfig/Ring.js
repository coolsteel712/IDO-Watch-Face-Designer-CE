import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.huanxingjindu'),
      type: 'ring',
      controlId: 6,
      active: 'custom',
      show: true,
      lock: false,
      groupId: null,
      groupName: null,
      select: null,
      config: {
        x: 0,
        y: 0,
        w: 100,
        // h: 100,
        startangle: 0,
        endangle: 360,
        barValueColor: '#ff4242',
        barColor: '#303030',
        bgcolor: '',
        bgrender: '',
        barWidth: 16,
        dataType: '',
        yl: 50,
        toBmp: false,
        round: 1,
        direction: 0,
        zone: [
          {
            zone_num:1,
            start:0,
            end:100,
            zone_color:'#FF0000',
          }
        ],
        bg_opa: 100,
        fg_opa: 100,
      },
      default: [],
      custom: [
        {
          name: vm.$t('watchConfig.huanxingjindu'),
          type: 'ring',
          show: true,
          active: 0,
          config: {
            zone: [
              {
                zone_num:1,
                start:0,
                end:100,
                zone_color:'#FF0000',
              }
            ],
          },
          imgs: []
        }
      ]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Ring.js