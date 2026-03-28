define([], function() {
	const previewApp = {
		name:"日期时间",
		props: ["itemChild"],
		template: `<el-form-item :label="itemChild.options.name.length>0?itemChild.options.name:'日期时间'" prop="input" v-show="pshow">
						<span class="qx_red" v-show="rshow">*</span><!--v-show 隐藏必填标记-->
						<div class="w80p">
							<el-date-picker v-model="itemChild.options.vuedaytime" :disabled="disabled" type="datetime" placeholder="选择日期时间" :format="itemChild.options.formatDateTime"></el-date-picker>
						<div>
						<span class="qx_titred" v-show="tshow">请选择日期时间</span><!--v-show 隐藏必填提示文字-->
					</el-form-item>
					`,
		data() {
			return {
				title: '编辑字段',
				dialogSetDaytime: false,
				formatDateTime:"",
				disabled:true,//false为可编辑，true为不可编辑
				pshow:true,//组件false隐藏，true显示
				rshow:true,//必填标记false隐藏，true显示
				tshow:false,//必填意思文字false隐藏，true显示
			}
		},
		methods: {
		},
	}
	return previewApp
})
