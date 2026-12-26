import Vue from 'vue';
import VueI18n from 'vue-i18n';
import store from '@/store';
import cn from './cn.js';
import en from './en.js';
import elementEn from 'element-ui/lib/locale/lang/en'
import elementCn from 'element-ui/lib/locale/lang/zh-CN'

Vue.use(VueI18n);
const i18n = new VueI18n({
  locale: localStorage.language || 'cn',
  messages: {
    cn: {
      ...cn,
      ...elementCn
    },
    en: {
      ...en,
      ...elementEn
    },
  },
  silentTranslationWarn: true,
});

export default i18n;


// WEBPACK FOOTER //
// ./src/lang/index.js