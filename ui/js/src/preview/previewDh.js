define([], function () {
    const previewApp = {
        name: "单行输入框",
        props: ["itemChild"],
        template: `<el-form-item :label="itemChild.options.name.length>0?itemChild.options.name:'单行输入框'" prop="dhinput" v-show="pshow">
						<span class="qx_red" v-show="rshow">*</span><!--v-show 隐藏必填标记-->
						<el-input type="text" class="w80p" :readonly="readonly" maxlength="256" v-model="itemChild.options.val" show-word-limit :placeholder="itemChild.options.val?itemChild.options.val:'请输入缺省值'" size="mini"></el-input>
						<el-input type="text" v-model="itemChild.options.unit" readonly placeholder="" class="w18p" ></el-input>
						<span class="qx_titred" v-show="tshow">请输入必填字段</span><!--v-show 隐藏必填提示文字-->
					</el-form-item>	
					`,
        data() {
            return {
                readonly: false,//false为可编辑，true为不可编辑
                pshow: true,//组件false隐藏，true显示
                rshow: true,//必填标记false隐藏，true显示
                tshow: false,//必填意思文字false隐藏，true显示
            }
        },
        methods: {},
    }
    return previewApp
})
