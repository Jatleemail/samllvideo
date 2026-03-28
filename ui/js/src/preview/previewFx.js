define([], function () {
    const previewApp = {
        name: "复选",
        props: ["itemChild"],
        template: `<el-form-item :label="itemChild.options.name.length>0?itemChild.options.name:'复选框'" prop="check01" v-show="pshow">
						<span class="qx_red" v-show="rshow">*</span><!--v-show 隐藏必填标记-->
						<!--复选框-->
						<el-select class="w80p qx_teg" :popper-append-to-body="false" :disabled="disabled" v-model="itemChild.options.array" multiple placeholder="请选择">
						    <el-option v-for="item in computedOptionsFX" :key="item" :label="item" :value="item"></el-option>
						</el-select>
						<el-input type="text" v-model="itemChild.options.unit" readonly placeholder="" class="w18p" ></el-input>
						<span class="qx_titred" v-show="tshow">请选择</span><!--v-show 隐藏必填提示文字-->
					</el-form-item>
					`,
        data() {
            return {
                title: '编辑字段',
                dialogSetfx: false,
                disabled: false,//false为可编辑，true为不可编辑
                pshow: true,//组件false隐藏，true显示
                rshow: true,//必填标记false隐藏，true显示
                tshow: false,//必填意思文字false隐藏，true显示
                formpreview: {
                    check01: [],
                },
                itemValueA: '',
                optionsZD: [{
                    value: '1',
                    label: '影响度'
                }, {
                    value: '2',
                    label: '级别'
                }, {
                    value: '3',
                    label: '来源类型'
                }, {
                    value: '4',
                    label: '优先级'
                }, {
                    value: '5',
                    label: '请求类型'
                }, {
                    value: '6',
                    label: '问题优先级'
                }, {
                    value: '7',
                    label: '问题紧急度'
                }],
                optionsFXN: ['选项1', '选项2', '选项3'],//当未选择字典时的复选数组
                //复选字典数组
                optionsFXA: ['高', '中', '低'],//复选影响度字典
                optionsFXB: ['一级', '二级', '三级'],//复选单选级别字典
                optionsFXC: ['类型A', '类型B', '类型C', '类型D'],//复选来源类型
                optionsFXD: ['一级', '二级', '三级'],//复选优先级
                optionsFXE: ['请求类型1', '请求类型2', '请求类型3', '请求类型4'],//复选请求类型
                optionsFXF: ['一级', '二级', '三级'],//复选问题优先级
                optionsFXG: ['高级', '中级', '低级'],//复选问题紧急度
            }
        },
        computed: {
            computedOptionsFX() {
                switch (this.itemChild.options.val) {
                    case '':
                        return this.optionsFXN
                        break;
                    case '1':
                        return this.optionsFXA
                        break;
                    case '2':
                        return this.optionsFXB
                        break;
                    case '3':
                        return this.optionsFXC
                        break;
                    case '4':
                        return this.optionsFXD
                        break;
                    case '5':
                        return this.optionsFXE
                        break;
                    case '6':
                        return this.optionsFXF
                        break;
                    case '7':
                        return this.optionsFXG
                        break;
                    default:
                        break;
                }
            }
        },
        methods: {
            sub() {
                this.dialogSetfx = false
            },
            delFun(valA, valB) {
                this.$emit('delFildFun', valA, valB)
            }

        }
    }
    return previewApp
})
