import vm from '@/main.js';
export default {
  getConfig () {
    return {
      name: vm.$t('watchConfig.donghua'),
      type: 'anima',
      controlId: 9,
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
        time: 3000,
        animatype: 'normal',
        multiple_style: 0,
        selectedColor:'',
        clickColorVal:'',
        animaClickColor:[''],
        mode: '0',
        turn: '',
        opa:100,
        freq:50,
      },
      custom: [
        {
          name: vm.$t('watchConfig.donghua'),
          type: 'anima',
          show: true,
          limit: 1000,
          imgs: []
        }
      ],
      customTemplate: [
        {
          name: vm.$t('watchConfig.donghua'),
          type: 'anima',
          show: true,
          limit: 1000,
          imgs: []
        }
      ],
      multiStyleDial: [
        {
          name: vm.$t('watchConfig.dystt', { num: 1 }),
          active: true,
          customArr: [
            {
              name: vm.$t('watchConfig.donghua'),
              type: 'anima',
              show: true,
              limit: 1000,
              imgs: []
            }
          ],
        }
      ],
      default: []
    };
  }
};



// WEBPACK FOOTER //
// ./src/utils/WacthConfig/Anima.js