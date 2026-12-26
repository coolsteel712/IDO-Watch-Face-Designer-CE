<template>
  <div class="image" v-if="control">
    <div class="box" v-for="(el, _el) in control[control.active]" :key="_el">
      <img
        :style="{
          opacity:control.config.opa / 100
        }"
        v-for="(item, index) in el.imgs"
        :src="$store.state.files[item.srcKey]"
        :key="index"
        alt=""
      />
    </div>
  </div>
</template>

<script>
export default {
  name: "HtImage",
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
// src/components/watch/HtImge.vue