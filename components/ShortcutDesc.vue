<template>
  <div class="shortcut-desc">
    <el-dialog :title="isMac ? $t('shortcutDesc.macczxtkjj') : $t('shortcutDesc.winczxtkjj')" :visible.sync="show" width="50%" :before-close="handleClose">
      <el-row :gutter="20">
        <el-col :span="24" v-if="isMac">
          <el-table :data="macData">
            <el-table-column width="120" :label="$t('shortcutDesc.xuhao')" type="index" align="center"></el-table-column>
            <el-table-column :label="$t('shortcutDesc.mingcheng')" prop="name" align="center"></el-table-column>
            <el-table-column :label="$t('shortcutDesc.kuaijiejian')" prop="value" align="center"></el-table-column>
          </el-table>
        </el-col>
        <el-col :span="24" v-if="!isMac">
          <el-table :data="windowData">
            <el-table-column width="120" :label="$t('shortcutDesc.xuhao')" type="index" align="center"></el-table-column>
            <el-table-column :label="$t('shortcutDesc.mingcheng')" prop="name" align="center"></el-table-column>
            <el-table-column :label="$t('shortcutDesc.kuaijiejian')" prop="value" align="center"></el-table-column>
          </el-table>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isMac: /macintosh|mac os x/i.test(navigator.userAgent),
      dialogVisible: true,
      macData: [
        { name: this.$t("shortcutDesc.fuzhikongjian"), value: "command+C" },
        { name: this.$t("shortcutDesc.zhantiekongjian"), value: "command+V" },
        { name: this.$t("shortcutDesc.shanchukongjian"), value: "Delete" },
        { name: this.$t("shortcutDesc.quanxuan"), value: "command+A" },
        { name: this.$t("shortcutDesc.fangdashichuang"), value: "command+“+”" },
        {
          name: this.$t("shortcutDesc.suoxiaoshichuang"),
          value: "command+“-”",
        },
        { name: this.$t("shortcutDesc.quxiaoxuanze"), value: "command+D" },
        {
          name: this.$t("shortcutDesc.yizhixiayituceng"),
          value: "command+“]”",
        },
        {
          name: this.$t("shortcutDesc.yizhishangyituceng"),
          value: "command+“[”",
        },
        { name: this.$t("shortcutDesc.fanxuan"), value: "command+F7" },
        { name: this.$t("shortcutDesc.fanhuishangyibu"), value: "command+Z" },
        { name: this.$t("shortcutDesc.fanhuixiayibu"), value: "command+B" },
        { name: this.$t("shortcutDesc.dakaiwenjian"), value: "command+O" },
        { name: this.$t("shortcutDesc.guanbiwenjian"), value: "shit+W" },
        { name: this.$t("shortcutDesc.baocunwenjian"), value: "command+S" },
        { name: this.$t("shortcutDesc.tuichuxitong"), value: "shit+Q" },
        { name: this.$t("shortcutDesc.hebingdazu"), value: "command+E" },
      ],
      windowData: [
        { name: this.$t("shortcutDesc.fuzhikongjian"), value: "Ctrl+C" },
        { name: this.$t("shortcutDesc.zhantiekongjian"), value: "Ctrl+V" },
        { name: this.$t("shortcutDesc.shanchukongjian"), value: "Delete" },
        { name: this.$t("shortcutDesc.quanxuan"), value: "Ctrl+A" },
        { name: this.$t("shortcutDesc.fangdashichuang"), value: "Ctrl+“+”" },
        { name: this.$t("shortcutDesc.suoxiaoshichuang"), value: "Ctrl+“-”" },
        { name: this.$t("shortcutDesc.quxiaoxuanze"), value: "Ctrl+D" },
        { name: this.$t("shortcutDesc.yizhixiayituceng"), value: "Ctrl+“]”" },
        { name: this.$t("shortcutDesc.yizhishangyituceng"), value: "Ctrl+“[”" },
        { name: this.$t("shortcutDesc.fanxuan"), value: "Ctrl+F7" },
        { name: this.$t("shortcutDesc.fanhuishangyibu"), value: "Ctrl+Z" },
        { name: this.$t("shortcutDesc.fanhuixiayibu"), value: "Ctrl+B" },
        { name: this.$t("shortcutDesc.dakaiwenjian"), value: "Ctrl+O" },
        { name: this.$t("shortcutDesc.guanbiwenjian"), value: "shit+W" },
        { name: this.$t("shortcutDesc.baocunwenjian"), value: "Ctrl+S" },
        { name: this.$t("shortcutDesc.tuichuxitong"), value: "shit+Q" },
        { name: this.$t("shortcutDesc.hebingdazu"), value: "Ctrl+E" },
      ],
    };
  },
  props: {
    show: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    handleClose() {
      this.$emit("change", false);
    },
  },
};
</script>

<style lang="scss" scoped>
.shortcut-desc {
  position: relative;
  p {
    color: #fff;
    font-weight: bold;
    font-size: 16px;
    margin-bottom: 20px;
  }
}

::v-deep .el-dialog__body {
  padding: 10px;
}
::v-deep .el-table,
.el-table__expanded-cell {
  background: transparent;
}
::v-deep .el-table tr,
::v-deep .el-table th.el-table__cell {
  background: transparent;
}
::v-deep .el-table tr:hover {
  color: #666;
}
::v-deep .el-table td.el-table__cell,
.el-table th.el-table__cell.is-leaf {
  border-bottom: 1px solid #454545;
}
::v-deep .el-table thead,
::v-deep .el-table {
  color: #fff;
}
</style>



// WEBPACK FOOTER //
// src/components/ShortcutDesc.vue