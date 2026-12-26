
import vm from '@/main.js';
export default {
  getConfig (w) {
    return {
      name: vm.$t('watchConfig.xianxingjindu'),
      type: 'progressbar',
      controlId: 7,
      active: 'custom',
      show: true,
      lock: false,
      groupId: null,
      groupName: null,
      select: null,
      config: {
        x: 0,
        y: 0,
        w: Math.round(w - w / 6),
        h: 16,
        r: 0,
        yl: 50,
        barValueColor: '#01D857',
        barColor: '#012910',
        bgcolor: '',
        bgrender: '',
        barWidth: 16,
        radius_circle:8,
        dataType: '',
        round: true,
        toBmp: false,
        style:0,
        zone: [
          {
            zone_num:1,
            start:0,
            end:100,
            zone_color:'#00FF00',
          }
        ],
        bg_opa: 100,
        fg_opa: 100,
      },
      default: [],
      custom: [
        {
          name: vm.$t('watchConfig.xianxingjindu'),
          type: 'progressbar',
          show: true,
          active: 0,
          config: {
            zone: [
              {
                zone_num:1,
                start:0,
                end:100,
                zone_color:'#00FF00',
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
// ./src/utils/WacthConfig/ProgressBar.js