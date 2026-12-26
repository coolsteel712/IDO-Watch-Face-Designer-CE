import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.kedujindu'),
      type: 'meter',
      controlId: 16,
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
        h: 100,
        startangle: 0, // 刻度起始角度
        endangle: 360, // 刻度终点角度
        barValueColor: '#ff4242', // 刻度的背景色
        barColor: '#303030', // 刻度的前景色
        arc_width: 1, // 刻度宽度
        arc_length: 16, // 刻度长度
        cnt: 60, // 刻度个数
        round: 0, // 刻度圆角
        yl: 50,
        dataType: '',
        direction: 0,
        toBmp: false,
      },
      default: [],
      custom: [
        {
          name: vm.$t('watchConfig.kedujindu'),
          type: 'meter',
          show: true,
          active: 0,
          config: {},
          imgs: []
        }
      ]
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Meter.js