// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue';
import App from '@/App';
import router from '@/router';
import store from '@/store';
import i18n from '@/lang/index.js';
import ElementUI from 'element-ui';
// import locale from 'element-ui/lib/locale'
// import elementEn from 'element-ui/lib/locale/lang/en'
// import elementCn from 'element-ui/lib/locale/lang/zh-CN'
import 'element-ui/lib/theme-chalk/index.css';
import '@/styles/app.css';
import VueHotkey from 'v-hotkey';
import VueCropper from 'vue-cropper';
import 'babel-polyfill'
import Es6Promise from 'es6-promise'
import VueAwesomeSwiper from 'vue-awesome-swiper'
import 'swiper/css/swiper.css'
import VeryFitTokenUtil from '@/utils/VeryFitTokenUtil';
require('es6-promise').polyfill()
Es6Promise.polyfill()
// 登录加密
import JsEncrypt from 'jsencrypt';


// 全局变量 - 登录加密相关
Vue.prototype.$encription = function (obj) {
  let encrypt = new JsEncrypt();
  let publicKey = 'MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCDO23yFIwP7bYa0NwFLi6LyPLdd0zPfvw+ZbbTbTIuc8LJmEevqCn9+V8wPETnGyjlAv92VuTpVuUhLSXS2d5KK+VvbLMcjGq5yHJgYyg3qCRrVQCq4bUJEv/bNIzdAqkcvvmbvqz6Yz9BC7a9BagoyI13RVquLdh1Nrlmo9vsHwIDAQAB';
  encrypt.setPublicKey(publicKey);
  return encrypt.encrypt(obj);
}


Vue.use(VueCropper);
Vue.use(VueHotkey);
Vue.use(VueAwesomeSwiper)

Vue.use(ElementUI, {
  i18n: (key, value) => i18n.t(key, value)
})

Vue.config.productionTip = false;

window.addEventListener('storage', (e) => {
  if (e.key === VeryFitTokenUtil.STORAGE_KEY) {
    store.dispatch('changeVeryFitToken', VeryFitTokenUtil.getCached() || '');
  }
});

/* eslint-disable no-new */
let vm = new Vue({
  el: '#app',
  router,
  store,
  i18n,
  components: { App },
  template: '<App/>'
});

export default vm;



// WEBPACK FOOTER //
// ./src/main.js