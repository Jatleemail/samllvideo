define([], function() {
	const previewApp = {
		name:"整数编辑",
		props: ["itemChild"],
		template: `<el-form-item :label="itemChild.options.name.length>0?itemChild.options.name:'整数编辑'" prop="input03" v-show="pshow">
						<span class="qx_red" v-show="rshow">*</span><!--v-show 隐藏必填标记-->
						<el-input class="w80p" @keyup.native="number" :readonly="readonly" v-model="itemChild.options.val" maxlength="19" :placeholder="itemChild.options.val?itemChild.options.val:'请输入缺省值'"></el-input>
						<el-input type="text" v-model="itemChild.options.unit" readonly placeholder="" class="w18p" ></el-input>
						<span class="qx_titred" v-show="tshow">请输入必填字段</span><!--v-show 隐藏必填提示文字-->
					</el-form-item>		
					`,
		data() {
			return {
				title: '编辑字段',
				dialogSetzs:false,
				field:{name:"",val:"",unit:""},
				input:{name:"",val:""},
				input10:'',
				readonly:false,//false为可编辑，true为不可编辑
				pshow:true,//组件false隐藏，true显示
				rshow:true,//必填标记false隐藏，true显示
				tshow:false,//必填意思文字false隐藏，true显示
			}
		},
		methods: {
			sub(){
				this.dialogSetzs = false
				this.input = this.field
			},
			number() { //只能输入整数的编辑框
				this.field.val = this.field.val.replace(/[^\.\d]/g, '');
				this.field.val = this.field.val.replace('.', '');
			},
			delFun(valA,valB){
				this.$emit('delFildFun',valA,valB)
			}
		}
	}
	return previewApp
})
