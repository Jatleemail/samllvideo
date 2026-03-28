define([], function() {
	const Setxl = {
		name:"下拉框",
		props: ["item","itemName","itemChild","itemId","inputOption"],
		template: `<div class="qx_cursor_move clearfix qx_edit_box">
					<!--被拖入的字段,需要编辑删除的状态加上类名qx_edit_box-->
						<div class="qx_edit_boxin">
							<el-tooltip effect="dark" content="编辑" placement="bottom">
								<el-button size="small" @click="dialogSetxl = true"><i class="el-icon-edit"></i></el-button>
							</el-tooltip>
							<el-tooltip effect="dark" content="删除" placement="bottom">
								<el-button size="small" @click="delFun(item,itemChild,itemId)"><i class="el-icon-delete"></i></el-button>
							</el-tooltip>
						</div>
						<el-form-item class="qx_rules" :label="inputOption.name.length>0?inputOption.name:'下拉框'">
							<el-select class="w80p" :popper-append-to-body="false" v-model="inputOption.array" placeholder="请选择字段" size="mini">
								<el-option v-for="item in computedOptionsZD" :key="item.value" :label="item.label" :value="item.value"></el-option>
							</el-select>
							<el-input type="text" v-model="inputOption.unit" readonly placeholder="" class="w18p" ></el-input>
						</el-form-item>
						<span class="t_red qx_pa">字段不能为空</span>
						<el-dialog :visible.sync="dialogSetxl" :close-on-click-modal="false" center>
							<div slot="title" class="header-title">
							    <span class="qx_title_name">{{title}}</span>
							</div>
							<el-form ref="field" :model="field" label-width="25%" size="mini">
							  <el-form-item label="字段名">
							    <el-input v-model="field.name" maxlength="10" show-word-limit placeholder="请输入字段名"></el-input>
							  </el-form-item>
							  <el-form-item label="字段类型">
							    <el-select class="w100p" v-model="fieldtype" placeholder="请选择" disabled="true">
							        <el-option v-for="item in optionsLx" :key="item.value" :label="item.label" :value="item.value">
							        </el-option>
							      </el-select>
							  </el-form-item>
							  <el-form-item label="使用字典">
							    <el-select class="borl" v-model="inputOption.val" filterable placeholder="请选择" size="mini"><!--选择字典-->
							    	<el-option v-for="item in optionsZD" :key="item.value" :label="item.label" :value="item.value">
							    	</el-option>
							    </el-select>
							  </el-form-item>
							  <el-form-item label="缺省值">
							    <el-radio-group v-model="field.array" filterable >
							    	<el-radio v-for="item in computedOptionsZD" :key="item.value" :label="item.label">{{item.label}}<!--字典对应的单选组，勾选项为下拉字段的默认值-->
							    	</el-radio>
							    </el-radio-group>
							  </el-form-item>
							  <el-form-item label="单位">
							    <el-input type="text"  placeholder="请输入单位" v-model="field.unit" size="mini"></el-input>
							  </el-form-item>
							  <el-form-item label="">
							    <el-checkbox-group v-model="addcheck">
							        <el-checkbox label="添加到共享字段" name="addcheck"></el-checkbox>
							  	</el-checkbox-group>	  
							  </el-form-item>
							</el-form> 
							<span slot="footer" class="dialog-footer">
								<el-button @click="dialogSetxl = false">取 消</el-button>
								<el-button type="primary" @click="sub">确定</el-button>
							</span>
						</el-dialog>
					</div>
									`,
		data() {
			return {
				title: '编辑字段',
				dialogSetxl:false,
				input10:'',
				addcheck:[],
				fieldtype:'6',
				optionsLx: [{
					value: '1',
					label: '文本框'
				}, {
					value: '2',
					label: '单行输入框'
				}, {
					value: '3',
					label: '整数编辑框'
				}, {
					value: '4',
					label: '小数编辑框'
				}, {
					value: '5',
					label: '复选框'
				}, {
					value: '6',
					label: '下拉框'
				}, {
					value: '7',
					label: '时间日期'
				}, {
					value: '8',
					label: '多行编辑框'
				}],
				radioZDA:'',
				itemValueB: '',
				field:{name:"",array:[],unit:""},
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
				switch(this.inputOption.val){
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
		// mounted(){
		// 	if(!this.itemId){
		// 		this.dialogSetxl = true
		// 	}
		// },
		methods: {
			sub(){
				$.extend(this.inputOption,this.field)
				this.dialogSetxl = false
				this.$emit('subFildFun',this.item,this.itemName,this.inputOption)
			},
			delFun(valA,valB,valC){
				this.$emit('delFildFun',valA,valB,valC)
			}

		},
	}
	return Setxl
})
