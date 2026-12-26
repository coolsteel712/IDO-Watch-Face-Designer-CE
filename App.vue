<template>
  <div id="app">
    <Navigation />
    <SubmitTestDialog />
    <div id="content">
      <router-view />
    </div>
  </div>
</template>

<script>
import Navigation from "@/components/Navigation.vue";
import SubmitTestDialog from "@/components/submitTest/SubmitTestDialog.vue";
export default {
  name: "App",
  components: { Navigation, SubmitTestDialog },
  data() {
    return {
      isMac: /macintosh|mac os x/i.test(navigator.userAgent),
    };
  },
  created() {
    if (!this.isMac) {
      import("./styles/reset_windows.css");
    }
  },
};
</script>

<style>
html,
p {
  padding: 0;
  margin: 0;
  width: 100%;
  height: 100%;
}
#app {
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 1024px;
}
#content {
  background: #242424;
  position: absolute;
  top: 60px;
  bottom: 0;
  width: 100%;
}
</style>



// WEBPACK FOOTER //
// src/App.vue