import Vue from 'vue';
import Router from 'vue-router';
import store from '@/store/index';
import UIService from '@/service/UIService';
import { Loading } from 'element-ui';

Vue.use(Router);

const router = new Router({
  mode: process.env.GITHUB_PAGES ? 'hash' : 'history',
  base: process.env.PUBLIC_PATH || '/',
  routes: [
    {
      path: '/',
      redirect: '/login',
      component: resolve => require(['@/views/Login.vue'], resolve)
    },
    {
      path: '/login',
      name: 'login',
      meta: {
        login: true
      },
      component: resolve => require(['@/views/Login.vue'], resolve)
    },
    {
      path: '/register',
      name: 'register',
      redirect: '/login'
    },
    {
      path: '/resetPassword',
      name: 'resetPassword',
      redirect: '/login'
    },
    {
      path: '/personaCenter',
      name: 'personaCenter',
      redirect: '/login'
    },
    {
      path: '/registrationProtocol',
      name: 'registrationProtocol',
      redirect: '/login'
    },
    {
      path: '/privacyPolicy',
      name: 'privacyPolicy',
      redirect: '/login'
    },
    {
      path: '/main',
      name: 'main',
      meta: {
        main: true
      },
      component: resolve => require(['@/views/Main.vue'], resolve)
    },
    {
      path: '/design',
      name: 'design',
      meta: {
        navigation: true
      },
      component: resolve => require(['@/views/Design.vue'], resolve)
    }
  ]
});

router.beforeEach((to, from, next) => {
  if (['/login', '/register', '/resetPassword', '/registrationProtocol', '/privacyPolicy'].includes(to.path)) {
    // 如果是登录页面路径，就直接next()
    next();
  } else {
    // 其他页面路径
    // 如果刷新页面，用户数据丢失，重新获取用户信息
    if (store.state.user && !store.state.user.account) {
      store.dispatch("setUserInfo", JSON.parse(localStorage.getItem("user")));
    }
    let token = localStorage.getItem('token'); // 获取用户登录token
    if (!token) {
      // 如果token不存在或者为空
      next({ path: '/login' }); // 则跳转到登录页
    } else {
      if (store.state.reload && to.path == '/design') {
        const activeId = sessionStorage.getItem('activeId');
        if (activeId) {
          const loading = Loading.service({
            // 声明一个loading对象
            lock: true, // 是否锁屏
            text: '正在加载...', // 加载动画的文字
            spinner: 'el-icon-loading',
            background: 'rgba(0, 0, 0, 0.7)',
          });
          UIService.openProjectbyId(activeId).then(res => {
            if (res.success) {
              const data = res.result;
              if (data.projectPackage) {
                let project = UIService.projectDataToUiData(
                  JSON.parse(data.projectPackage)
                );
                if (project.project.bkg && project.project.bkg.bgcolor) {
                  project.project.bkg.bgcolor = project.project.bkg.bgcolor.replace('0xFF', '#')
                }
                if (project.bgFiles && Object.keys(project.bgFiles).length > 0) {
                  store.dispatch('setBgFiles', project.bgFiles);
                }
                project.project.projectId = activeId;
                project.project.dialName = data.dialName;
                project.project.versionMsg = data.versionMsg;
                project.project.remark = data.remark;
                project.project.author = data.author;
                store.dispatch('changeOtaFaceId', data.otaFaceId || null);
                store.dispatch('changeWaitCompleteInfo', data.waitCompleteInfo || null);
                const deviceId = project.project.watchInfo && project.project.watchInfo.deviceId;
                const firmwareName = project.project.watchInfo && project.project.watchInfo.firmwareName;
                // getDialDevice 返回的是设备参数，不含工程选中的固件；刷新后需自行回填
                const firmwareIdFromPackage =
                  project.project.watchInfo && project.project.watchInfo.firmwareId;
                const firmwareIdFromProject = data.firmwareId;
                const finishLoad = () => {
                  store.dispatch('resetStore', project);
                  store.dispatch('setReload');
                  store.dispatch('setHistory', store.state);
                  store.dispatch('changeEdit', {});
                  loading.close();
                  next();
                };
                if (deviceId) {
                  UIService.getDialDevice(deviceId).then(deviceRes => {
                    if (deviceRes.success && deviceRes.result) {
                      UIService.syncDevicePlatformFlags(deviceRes.result, firmwareName);
                      project.project.watchInfo = deviceRes.result;
                      if (firmwareName) {
                        project.project.watchInfo.firmwareName = firmwareName;
                      }
                      // 与 Main.openProject 一致：优先工程记录上的 firmwareId，其次 projectPackage
                      const firmwareId = firmwareIdFromProject || firmwareIdFromPackage;
                      if (firmwareId) {
                        project.project.watchInfo.firmwareId = firmwareId;
                      }
                    }
                    finishLoad();
                  }).catch(() => {
                    finishLoad();
                  });
                } else {
                  finishLoad();
                }
              } else {
                loading.close();
                next({ path: '/main' });
              }
            } else {
              loading.close();
              next({ path: '/main' });
            }
          });
        } else {
          next({ path: '/main' }); // 则跳转到登录页
        }
      } else {
        next();
      }
      // next();
    }
  }
});

export default router;



// WEBPACK FOOTER //
// ./src/router/index.js