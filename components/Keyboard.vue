<template>
  <div>
    <span v-hotkey="macKeymap" v-if="isMac"> </span>
    <span v-hotkey="windowKeymap" v-else> </span>
  </div>
</template>

<script>
import UIService from "@/service/UIService";
export default {
  data() {
    return {
      isMac: /macintosh|mac os x/i.test(navigator.userAgent),
      isGoOrBack: false,
    };
  },
  watch: {
    // 监听全局项目操作  设置历史数据
    project: function () {
      this.$store.dispatch("createProject", {
        resSize: UIService.countZipSize(this.$store.state),
      });
      if (!this.isGoOrBack) {
        this.$store.dispatch("setHistory", this.$store.state);
        this.$store.dispatch(
          "resetFiles",
          UIService.clearFiles(
            this.$store.state.history,
            this.$store.state.files
          )
        );
      }
    },
    // 监听全局项目操作  设置历史数据
    layer: function () {
      this.$store.dispatch("createProject", {
        resSize: UIService.countZipSize(this.$store.state),
      });
      if (!this.isGoOrBack) {
        this.$store.dispatch("setHistory", this.$store.state);
        this.$store.dispatch(
          "resetFiles",
          UIService.clearFiles(
            this.$store.state.history,
            this.$store.state.files
          )
        );
      }
    },
  },
  methods: {
    // 输入框 / 弹窗打开时屏蔽画布快捷键，避免 Delete 等误删控件
    isEditableTarget(target) {
      if (!target || target === document.body) return false;
      const tag = (target.tagName || '').toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return true;
      }
      return !!target.isContentEditable;
    },
    isAnyModalOpen() {
      const nodes = document.querySelectorAll(
        '.el-dialog__wrapper, .el-message-box__wrapper'
      );
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        if (el.style.display === 'none') continue;
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden') continue;
        return true;
      }
      return false;
    },
    shouldBlockShortcuts(e) {
      if (!this.keyboard) return true;
      if (this.isAnyModalOpen()) return true;
      const target = (e && e.target) || document.activeElement;
      if (this.isEditableTarget(target)) return true;
      return false;
    },
    emitKey(type) {
      if (this.shouldBlockShortcuts()) return;
      switch (type) {
        case "shift":
          this.$store.dispatch("setShifting", true);
          break;
        case "option":
          this.$store.dispatch("setGuide", true);
          break;
        case "command":
          this.$store.dispatch("setPressing", true);
          break;
        case "C":
          // if (this.checkedChildLayer.length) {
          //   this.$message(this.$t("keyboard.zkjbyxfz"));
          //   return;
          // }
          // if (this.project.watchInfo.projectType == 1 && !this.$store.state.isLvgl) {//即doui项目不允许复制
          //   this.$message(this.$t("keyboard.byxfzkj"));
          //   return;
          // }
          if (this.checkedLayer.length > 1) {
            this.$message(this.$t("keyboard.bnplcztc"));
            return;
          }
          if (Object.keys(this.edit).length) {
            if (this.edit.type == "background") {
              this.$message(this.$t("keyboard.bjtznyyg"));
              return;
            } else {
              this.HandleCopy();
            }
          } else {
            this.$message(this.$t("keyboard.qxzkj"));
          }
          break;
        case "V":
          // if (this.checkedChildLayer.length) {
          //   this.$message(this.$t("keyboard.zkjbyxfz"));
          //   return;
          // }
          // if (this.project.watchInfo.projectType == 1 && !this.$store.state.isLvgl) {//即doui项目不允许复制
          //   this.$message(this.$t("keyboard.byxfzkj"));
          //   return;
          // }
          if (this.checkedLayer.length > 1) {
            this.$message(this.$t("keyboard.bnplcztc"));
            return;
          }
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
              this.$message(this.$t("keyboard.zntjygdh"));
              return;
            }

            if (
              layer.type == "clock" &&
              layer.config.sjxx != null &&
              layer.config.sjxx.length > 0
            ) {
              this.$message(this.$t("keyboard.apmznyyg"));
              return;
            }

            if (
              this.project.watchInfo.projectType != 3 &&
              layer.type == "date" &&
              layer.config.week
            ) {
              this.$message(this.$t("keyboard.xqznyyg"));
              return;
            }

            if (layer.type == "date" && layer.config.sjgs == 3) {
              this.$message(this.$t("keyboard.yfznyyg"));
              return;
            }

            layer.id = Math.random() + "";
            layer.groupId = "";
            layer.groupName = "";
            layer.custom.forEach((el, index) => {
              el.id = layer.id + "_" + index;
            });
            layer.default.forEach((el, index) => {
              el.id = layer.id + "_" + index;
            });
            this.$store.dispatch("changeEdit", layer);
            this.$store.dispatch("addLayer", layer);
          }
          break;
        case "A":
          const checkedLayer = this.layer.map((el) => el.id);
          this.$store.dispatch("setCheckedLayer", checkedLayer);
          break;
        case "Delete":
          let newLayer = this.layer.filter(
            (el) => !el.lock && !this.checkedLayer.includes(el.id)
          );
          if (
            this.$store.state.isAodDial &&
            this.$store.state.aodDialActive == 2
          ) {
            this.$store.dispatch("resetStore", {
              aodLayer: newLayer,
            });
          } else {
            this.$store.dispatch("resetStore", {
              layer: newLayer,
            });
          }

          if (this.checkedLayer.includes(this.edit.id)) {
            this.$store.dispatch("changeEdit", {});
          }
          break;
        case "+":
          this.$store.dispatch(
            "setScale",
            this.$store.state.scale == 200 ? 200 : this.$store.state.scale + 25
          );
          break;
        case "-":
          this.$store.dispatch(
            "setScale",
            this.$store.state.scale == 25 ? 25 : this.$store.state.scale - 25
          );
          break;
        case "D":
          this.$store.dispatch("setCheckedLayer", []);
          this.$store.dispatch("setCheckedChildLayer", []);
          break;
        case "9":
          let edit = Object.assign({}, this.edit);
          let layer = [...this.layer];
          let layerIndex = null;
          let replaceItem = null;
          layer.forEach((el, index) => {
            if (el.id == edit.id) {
              layerIndex = index;
            }
          });
          if (!layerIndex) return;
          replaceItem = layer[layerIndex - 1];
          layer[layerIndex] = replaceItem;
          layer[layerIndex - 1] = edit;

          let obj = {
            files: JSON.parse(JSON.stringify(this.$store.state.files)),
            project: JSON.parse(JSON.stringify(this.$store.state.project)),
          };
          if (
            this.$store.state.isAodDial &&
            this.$store.state.aodDialActive == 2
          ) {
            obj.aodLayer = JSON.parse(JSON.stringify(layer));
          } else {
            obj.layer = JSON.parse(JSON.stringify(layer));
          }
          this.$store.dispatch("resetStore", obj);
          break;
        case "0":
          let _edit = Object.assign({}, this.edit);
          let _layer = [...this.layer];
          let _layerIndex = null;
          let _replaceItem = null;
          _layer.forEach((el, index) => {
            if (el.id == _edit.id) {
              _layerIndex = index;
            }
          });
          if (_layerIndex + 1 == _layer.length) return;
          _replaceItem = _layer[_layerIndex + 1];
          _layer[_layerIndex] = _replaceItem;
          _layer[_layerIndex + 1] = _edit;

          let _obj = {
            files: JSON.parse(JSON.stringify(this.$store.state.files)),
            project: JSON.parse(JSON.stringify(this.$store.state.project)),
          };
          if (
            this.$store.state.isAodDial &&
            this.$store.state.aodDialActive == 2
          ) {
            _obj.aodLayer = JSON.parse(JSON.stringify(_layer));
          } else {
            _obj.layer = JSON.parse(JSON.stringify(_layer));
          }
          this.$store.dispatch("resetStore", _obj);
          break;
        case "F7":
          const reverseChecked = this.layer
            .filter((el) => !this.checkedLayer.includes(el.id))
            .map((el) => el.id);
          this.$store.dispatch("setCheckedLayer", reverseChecked);
          break;
        case "Z":
          if (this.$store.state.stepId == this.$store.state.history[0].stepId) {
            this.$message(this.$t("keyboard.wfht"));
          } else {
            let data = {};
            this.$store.state.history.forEach((el) => {
              if (el.stepId == this.$store.state.stepId - 1) {
                data = Object.assign({}, el);
              }
            });
            this.isGoOrBack = true;
            this.$store.dispatch("setForBack", data);
            setTimeout(() => {
              this.isGoOrBack = false;
            }, 50);
          }
          break;
        case "B":
          let data = {};
          this.$store.state.history.forEach((el, index) => {
            if (el.stepId == this.$store.state.stepId) {
              if (index + 1 == this.$store.state.history.length) {
                this.$message(this.$t("keyboard.wfqj"));
              } else {
                data = this.$store.state.history[index + 1];
                this.isGoOrBack = true;
              }
            }
          });
          if (!Object.keys(data).length) {
            this.$message(this.$t("keyboard.wfqj"));
          } else {
            this.$store.dispatch("setForGo", data);
          }
          setTimeout(() => {
            this.isGoOrBack = false;
          }, 50);
          break;
        case "O":
          this.$router.push({
            name: "main",
            params: {
              createType: 1,
            },
          });
          break;
        case "W":
          this.$router.push({
            name: "main",
          });
          break;
        case "S":
          const loading = this.$loading({
            lock: true,
            text: this.$t("keyboard.zzbcwj"),
            spinner: "el-icon-loading",
            background: "rgba(0, 0, 0, 0.7)",
          });
          UIService.updateProject(this.$store.state).then((res) => {
            if (res.success) {
              this.$message(this.$t("keyboard.bccg"));
            } else {
              UIService.uiMessageError(res);
            }
            loading.close();
          });
          break;
        case "Q":
          this.$router.push({
            name: "login",
          });
          break;
        case "E":
          const copyLayer = JSON.parse(JSON.stringify(this.layer));
          let limit = false;
          copyLayer.forEach((el) => {
            if (this.checkedLayer.includes(el.id) && el.groupId) {
              limit = true;
            }
          });
          if (limit) {
            this.$message(this.$t("keyboard.zhbyydz"));
            return;
          }
          const groupId = "group_" + Math.random();
          let groupArry = copyLayer
            .filter((el) => this.checkedLayer.includes(el.id))
            .map((el) => {
              return {
                ...el,
                groupId: groupId,
                groupName: this.$t("keyboard.zh"),
              };
            });
          let arry = copyLayer.filter(
            (el) => !this.checkedLayer.includes(el.id)
          );

          if (
            this.$store.state.isAodDial &&
            this.$store.state.aodDialActive == 2
          ) {
            this.$store.dispatch("resetStore", {
              aodLayer: JSON.parse(JSON.stringify(groupArry.concat(arry))),
            });
          } else {
            this.$store.dispatch("resetStore", {
              layer: JSON.parse(JSON.stringify(groupArry.concat(arry))),
            });
          }
          break;
      }
    },
    moveEdit(type) {
      if (this.shouldBlockShortcuts()) return;
      if (!this.checkedLayer.length && !this.checkedChildLayer.length) return;
      let layer = JSON.parse(JSON.stringify(this.layer));
      let edit = "";
      const units = this.shifting ? 10 : 1;
      layer.forEach((el) => {
        el.config.x = Math.round(el.config.x);
        el.config.y = Math.round(el.config.y);
        el.config.w = Math.round(el.config.w);
        el.config.h = Math.round(el.config.h);
        el[el.active].forEach((item) => {
          if (item.config && item.config.x) {
            item.config.x = Math.round(item.config.x);
          }
          if (item.config && item.config.y) {
            item.config.y = Math.round(item.config.y);
          }
          if (item.config && item.config.w) {
            item.config.w = Math.round(item.config.w);
          }
          if (item.config && item.config.h) {
            item.config.h = Math.round(item.config.h);
          }
        });
      });
      switch (type) {
        case "left":
          layer.forEach((el) => {
            if (this.checkedLayer.includes(el.id)) {
              el.config.x = el.config.x - units <= 0 ? 0 : el.config.x - units;
            }
            if (this.checkedChildLayer.length) {
              el[el.active].forEach((item) => {
                if (this.checkedChildLayer.includes(item.id)) {
                  item.config.x =
                    el.config.x + item.config.x - units < 0
                      ? 0
                      : item.config.x - units;
                }
              });
            }
          });
          break;
        case "top":
          layer.forEach((el) => {
            if (this.checkedLayer.includes(el.id)) {
              el.config.y = el.config.y - units <= 0 ? 0 : el.config.y - units;
            }
            if (this.checkedChildLayer.length) {
              el[el.active].forEach((item) => {
                if (this.checkedChildLayer.includes(item.id)) {
                  item.config.y =
                    el.config.y + (item.config.y - units) > 0
                      ? item.config.y - units
                      : 0;
                }
              });
            }
          });
          break;
        case "right":
          layer.forEach((el) => {
            if (this.checkedLayer.includes(el.id)) {
              el.config.x =
                el.config.x + el.config.w >=
                this.project.watchInfo.resolutionRatioWide
                  ? this.project.watchInfo.resolutionRatioWide - el.config.w
                  : el.config.x + units;
            }
            if (this.checkedChildLayer.length) {
              el[el.active].forEach((item) => {
                if (this.checkedChildLayer.includes(item.id)) {
                  item.config.x =
                    el.config.x + item.config.x + item.config.w + units >
                    this.project.watchInfo.resolutionRatioWide
                      ? this.project.watchInfo.resolutionRatioWide -
                        el.config.x -
                        item.config.w
                      : item.config.x + units;
                }
              });
            }
          });
          break;
        case "bottom":
          layer.forEach((el) => {
            if (this.checkedLayer.includes(el.id)) {
              el.config.y =
                el.config.y + el.config.h >=
                this.project.watchInfo.resolutionRatioHigh
                  ? this.project.watchInfo.resolutionRatioHigh - el.config.h
                  : el.config.y + units;
            }
            if (this.checkedChildLayer.length) {
              el[el.active].forEach((item) => {
                if (this.checkedChildLayer.includes(item.id)) {
                  item.config.y =
                    el.config.y + item.config.y + item.config.h + units >
                    this.project.watchInfo.resolutionRatioHigh
                      ? this.project.watchInfo.resolutionRatioHigh -
                        el.config.y -
                        item.config.h
                      : item.config.y + units;
                }
              });
            }
          });

          break;
      }

      // 特殊处理 子控件对齐需要重设父控件坐标
      if (this.checkedChildLayer.length) {
        layer.forEach((el) => {
          if (el.type == "clock" || el.type == "date" || el.type == "data") {
            let childArry = [];
            el[el.active].forEach((item) => {
              if (item.show) {
                childArry.push({
                  x: Math.round(item.config.x) + Math.round(el.config.x),
                  y: Math.round(item.config.y) + Math.round(el.config.y),
                  w: item.config.w,
                  h: item.config.h,
                });
              }
            });
            const newCountParentXYWH = UIService.countParentXYWH(childArry);
            let statusIndex = 0;
            el[el.active].forEach((item) => {
              if (item.show) {
                item.config = newCountParentXYWH.childs[statusIndex];
                statusIndex += 1;
              }
            });
            el.config.x = newCountParentXYWH.x;
            el.config.y = newCountParentXYWH.y;
            el.config.w = newCountParentXYWH.w;
            el.config.h = newCountParentXYWH.h;
          }
        });
      }
      layer.forEach((el) => {
        if (el.id == this.edit.id) {
          edit = Object.assign({}, { ...el });
        }
      });

      if (this.$store.state.isAodDial && this.$store.state.aodDialActive == 2) {
        this.$store.dispatch("resetStore", {
          aodLayer: JSON.parse(JSON.stringify(layer)),
        });
      } else {
        this.$store.dispatch("resetStore", {
          layer: JSON.parse(JSON.stringify(layer)),
        });
      }
      if (edit) {
        this.$store.dispatch("changeEdit", edit);
      }
    },
    HandleCopy() {
      // 日期、数字控件，复制时，保留共用素材
      if (this.edit.type == "date" || this.edit.type == "clock") {
        let copyEdit = JSON.parse(JSON.stringify(this.edit));
        let sjgs = copyEdit.config.sjgs;
        let sjgsType;
        if (this.edit.type == "clock") {
          sjgsType = {
            2: "time",
            5: "hour",
            6: "minute",
            7: "second",
          };
        }
        if (this.edit.type == "date") {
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
          JSON.parse(JSON.stringify(this.edit))
        );
      }
      this.$message(this.$t("keyboard.fzcg"));
    },
  },
  computed: {
    shifting() {
      return this.$store.state.shifting;
    },
    checkedChildLayer() {
      return this.$store.state.checkedChildLayer;
    },
    checkedLayer() {
      return this.$store.state.checkedLayer;
    },
    project() {
      return this.$store.state.project;
    },
    layer() {
      let key =
        this.$store.state.isAodDial && this.$store.state.aodDialActive == 2
          ? "aodLayer"
          : "layer";
      return this.$store.state[key].map((el) => {
        return {
          ...el,
          reload: false,
        };
      });
    },
    keyboard() {
      return this.$store.state.keyboard;
    },
    edit() {
      return this.$store.state.edit;
    },
    macKeymap() {
      return {
        shift: () => {
          this.emitKey("shift");
        },
        option: () => {
          this.emitKey("option");
        },
        command: () => {
          this.emitKey("command");
        },
        "command+C": () => {
          this.emitKey("C");
        },
        "command+V": () => {
          this.emitKey("V");
        },
        "command+A": () => {
          this.emitKey("A");
        },
        "command++": () => {
          this.emitKey("+");
        },
        "command+-": () => {
          this.emitKey("-");
        },
        "command+D": () => {
          this.emitKey("D");
        },
        "command+9": () => {
          this.emitKey("9");
        },
        "command+0": () => {
          this.emitKey("0");
        },
        "command+F7": () => {
          this.emitKey("F7");
        },
        "command+Z": () => {
          this.emitKey("Z");
        },
        "command+B": () => {
          this.emitKey("B");
        },
        "command+O": () => {
          this.emitKey("O");
        },
        "shift+W": () => {
          this.emitKey("W");
        },
        "command+S": () => {
          this.emitKey("S");
        },
        "shift+Q": (e) => {
          this.emitKey("Q");
        },
        "command+E": () => {
          this.emitKey("E");
        },
        enter: () => {
          this.emitKey("Enter");
        },
      };
    },
    windowKeymap() {
      return {
        shift: () => {
          this.emitKey("shift");
        },
        alt: () => {
          this.emitKey("option");
        },
        ctrl: () => {
          this.emitKey("command");
        },
        "ctrl+C": () => {
          this.emitKey("C");
        },
        "ctrl+V": () => {
          this.emitKey("V");
        },
        "ctrl+A": () => {
          this.emitKey("A");
        },
        "ctrl++": () => {
          this.emitKey("+");
        },
        "ctrl+-": () => {
          this.emitKey("-");
        },
        "ctrl+D": () => {
          this.emitKey("D");
        },
        "ctrl+9": () => {
          this.emitKey("9");
        },
        "ctrl+0": () => {
          this.emitKey("0");
        },
        "ctrl+F7": () => {
          this.emitKey("F7");
        },
        "ctrl+Z": () => {
          this.emitKey("Z");
        },
        "ctrl+B": () => {
          this.emitKey("B");
        },
        "ctrl+O": () => {
          this.emitKey("O");
        },
        "shift+W": () => {
          this.emitKey("W");
        },
        "ctrl+S": () => {
          this.emitKey("S");
        },
        "shift+Q": (e) => {
          this.emitKey("Q");
        },
        "ctrl+E": () => {
          this.emitKey("E");
        },
        enter: () => {
          this.emitKey("Enter");
        },
      };
    },
  },

  mounted() {
    this.$nextTick(() => {
      document.onkeydown = (e) => {
        // 弹窗或输入框聚焦时不响应画布快捷键
        if (this.shouldBlockShortcuts(e)) return;
        // if (this.isMac && e.keyCode == 8 && e.shiftKey) {
        if (this.isMac && e.keyCode == 8) {
          //这是delete健，当然也可以根据自己的需求更改
          this.emitKey("Delete"); //操作方法
        }
        // if (!this.isMac && e.ctrlKey && e.keyCode == 46) {
        if (!this.isMac && e.keyCode == 46) {
          //这是delete健，当然也可以根据自己的需求更改
          this.emitKey("Delete"); //操作方法
        }
        if (e.keyCode == 37) {
          this.moveEdit("left");
        }
        if (e.keyCode == 38) {
          this.moveEdit("top");
        }
        if (e.keyCode == 39) {
          this.moveEdit("right");
        }
        if (e.keyCode == 40) {
          this.moveEdit("bottom");
        }
      };
      document.onkeyup = (e) => {
        this.$store.dispatch("setPressing", false);
        if (e.key == "Shift") {
          this.$store.dispatch("setShifting", false);
        }
        this.$store.dispatch("setGuide", false);
      };
    });
  },
};
</script>



// WEBPACK FOOTER //
// src/components/Keyboard.vue