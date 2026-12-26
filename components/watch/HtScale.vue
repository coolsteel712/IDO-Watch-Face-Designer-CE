<template>
  <div class="scale" v-if="control">
    <div
      style="overflow: hidden"
      v-for="(el, _el) in control[control.active]"
      :key="_el"
    >
      <img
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
  name: "HtScale",
  props: {
    control: {
      type: Object,
      default: null,
    },
  },
};
</script>

<style lang="scss" scoped>
.scale {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>


// WEBPACK FOOTER //
// src/components/watch/HtScale.vue