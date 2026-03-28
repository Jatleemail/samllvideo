define([], function() {
	const previewApp = {
		name:"下拉框",
		props: ["itemChild"],
		template: `<el-form-item :label="itemChild.options.name.length>0?itemChild.options.name:'下拉框'" v-show="pshow">
						<span class="qx_red" v-show="rshow">*</span><!--v-show 隐藏必填标记-->
						<el-select class="w80p" :popper-append-to-body="false" v-model="itemChild.options.array" :disabled="disabled" placeholder="请选择字段" size="mini">
							<el-option v-for="item in computedOptionsZD" :key="item.value" :label="item.label" :value="item.value"></el-option>
						</el-select>
						<el-input type="text" v-model="itemChild.options.unit" readonly placeholder="" class="w18p" ></el-input>
						<span class="qx_titred" v-show="tshow">请选择下拉字段</span><!--v-show 隐藏必填提示文字-->
					</el-form-item>
					`,
		data() {
			return {
				title: '编辑字段',
				disabled:false,//false为可编辑，true为不可编辑
				pshow:true,//组件false隐藏，true显示
				rshow:true,//必填标记false隐藏，true显示
				tshow:false,//必填意思文字false隐藏，true显示
				dialogSetxl:false,
				formpreview:{
					region01:'',
				},
				radioZDA:'',
				itemValueB: '',
				field:{name:"",val:""},
				input:{name:"",val:""},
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
				optionsZDN: [{//当未选择字典时的下拉单选数组
					value: '1',
					label: '选项1'
				}, {
					value: '2',
					label: '选项2'
				}, {
					value: '3',
					label: '选项3'
				}, {
				}],
				//下拉单选字典数组
				optionsZDA: [{ value: '1', label: '高'}, {value: '2', label: '中'}, {value: '3', label: '低'}],//单选影响度字典
				optionsZDB: [{ value: '1', label: '一级'}, {value: '2', label: '二级'}, {value: '3', label: '三级'}],//单选级别字典
				optionsZDC: [{ value: '1', label: '类型A'}, {value: '2', label: '类型B'}, {value: '3', label: '类型C'},{value: '4', label: '类型D'}],//单选来源类型
				optionsZDD: [{ value: '1', label: '一级'}, {value: '2', label: '二级'}, {value: '3', label: '三级'}],//单选优先级
				optionsZDE: [{ value: '1', label: '请求类型1'}, {value: '2', label: '请求类型2'}, {value: '3', label: '请求类型3'},  {value: '4', label: '请求类型4'}],//单选请求类型
				optionsZDF: [{ value: '1', label: '一级'}, {value: '2', label: '二级'}, {value: '3', label: '三级'}],//单选问题优先级
				optionsZDG: [{ value: '1', label: '高级'}, {value: '2', label: '中级'}, {value: '3', label: '低级'}],//单选问题紧急度
			}
		},
		computed:{
			computedOptionsZD(){
				switch(this.itemChild.options.val){
					case '':
						return this.optionsZDN
						break;
					case '1':
						return this.optionsZDA
						break;
					case '2':
						return this.optionsZDB
						break;
					case '3':
						return this.optionsZDC
						break;
					case '4':
						return this.optionsZDD
						break;
					case '5':
						return this.optionsZDE
						break;
					case '6':
						return this.optionsZDF
						break;
					case '7':
						return this.optionsZDG
						break;
					default:
						break;
				}
			}
		},
		methods: {
			sub(){
				this.dialogSetxl = false
				this.input = this.field
			},
			delFun(valA,valB){
				this.$emit('delFildFun',valA,valB)
			}
		
		}
	}
	return previewApp
})
