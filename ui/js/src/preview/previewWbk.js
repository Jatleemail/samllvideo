define([], function() {
	const previewApp = {
		name:"文本框",
		props: ["itemChild"],
		template: `<el-form-item :label="itemChild.options.name.length>0?itemChild.options.name:'文本框'" prop="input" v-show="pshow">
						<span class="qx_red">*</span><!--v-show 隐藏必填标记-->
						<el-input class="w100p qx_no_bord" readonly maxlength="256" v-model="itemChild.options.val" :placeholder="itemChild.options.val?itemChild.options.val:'请输入缺省值'" size="mini"></el-input>
						<span class="qx_titred" v-show>请输入必填字段</span><!--v-show 隐藏必填提示文字-->
					</el-form-item>
					`,
		data() {
			return {
				title: '编辑字段',
				dialogSetw:false,
				field:{name:"",val:"123"},
				input:{name:"",val:""},
				pshow:true,//组件false隐藏，true显示
			}
		},
		methods: {
		},
	}
	return previewApp
})
