<template>
  <div class="layer-item-box" id="layer_item_box">
    <div v-for="(item, index) in copyLayer" :key="item.id" :draggable="keyboard && !item.lock" @dragstart="handleDragStart($event, item)"
      @dragover.prevent="handleDragOver($event, index)" @dragenter="handleDragEnter($event, item, index)" @dragend="handleDragEnd(item)" class="layer-item"
      @click.stop="selectLayer(item)">
      <div @contextmenu.prevent="rightClick($event, index, item)" style="position: relative" :class="{
          'active': checkedLayer.includes(item.id),
          'group':
            item.groupId &&
            item.type != 'group' &&
            (item.type == 'pointer' ||
              item.type == 'clock' ||
              item.type == 'date' ||
              item.type == 'data' ||
              item.type == 'combine_widget' ||
              item.type == 'ring3' ||
              item.type == 'dataPointer'),
        }" v-if="item.showMenu || item.type == 'group'">
        <!-- icon -->
        <div class="icon">
          <!-- 组合收缩 -->
          <i v-if="item.type == 'group'" style="padding: 4px" :class="{
              'el-icon-caret-bottom': item.showMenu,
              'el-icon-caret-right': !item.showMenu,
            }"></i>
          <!-- 非组合收缩 -->
          <i v-if="
              item.type != 'group' &&
              item[item.active].length > 0 &&
              (item.type == 'pointer' ||
                item.type == 'clock' ||
                item.type == 'date' ||
                item.type == 'data' ||
                item.type == 'combine_widget' ||
                item.type == 'dataPointer' ||
                item.type == 'ring3')
            " style="padding: 4px" :class="{
              'el-icon-caret-bottom': item.showChild,
              'el-icon-caret-right': !item.showChild,
            }" @click.stop="hideChild(item)"></i>
        </div>
        <!-- img -->
        <div class="img">
          <i v-if="item.type == 'group'" class="el-icon-folder-opened"></i>
          <img v-if="item.type != 'group'" :src="require('@/assets/icon/' + getIcon(item.type,item) + '.svg')" style="width: 22px; margin: -5px 0" />
        </div>
        <!-- title -->
        <div class="title">
          <span v-if="inputId != item.id" @dblclick.stop="selectChangeName(item, item.id, index)">{{ menusNameObj[item.tag] || menusNameObj[item.type] }}</span>
          <el-input :ref="'input_' + index" v-if="inputId != 'null' && inputId == item.id" v-model="item.name" autofocus="true" @click.stop="onInput()"
            @blur="changeName(item)" @input="onInput()"></el-input>
        </div>

        <div class="icon-group">
          <!-- <i
            @click.stop="deleteLayer(item)"
            :class="{ disabled: item.lock }"
            class="el-icon-delete"
          ></i> -->
          <img src="@/assets/icon/icon_delete.svg" @click.stop="deleteLayer(item)" :class="{ disabled: item.lock }" alt="" />
          <img :src="
              require('@/assets/icon/' +
                (item.lock ? 'icon_locking' : 'icon_explain') +
                '.svg')
            " @click.stop="changeLayerLock(item)" alt="" />
          <img :class="{ 'disabled': item.lock }" :src="
              require('@/assets/icon/' +
                (item.show ? 'icon_show' : 'icon_hide') +
                '.svg')
            " @click.stop="changeLayerStatus(item)" alt="" />
        </div>
      </div>

      <!-- 子控件 -->
      <div @contextmenu.prevent="rightClick()" v-if="
          item.type != 'group' &&
          item[item.active].length > 0 &&
          item.showMenu &&
          item.showChild &&
          (item.type == 'pointer' ||
            item.type == 'clock' ||
            item.type == 'date' ||
            item.type == 'data' ||
            item.type == 'combine_widget' ||
            item.type == 'ring3')
        " style="color: #ccc">
        <div v-for="(sub, _sub) in item[item.active]" :key="_sub" v-show="sub.show" @click.stop="selectChildLayer(sub, _sub, item)"
          :style="{ paddingLeft: item.groupId ? '50px' : '30px' }" :class="{ selectChild: checkedChildLayer.includes(sub.id) }" style="margin-top: 5px">
          <span style="float: left; font-size: 20px; margin: -2px 8px -2px 0">·</span>
          {{ childMenusNameObj[item.type + sub.type] }}
          <div class="icon-group" v-if="item.type == 'pointer'">
            <img :src="
                require('@/assets/icon/' +
                  (sub.showChild ? 'icon_show' : 'icon_hide') +
                  '.svg')
              " @click.stop="changeLayerChildStatus(item, _sub)" alt="" />
          </div>
        </div>
      </div>
    </div>

    <div class="layer-menu" ref="layerMenu" v-if="copyLayer.length">
      <div class="layer-menu_item" @click.stop="clickMenu(1)">{{$t('layer.xiangshangyidong')}}</div>
      <div class="layer-menu_item" @click.stop="clickMenu(2)">{{$t('layer.xiangxiayidong')}}</div>
      <div class="layer-menu_item" @click.stop="clickMenu(3)">{{$t('layer.yidaodingceng')}}</div>
      <div class="layer-menu_item" @click.stop="clickMenu(4)">{{$t('layer.yidaodiceng')}}</div>
      <el-divider></el-divider>
      <div class="layer-menu_item" @click.stop="clickMenu(5)">{{$t('layer.fuzhi')}}</div>
      <div class="layer-menu_item" @click.stop="clickMenu(6)">{{$t('layer.zhantie')}}</div>
      <div class="layer-menu_item" @click.stop="clickMenu(7)">{{$t('layer.shanchu')}}</div>
      <div class="layer-menu_item" @click.stop="clickMenu(8)">{{$t('layer.chongmingming')}}</div>
      <div class="layer-menu_item" @click.stop="clickMenu(9)">
        {{
          rightSelectIndex != null &&
          copyLayer[rightSelectIndex].type == "group"
            ? this.$t('layer.quxiaodazu')
            : this.$t('layer.dazu')
        }}
      </div>
      <el-divider></el-divider>
      <div class="layer-menu_item" @click.stop="clickMenu(10)">{{$t('layer.suodingjiesuo')}}</div>
      <div class="layer-menu_item" @click.stop="clickMenu(11)">{{$t('layer.xianshiyingcang')}}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: "layer",
  data() {
    return {
      inputId: null,
      dragging: null,
      rightSelectIndex: null,
      draggNewList: [],
      copyLayer: [],
      menus: [
        // { type: "background", icon: "icon_bg" },
        {
          type: "pointer",
          icon: "icon_pointer",
        },
        {
          type: "scale",
          icon: "icon_scale",
        },
        {
          type: "clock",
          icon: "icon_clock",
        },
        { type: "date", icon: "icon_date" },
        { type: "data", icon: "icon_data" },
        { type: "combine_widget", icon: "icon_combineWidget" },
        {
          type: "dataPointer",
          icon: "icon_dataPointer",
        },
        {
          type: "ring",
          icon: "icon_ring",
        },
        {
          type: "meter",
          icon: "icon_meter",
        },
        {
          type: "ring3",
          icon: "icon_ring3",
        },
        {
          type: "progressbar",
          icon: "icon_progressbar",
        },
        {
          type: "customProgress",
          icon: "icon_customProgress",
        },
        {
          type: "anima",
          icon: "icon_anima",
        },
        { type: "image", icon: "icon_image" },
        {
          type: "shortcut",
          icon: "icon_shortcut",
        },
        { type: "hour", icon: "icon_img" },
        { type: "minute", icon: "icon_img" },
        { type: "second", icon: "icon_img" },
        {
          type: "status",
          icon: "icon_status",
        },
        {
          type: "weather",
          icon: "icon_weather",
        },
      ],
      menusNameObj: {
        pointer: this.$t("asideMenu.biaopanzhizhen"),
        scale: this.$t("asideMenu.biaopankedu"),
        clock: this.$t("asideMenu.shuzishizhong"),
        date: this.$t("asideMenu.riqi"),
        data: this.$t("asideMenu.shuzi"),
        combine_widget: this.$t("asideMenu.shuzizuhe"),
        dataPointer: this.$t("asideMenu.tuxing"),
        ring: this.$t("asideMenu.huanxingjindu"),
        meter: this.$t("asideMenu.kedujindu"),
        ring3: this.$t("asideMenu.sanhuan"),
        progressbar: this.$t("asideMenu.xianxingjindu"),
        customProgress: this.$t("asideMenu.zidingyijindu"),
        anima: this.$t("asideMenu.donghua"),
        image: this.$t("asideMenu.tuxiang"),
        shortcut: this.$t("asideMenu.kuaijiejian"),
        status: this.$t("asideMenu.biaopzhuangtai"),
        weather: this.$t("asideMenu.tianqi"),
      },
      childMenusNameObj: {
        pointerhour: this.$t("watchConfig.shizhen"),
        pointerminute: this.$t("watchConfig.fenzhen"),
        pointersecond: this.$t("watchConfig.miaozhen"),
        clocktime: this.$t("watchConfig.shifen"),
        clockhour: this.$t("watchConfig.shi"),
        clockminute: this.$t("watchConfig.fen"),
        clocksecond: this.$t("watchConfig.miao"),
        datedate: this.$t("watchConfig.yueri"),
        dateyear: this.$t("watchConfig.nian"),
        datemonth: this.$t("watchConfig.yue"),
        dateday: this.$t("watchConfig.ri"),
        datecombine_widget_yue: this.$t("watchConfig.yue"),
        datecombine_widget_ri: this.$t("watchConfig.ri"),
        dateweek: this.$t("watchConfig.xingqi"),
        datanumber: this.$t("watchConfig.shuzi"),
        dataunits: this.$t("watchConfig.danwei"),
        combine_widgetnumber: this.$t("watchConfig.shuzi"),
        combine_widgeticon: this.$t("watchConfig.tubiao"),
        combine_widgetunits: this.$t("watchConfig.danwei"),
        ring3calorie: this.$t("watchConfig.mubiaokaluli"),
        ring3exercise: this.$t("watchConfig.mubiaoduanlianshichang"),
        ring3walk: this.$t("watchConfig.mubiaozoudongshichang"),
      },
    };
  },
  watch: {
    layer: function () {
      this.initLayer();
    },
    "$store.state.user.language"() {
      this.menusNameObj = {
        pointer: this.$t("asideMenu.biaopanzhizhen"),
        scale: this.$t("asideMenu.biaopankedu"),
        clock: this.$t("asideMenu.shuzishizhong"),
        date: this.$t("asideMenu.riqi"),
        data: this.$t("asideMenu.shuzi"),
        combine_widget: this.$t("asideMenu.shuzizuhe"),
        dataPointer: this.$t("asideMenu.tuxing"),
        ring: this.$t("asideMenu.huanxingjindu"),
        meter: this.$t("asideMenu.kedujindu"),
        ring3: this.$t("asideMenu.sanhuan"),
        progressbar: this.$t("asideMenu.xianxingjindu"),
        customProgress: this.$t("asideMenu.zidingyijindu"),
        anima: this.$t("asideMenu.donghua"),
        image: this.$t("asideMenu.tuxiang"),
        shortcut: this.$t("asideMenu.kuaijiejian"),
        status: this.$t("asideMenu.biaopzhuangtai"),
      };
      this.childMenusNameObj = {
        pointerhour: this.$t("watchConfig.shizhen"),
        pointerminute: this.$t("watchConfig.fenzhen"),
        pointersecond: this.$t("watchConfig.miaozhen"),
        clocktime: this.$t("watchConfig.shifen"),
        clockhour: this.$t("watchConfig.shi"),
        clockminute: this.$t("watchConfig.fen"),
        clocksecond: this.$t("watchConfig.miao"),
        datedate: this.$t("watchConfig.yueri"),
        dateyear: this.$t("watchConfig.nian"),
        datemonth: this.$t("watchConfig.yue"),
        dateday: this.$t("watchConfig.ri"),
        datecombine_widget_yue: this.$t("watchConfig.yue"),
        datecombine_widget_ri: this.$t("watchConfig.ri"),
        dateweek: this.$t("watchConfig.xingqi"),
        datanumber: this.$t("watchConfig.shuzi"),
        dataunits: this.$t("watchConfig.danwei"),
        combine_widgetnumber: this.$t("watchConfig.shuzi"),
        combine_widgeticon: this.$t("watchConfig.tubiao"),
        ring3calorie: this.$t("watchConfig.mubiaokaluli"),
        ring3exercise: this.$t("watchConfig.mubiaoduanlianshichang"),
        ring3walk: this.$t("watchConfig.mubiaozoudongshichang"),
      };
    },
  },
  computed: {
    keyboard() {
      return this.$store.state.keyboard;
    },
    checkedChildLayer() {
      return this.$store.state.checkedChildLayer;
    },
    checkedLayer() {
      return this.$store.state.checkedLayer;
    },
    pressing() {
      return this.$store.state.pressing;
    },
    edit() {
      return this.$store.state.edit;
    },
    layer() {
      return this.$store.state.isAodDial && this.$store.state.aodDialActive == 2 ? this.$store.state.aodLayer : this.$store.state.layer;
    },
  },
  created() {
    this.initLayer();
  },
  methods: {
    hideChild(layer) {
      this.hideMenu();
      this.copyLayer.forEach((el) => {
        if (layer.id == el.id) {
          el.showChild = !layer.showChild;
        }
      });
      this.resetStore([...this.copyLayer]);
    },
    getIcon(type, item) {
      const menu = this.menus.find((el) => {
        if (type != "image") {
          return el.type == type;
        } else {
          return el.type == item.tag;
        }
      });
      return menu ? menu.icon : "";
    },
    getName(type, item) {
      const menu = this.menus.find((el) => {
        if (type != "image") {
          return el.type == type;
        } else {
          return el.type == item.tag;
        }
      });
      return menu ? menu.name : "";
    },
    // 打组分类
    initLayer() {
      // return
      let layer = JSON.parse(JSON.stringify(this.layer));
      const groups = [...new Set(layer.map((el) => el.groupId))].filter(
        (el) => el
      );
      let copyLayer = [];
      let hasPushGroup = [];
      layer.forEach((el) => {
        groups.forEach((item) => {
          if (el.groupId == item && !hasPushGroup.includes(item)) {
            let showStatus = [
              ...new Set(
                layer
                  .filter((val) => val.groupId == item)
                  .map((val) => val.show)
              ),
            ];
            let lockStatus = [
              ...new Set(
                layer
                  .filter((val) => val.groupId == item)
                  .map((val) => val.lock)
              ),
            ];
            copyLayer.push({
              name: el.groupName,
              id: el.groupId,
              groupId: el.groupId,
              lock: lockStatus.length == 1 ? lockStatus[0] : false,
              show: showStatus.length == 1 ? showStatus[0] : true,
              type: "group",
              showMenu: true,
            });
            hasPushGroup.push(item);
          }
        });
        if (el.type != "group") {
          el[el.active] = el[el.active].map((item) => {
            return {
              ...item,
              showMenu: Object.keys(el).includes("showMenu")
                ? el.showMenu
                : true,
            };
          });
        }
        copyLayer.push({
          ...el,
          showChild: Object.keys(el).includes("showChild")
            ? el.showChild
            : false,
          showMenu: Object.keys(el).includes("showMenu") ? el.showMenu : true,
        });
      });
      this.copyLayer = [...copyLayer];
    },
    clickMenu(type) {
      this.hideMenu();
      let newLayer = [];
      let status = true;
      if (this.checkedLayer.length > 1) {
        if (type == 1 || type == 2 || type == 3 || type == 4) {
          status = false;
          this.$message(this.$t("layer.bnplydtc"));
        }
        if (type == 5) {
          status = false;
          this.$message(this.$t("layer.bnplfztc"));
        }
        if (type == 6) {
          status = false;
          this.$message(this.$t("layer.bnplzttc"));
        }
        if (type == 8) {
          status = false;
          this.$message(this.$t("layer.bnplxgmc"));
        }
        if (type == 10) {
          status = false;
          this.$message(this.$t("layer.bnplsdjs"));
        }
        if (type == 11) {
          status = false;
          this.$message(this.$t("layer.bnplxsyc"));
        }
      }
      if (!status) return;
      // if (this.checkedLayer.length && type != 9) return;
      switch (type) {
        case 1: //向上移动
          if (
            !this.rightSelectIndex ||
            this.copyLayer[this.rightSelectIndex].lock
          )
            return;
          this.dragging = this.copyLayer[this.rightSelectIndex];
          this.handleDragEnd(this.copyLayer[this.rightSelectIndex - 1]);
          break;
        case 2: //向下移动
          if (
            this.rightSelectIndex == this.copyLayer.length - 1 ||
            this.copyLayer[this.rightSelectIndex].lock
          )
            return;
          this.dragging = this.copyLayer[this.rightSelectIndex];
          this.handleDragEnd(this.copyLayer[this.rightSelectIndex + 1]);
          break;
        case 3: //移到顶层
          if (this.copyLayer[this.rightSelectIndex].lock) return;
          this.dragging = this.copyLayer[this.rightSelectIndex];
          this.handleDragEnd(this.copyLayer[0]);
          break;
        case 4: //移到地层
          if (this.copyLayer[this.rightSelectIndex].lock) return;
          this.dragging = this.copyLayer[this.rightSelectIndex];
          this.handleDragEnd(this.copyLayer[this.copyLayer.length - 1]);
          break;
        case 5: //复制
          if (this.copyLayer[this.rightSelectIndex].type == "background") {
            this.$message(this.$t("layer.bjtznyyg"));
            return;
          }
          // if (this.project.watchInfo.projectType == 1 && !this.$store.state.isLvgl) {//即doui项目不允许复制
          //   this.$message(this.$t("keyboard.byxfzkj"));
          //   return;
          // }
          this.HandleCopy();
          break;
        case 6: //粘贴
          if (
            this.$store.state.copyComponents &&
            Object.keys(this.$store.state.copyComponents).length
          ) {
            let layer = JSON.parse(
              JSON.stringify(this.$store.state.copyComponents)
            );
            if (
              this.project.watchInfo.projectType != 3 && 
              this.layer.find((el) => el.type == "anima") &&
              layer.type == "anima"
            ) {
              this.$message(this.$t("layer.zntjygdh"));
              return;
            }
            if (
              layer.type == "clock" &&
              layer.config.sjxx != null &&
              layer.config.sjxx.length > 0
            ) {
              this.$message(this.$t("layer.apmznyyg"));
              return;
            }

            if (this.project.watchInfo.projectType != 3 && layer.type == "date" && layer.config.week) {
              this.$message(this.$t("layer.xqznyyg"));
              return;
            }

            if (layer.type == "date" && layer.config.sjgs == 3) {
              this.$message(this.$t("layer.yfznyyg"));
              return;
            }

            // if (this.project.watchInfo.projectType == 1 && !this.$store.state.isLvgl) {//即doui项目不允许复制
            //   this.$message(this.$t("keyboard.byxfzkj"));
            //   return;
            // }

            layer.id = Math.random() + "";
            this.$store.dispatch("changeEdit", layer);
            this.$store.dispatch("addLayer", layer);
          }
          break;
        case 7: //删除
          newLayer = this.copyLayer.filter(
            (el) => !this.checkedLayer.includes(el.id)
          );
          this.resetStore(newLayer);
          break;
        case 8: //重命名
          this.selectChangeName(
            this.copyLayer[this.rightSelectIndex],
            this.copyLayer[this.rightSelectIndex].id,
            this.rightSelectIndex
          );
          break;
        case 9: //打组
          if (this.copyLayer[this.rightSelectIndex].type == "group") {
            let _newLayer = [];
            this.copyLayer.forEach((el) => {
              if (el.groupId == this.copyLayer[this.rightSelectIndex].groupId) {
                _newLayer.push({
                  ...el,
                  groupId: null,
                  groupName: null,
                });
              } else {
                _newLayer.push(el);
              }
            });
            this.resetStore(_newLayer);
          } else {
            let limit = false;
            this.copyLayer.forEach((el) => {
              if (this.checkedLayer.includes(el.id) && el.groupId) {
                limit = true;
              }
            });
            if (limit) {
              this.$message(this.$t("layer.zhbyydz"));
              return;
            }
            const groupId = "group_" + Math.random();
            let groupArry = this.copyLayer
              .filter((el) => this.checkedLayer.includes(el.id))
              .map((el) => {
                return {
                  ...el,
                  groupId: groupId,
                  groupName: this.$t("layer.zh"),
                };
              });
            let arry = this.copyLayer.filter(
              (el) => !this.checkedLayer.includes(el.id)
            );
            this.resetStore(groupArry.concat(arry));
          }
          break;
        case 10: //锁定/解锁
          this.changeLayerLock(this.copyLayer[this.rightSelectIndex]);
          break;
        case 11: //显示/隐藏
          this.changeLayerStatus(this.copyLayer[this.rightSelectIndex]);
          break;
      }
      this.rightSelectIndex = null;
    },
    HandleCopy() {
      // 日期、数字控件，复制时，保留共用素材
      if (
        this.copyLayer[this.rightSelectIndex].type == "date" ||
        this.copyLayer[this.rightSelectIndex].type == "clock"
      ) {
        let copyEdit = JSON.parse(
          JSON.stringify(this.copyLayer[this.rightSelectIndex])
        );
        let sjgs = copyEdit.config.sjgs;
        let sjgsType;
        if (this.copyLayer[this.rightSelectIndex].type == "clock") {
          sjgsType = {
            2: "time",
            5: "hour",
            6: "minute",
            7: "second",
          };
        }
        if (this.copyLayer[this.rightSelectIndex].type == "date") {
          sjgsType = {
            1: "date",
            2: "year",
            3: "month",
            4: "day",
          };
        }
        let activeArr = copyEdit[copyEdit.active].filter(
          (item) => item.type == sjgsType[sjgs]
        );
        if (sjgs && activeArr.length > 0 && activeArr[0].imgs.length > 0) {
          copyEdit.config.publicImgs = activeArr[0].imgs;
          copyEdit.config.publicImgGroup = activeArr[0].imgGroup;
        }
        this.$store.dispatch("setCopyComponents", copyEdit);
      } else {
        this.$store.dispatch(
          "setCopyComponents",
          this.copyLayer[this.rightSelectIndex]
        );
      }
      this.$message(this.$t("layer.fuzhichenggong"));
    },
    rightClick(e, index, layer) {
      if (!e) return;
      if (layer.type != "group" && !this.checkedLayer.includes(layer.id)) {
        this.$store.dispatch("setCheckedChildLayer", []);
        this.$store.dispatch("setCheckedLayer", [layer.id]);
        this.$store.dispatch("changeEdit", layer);
      }
      this.rightSelectIndex = index;
      this.$refs.layerMenu.style.bottom =
        document.body.clientHeight - e.pageY + "px";
      // this.$refs.layerMenu.style.left = e.pageX + 10 + "px";
      this.$refs.layerMenu.style.display = "block";
      document.addEventListener("click", this.hideMenu);
    },
    hideMenu() {
      if (this.$refs.layerMenu) {
        this.$refs.layerMenu.style.display = "none";
      }
      document.removeEventListener("click", this.hideMenu);
    },
    onInput() {
      this.$forceUpdate();
    },
    handleDragStart(e, item) {
      this.dragging = item;
    },
    handleDragEnd() {
      this.dragging = null;
      this.resetStore(this.copyLayer);
    },
    handleDragOver(e) {
      e.dataTransfer.dropEffect = "move"; // e.dataTransfer.dropEffect="move";//在dragenter中针对放置目标来设置!
    },
    handleDragEnter(e, item) {
      e.dataTransfer.effectAllowed = "move"; //为需要移动的元素设置dragstart事件
      if (
        item.id == this.dragging.id ||
        item.type == "group" ||
        this.dragging.type == "group" ||
        item.lock ||
        this.dragging.lock
      ) {
        return;
      }
      let newItems = [...this.copyLayer];
      // 非组合进组
      if (item.groupId) {
        this.dragging.groupId = item.groupId;
        this.dragging.groupName = item.groupName;
        newItems.forEach((el) => {
          if (el.id == this.dragging.groupId) {
            el.groupId = item.groupId;
            el.groupName = item.groupName;
          }
        });
      }
      // 组合出组
      if (!item.groupId) {
        this.dragging.groupId = null;
        this.dragging.groupName = null;
        newItems.forEach((el) => {
          if (el.id == this.dragging.groupId) {
            el.groupId = null;
            el.groupName = null;
          }
        });
      }
      let src = newItems.indexOf(this.dragging);
      let dst = newItems.indexOf(item);
      newItems.splice(dst, 0, ...newItems.splice(src, 1));
      this.copyLayer = newItems;
    },
    selectChangeName(layer, id, index) {
      this.hideMenu();
      if (!layer.lock) {
        this.inputId = id;
        this.$nextTick(() => {
          this.$refs["input_" + index][0].focus();
        });
        this.$store.dispatch("setKeyboard", false);
      } else {
        this.inputId = null;
      }
    },
    changeName(layer) {
      this.inputId = null;
      this.$store.dispatch("setKeyboard", true);
      if (layer.type == "group") {
        const data = JSON.parse(JSON.stringify(this.copyLayer));
        data.forEach((el) => {
          if (layer.id == el.groupId) {
            el.groupName = layer.name;
          }
        });
        this.resetStore(data);
      } else {
        this.$store.dispatch("changeLayer", layer);
      }
    },
    selectChildLayer(subLayer, subIndex, layer) {
      this.hideMenu();
      let checkedChildLayer = [...this.checkedChildLayer];
      if (this.pressing) {
        if (checkedChildLayer.length) {
          if (checkedChildLayer[0].indexOf(layer.id) != -1) {
            if (checkedChildLayer.includes(subLayer.id)) {
              checkedChildLayer = checkedChildLayer.filter(
                (el) => el != subLayer.id
              );
            } else {
              checkedChildLayer.push(subLayer.id);
            }
          } else {
            checkedChildLayer = [subLayer.id];
          }
        } else {
          checkedChildLayer.push(subLayer.id);
        }
      } else {
        checkedChildLayer = [subLayer.id];
      }
      if (layer.type == "data" && layer.config.follow == 1) {
        layer.select = 0;
      } else {
        layer.select = subIndex;
      }
      this.$store.dispatch("changeLayer", layer);
      this.$store.dispatch("changeEdit", layer);
      this.$store.dispatch("setCheckedLayer", []);
      this.$store.dispatch("setCheckedChildLayer", checkedChildLayer);
    },
    selectLayer(layer) {
      this.hideMenu();
      if (layer.type == "group") {
        this.copyLayer.forEach((el) => {
          if (el.id == layer.id || el.groupId == layer.groupId) {
            el.showMenu = !el.showMenu;
          }
        });
        this.$forceUpdate();
        return;
      }
      if (this.pressing) {
        let checkedLayer = [...this.checkedLayer];
        if (this.checkedLayer.includes(layer.id)) {
          checkedLayer = checkedLayer.filter((el) => el != layer.id);
        } else {
          checkedLayer.push(layer.id);
        }
        this.$store.dispatch("setCheckedLayer", checkedLayer);
        if (!Object.keys(this.edit).length) {
          this.$store.dispatch("changeEdit", layer);
        }
      } else {
        layer.select = null;
        this.$store.dispatch("setCheckedLayer", [layer.id]);
        this.$store.dispatch("changeEdit", layer);
      }
      this.$store.dispatch("setCheckedChildLayer", []);
    },
    // 删除图层
    deleteLayer(layer) {
      this.hideMenu();
      if (layer.lock) return;
      let data = JSON.parse(JSON.stringify(this.copyLayer));
      if (layer.type == "group") {
        data = data.filter((el) => el.groupId != layer.id);
        this.resetStore(data);
      } else {
        this.$store.dispatch("deleteLayer", layer);
        if (layer.id == this.edit.id) {
          this.$store.dispatch("changeEdit", {});
        }
      }
    },
    // 锁定图层
    changeLayerLock(layer) {
      this.hideMenu();
      let data = JSON.parse(JSON.stringify(this.copyLayer));
      if (layer.type == "group") {
        data.forEach((el) => {
          if (el.groupId == layer.id) {
            el.lock = !layer.lock;
          }
        });
        this.resetStore(data);
      } else {
        data.forEach((el) => {
          if (el.id == layer.id) {
            el.lock = !el.lock;
            this.$store.dispatch("changeLayer", el);
          }
        });
      }
    },
    // 显示图层
    changeLayerStatus(layer) {
      this.hideMenu();
      if (layer.lock) return;
      let data = JSON.parse(JSON.stringify(this.copyLayer));
      if (layer.type == "group") {
        data.forEach((el) => {
          if (el.groupId == layer.id) {
            el.show = !layer.show;
          }
        });
        this.resetStore(data);
      } else {
        data.forEach((el) => {
          if (el.id == layer.id) {
            el.show = !el.show;
            this.$store.dispatch("changeLayer", el);
          }
        });
      }
    },
    // 显示子图层
    changeLayerChildStatus(layer, index) {
      layer[layer.active][index].showChild =
        !layer[layer.active][index].showChild;
      this.$store.dispatch("changeLayer", layer);
    },

    resetStore(data) {
      data = data.filter((el) => el.type != "group");
      let obj = {
        files: JSON.parse(JSON.stringify(this.$store.state.files)),
        project: JSON.parse(JSON.stringify(this.$store.state.project)),
      };
      if(this.$store.state.isAodDial && this.$store.state.aodDialActive == 2){
        obj.aodLayer = JSON.parse(JSON.stringify(data));
      }else{
        obj.layer = JSON.parse(JSON.stringify(data));
      }
      this.$store.dispatch("resetStore", obj);
    },
  },
};
</script>


<style lang="scss" scoped>
@import "@/styles/layer.scss";
</style>



// WEBPACK FOOTER //
// src/components/Layer.vue