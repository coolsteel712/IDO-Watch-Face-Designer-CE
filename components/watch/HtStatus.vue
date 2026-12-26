<template>
  <div class="image" v-if="control">
    <div
      class="box"
      v-for="(el, _el) in list"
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
  name: "HtStatus",
  props: {
    control: {
      type: Object,
      default: null,
    },
  },
  computed: {
    list() {
      return this.control[this.control.active].filter((item) => item.active);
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
// src/components/watch/HtStatus.vue