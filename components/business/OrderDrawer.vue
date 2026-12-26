<template>
  <div class="orderDrawer">
    <el-drawer :visible.sync="drawerDatas.drawerVisible" :append-to-body="true" :close-on-press-escape="false" :show-close="false" :with-header="withHeader" size="40%"
      direction="rtl">
      <template slot="title">
        <div class="app-main-title">{{drawerForm.priceListName}}</div>
        <div v-if="drawerForm.type" class="app-main-title">
          <span v-if="drawerForm.type == 1">{{$t('navigation.tyj')}}</span>
          <span v-if="drawerForm.type == 2">{{$t('navigation.yhj')}}</span>
        </div>
      </template>
      <div class="drawerTabs" v-if="!withHeader">
        <el-tabs v-model="activeName" type="card" @tab-click="handleTabsClick">
          <el-tab-pane v-for="item in drawerTabsDatas" :label="$options.filters.platformType(item.platformType)" :name="item.platformType"
            :key="item.platformType">{{item.payPriceList.priceListName}}</el-tab-pane>
        </el-tabs>
      </div>
      <div class="topItem">
        <div class="labelItems">
          <label>{{$t('navigation.jgbmc')}}</label>
          <span>{{ drawerForm.priceListName }}</span>
        </div>
        <div class="labelItems">
          <label>{{$t('navigation.zhuangtai')}}</label>
          <span>{{ drawerForm.enabled? $t('navigation.shangjia') : $t('navigation.xiajia')}}</span>
        </div>
        <div class="labelItems">
          <label>{{$t('navigation.cjsj')}}</label>
          <span>{{ drawerForm.createdAt }}</span>
        </div>
        <div class="labelItems">
          <label>{{$t('navigation.gxsj')}}</label>
          <span>{{ drawerForm.updatedAt }}</span>
        </div>
        <div class="labelItems">
          <label>{{$t('navigation.pingtai')}}</label>
          <span>{{ drawerForm.platformType | platformType }}</span>
        </div>
        <div class="labelItems">
          <label>SKU：</label>
          <span>{{ drawerForm.sku }}</span>
        </div>
        <div class="labelItems">
          <label>{{$t('navigation.beizhu')}}</label>
          <span>{{ drawerForm.remark }}</span>
        </div>
      </div>
      <div class="itemContent">
        <h4>{{$t('navigation.bzdj')}}</h4>
        <el-table :data="drawerForm.payCurrencyPrices">
          <el-table-column :label="$t('navigation.bizhong')" align="center">
            <template slot-scope="scope">
              {{ scope.row.currency && scope.row.currency.currencyName }}
            </template>
          </el-table-column>
          <el-table-column :label="$t('navigation.daima')" align="center">
            <template slot-scope="scope">
              {{ scope.row.currency && scope.row.currency.currencyCode }}
            </template>
          </el-table-column>
          <el-table-column :label="$t('navigation.dingjia')" align="center" sortable prop="price"></el-table-column>
          <el-table-column :label="$t('navigation.gxsj')" align="center">
            <template slot-scope="scope">
              {{ scope.row.updatedAt }}
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-drawer>
  </div>
</template>
<script>
import ApiService from "@/service/ApiService";

export default {
  props: {
    drawerDatas: {
      type: Object,
    },
    withHeader: {
      type: Boolean,
      default: true,
    },
    drawerTabsDatas: {},
    drawerVersion: {},
  },
  data() {
    return {
      drawerForm: {},
      activeName: "",
    };
  },
  watch: {
    "drawerDatas.drawerVisible": {
      handler: function (val, oldVal) {
        if (val === true) {
          //  调用价格表接口
          this.getPriceDetail(this.drawerDatas.drawerId);
          if (!this.withHeader) {
            this.activeName = this.drawerTabsDatas[0].platformType;
          }
        }
      },
    },
  },
  filters: {
    platformType: (value) => {
      let type;
      switch (value) {
        case "GOOGLE_PLAY":
          type = "Google play";
          break;
        case "APP_STORE":
          type = "App Store";
          break;
      }
      return type;
    },
  },
  mounted() {},
  methods: {
    handleTabsClick(tab) {
      this.activeName = tab.name;
      let id = this.drawerTabsDatas.find(
        (item) => item.platformType === tab.name
      ).priceListId;
      this.getPriceDetail(id, this.drawerDatas.version);
    },
    async getPriceDetail(id) {
      let res = await ApiService.priceListDetail({ id});
      try {
        let { resStatus, message, result } = res;
        if (resStatus !== 200) throw Error(resStatus + ": " + message);
        if (!result) {
          throw Error("接口返回数据为空");
        }
        this.drawerForm = result;
      } catch (err) {
        console.error(err);
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.orderDrawer{
  background: #242424;
}
.topItem {
  display: flex;
  align-items: center;
  font-size: 16px;
  width: 100%;
  justify-content: space-between;
  padding: 25px 0 10px;
  flex-wrap: wrap;
  .labelItems {
    width: 40%;
    padding: 15px 0 15px 15px;
    ::v-deep .el-button--text {
      font-size: 16px;
    }
  }
}
.itemContent {
  h4 {
    padding: 10px;
    font-size: 18px;
    font-weight: bold;
    background-color: #343434;
  }
  ::v-deep .el-table__cell{
    background-color: #444 !important;
    color: #eee;
  }
}

::v-deep .el-drawer{
  background: #343434;
  color: #eee;
}

::v-deep .app-main-title{
  color: #eee;
}

::v-deep .el-drawer__header {
  font-size: 18px;
}
.drawerTabs {
  display: flex;
  padding: 18px 16px 0;
  ::v-deep .el-tab-pane {
    font-size: 16px;
  }
}
</style>


// WEBPACK FOOTER //
// src/components/business/OrderDrawer.vue