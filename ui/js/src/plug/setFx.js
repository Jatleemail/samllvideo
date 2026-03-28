define([], function() {
	const Setfx = {
		name:"复选",
		props: ["item","itemName","itemChild","itemId","inputOption"],
		template: `<div class="qx_cursor_move clearfix qx_edit_box">
					<!--被拖入的字段,需要编辑删除的状态加上类名qx_edit_box-->
						<div class="qx_edit_boxin">
							<el-tooltip effect="dark" content="编辑" placement="bottom">
								<el-button size="small" @click="dialogSetfx = true"><i class="el-icon-edit"></i></el-button>
							</el-tooltip>
							<el-tooltip effect="dark" content="删除" placement="bottom">
								<el-button size="small" @click="delFun(item,itemChild,itemId)"><i class="el-icon-delete"></i></el-button>
							</el-tooltip>
						</div>
						<el-form-item class="qx_rules" :label="inputOption.name.length>0?inputOption.name:'复选框'"  prop="check01">
							<!--复选框-->
							<el-select class="w80p qx_teg" :popper-append-to-body="false" v-model="inputOption.array" multiple placeholder="请选择">
							    <el-option v-for="item in computedOptionsFX" :key="item" :label="item" :value="item"></el-option>
							</el-select>
							<el-input type="text" v-model="inputOption.unit" readonly placeholder="" class="w18p" ></el-input>
						</el-form-item>
						<span class="t_red qx_pa">字段不能为空</span>
						<el-dialog :visible.sync="dialogSetfx" :close-on-click-modal="false" center>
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
							    <el-checkbox-group v-model="field.array"><!--复选框对应不同的字典数组-->
							    	<el-checkbox v-for="item in computedOptionsFX" :label="item" :key="item">{{item}}</el-checkbox>
							    </el-checkbox-group>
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
								<el-button @click="dialogSetfx = false">取 消</el-button>
								<el-button type="primary" @click="sub">确定</el-button>
							</span>
						</el-dialog>
					</div>
									`,
		data() {
			return {
				title: '编辑字段',
				dialogSetfx:false,
				addcheck:[],
				fieldtype:'5',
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
				itemValueA: '',
				field:{name:"",array:[],unit:""},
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
				optionsFXC: ['类型A', '类型B', '类型C','类型D'],//复选来源类型
				optionsFXD: ['一级', '二级', '三级'],//复选优先级
				optionsFXE: ['请求类型1', '请求类型2', '请求类型3', '请求类型4'],//复选请求类型
				optionsFXF: ['一级', '二级', '三级'],//复选问题优先级
				optionsFXG: ['高级', '中级', '低级'],//复选问题紧急度
			}
		},
		computed:{
			computedOptionsFX(){
				switch(this.inputOption.val){
					case '':
						this.field.array = []
						return this.optionsFXN
						break;
					case '1':
						this.field.array = []
						return this.optionsFXA
						break;
					case '2':
						this.field.array = []
						return this.optionsFXB
						break;
					case '3':
						this.field.array = []
						return this.optionsFXC
						break;
					case '4':
						this.field.array = []
						return this.optionsFXD
						break;
					case '5':
						this.field.array = []
						return this.optionsFXE
						break;
					case '6':
						this.field.array = []
						return this.optionsFXF
						break;
					case '7':
						this.field.array = []
						return this.optionsFXG
						break;
					default:
						break;
				}
			}
		},
		// mounted(){
		// 	if(!this.itemId){
		// 		this.dialogSetfx = true
		// 	}
		// },
		methods: {
			sub(){
				$.extend(this.inputOption,this.field)
				this.dialogSetfx = false
				this.$emit('subFildFun',this.item,this.itemName,this.inputOption)
			},
			delFun(valA,valB,valC){
				this.$emit('delFildFun',valA,valB,valC)
			}

		},
	}
	return Setfx
})
