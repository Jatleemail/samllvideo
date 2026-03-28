define([], function() {
	const previewApp = {
		name:"小数编辑框",
		props: ["itemChild"],
		template: `<el-form-item :label="itemChild.options.name.length>0?itemChild.options.name:'小数编辑框'" v-show="pshow">
						<span class="qx_red" v-show="rshow">*</span><!--v-show 隐藏必填标记-->
						<el-input @keyup.native="numberXS" class="qx_number w80p" :readonly="readonly"  maxlength="44" v-model="itemChild.options.val" :placeholder="itemChild.options.val?itemChild.options.val:'请输入缺省值'"></el-input>
						<el-input type="text" v-model="itemChild.options.unit" readonly placeholder="" class="w18p" ></el-input>
						<span class="qx_titred" v-show="tshow">请输入必填字段</span><!--v-show 隐藏必填提示文字-->
					</el-form-item>
					`,
		data() {
			return {
				title: '编辑字段',
				dialogSetxs:false,
				field:{name:"",val:""},
				input:{name:"",val:""},
				input10:'',
				readonly:false,//false为可编辑，true为不可编辑
				pshow:true,//组件false隐藏，true显示
				rshow:true,//必填标记false隐藏，true显示
				tshow:false,//必填意思文字false隐藏，true显示
			}
		},
		methods: {
			numberXS() { //只能输入整数和小数的编辑框
				this.field.val = this.field.val.replace(/[^0-9.]/g,'');
			},
		}
	}
	return previewApp
})
