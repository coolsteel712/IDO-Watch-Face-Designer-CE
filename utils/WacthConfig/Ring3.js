import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.sanhuan'),
      type: 'ring3',
      controlId: 10,
      active: 'custom',
      show: true,
      lock: false,
      groupId: null,
      groupName: null,
      select: null,
      config: {
        x: 0,
        y: 0,
        w: 188,
        h: 188,
        calorie: 50,
        exercise: 50,
        walk: 50,
        toBmp: false,
        barWidth: 16
      },
      showChild: false,
      checked: null,
      default: [],
      custom: [
        {
          name: vm.$t('watchConfig.mubiaokaluli'),
          type: 'calorie',
          show: true,
          active: 0,
          config: {
            dataType: 'calorie',
            startangle: 0,
            endangle: 360,
            barValueColor: '#64c5ff',
            barColor: '#303030',
            round: true
          },
          imgs: []
        },
        {
          name: vm.$t('watchConfig.mubiaoduanlianshichang'),
          type: 'exercise',
          show: true,
          active: 0,
          config: {
            dataType: 'exercise',
            startangle: 0,
            endangle: 360,
            barValueColor: '#ff4242',
            barColor: '#303030',
            round: true
          },
          imgs: []
        },
        {
          name: vm.$t('watchConfig.mubiaozoudongshichang'),
          type: 'walk',
          show: true,
          active: 0,
          config: {
            dataType: 'walk',
            startangle: 0,
            endangle: 360,
            barValueColor: '#ffa127',
            barColor: '#303030',
            round: true
          },
          imgs: []
        }
      ]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Ring3.js