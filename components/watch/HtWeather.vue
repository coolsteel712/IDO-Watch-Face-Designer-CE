<template>
  <div class="image" v-if="control">
    <div class="box" v-for="(el, _el) in control[control.active]" :key="_el">
      <template v-for="(item, index) in el.imgs">
        <img v-if="item.name.split('.')[0] == control.config.dataType" :style="{opacity:control.config.opa / 100}" :src="$store.state.files[item.srcKey]" :key="index" alt="" />
      </template>
    </div>
  </div>
</template>

<script>
export default {
  name: "HtWeather",
  props: {
    control: {
      type: Object,
      default: null,
    },
  },
};
</script>

<style lang="scss" scoped>
.image {
  position: relative;
  width: 100%;
  height: 100%;
  .box {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
}
</style>


// WEBPACK FOOTER //
// src/components/watch/HtWeather.vue