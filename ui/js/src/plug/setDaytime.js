define([], function() {
	const Setdaytime = {
		name: "日期时间",
		props: ["item","itemName","itemChild","itemId","inputOption"],
		template: `<div class="qx_cursor_move clearfix qx_edit_box">
						<!--被拖入的字段,需要编辑删除的状态加上类名qx_edit_box-->
							<div class="qx_edit_boxin">
								<el-tooltip effect="dark" content="编辑" placement="bottom">
									<el-button size="small" @click="dialogSetDaytime = true"><i class="el-icon-edit"></i></el-button>
								</el-tooltip>
								<el-tooltip effect="dark" content="删除" placement="bottom">
									<el-button size="small" @click="delFun(item,itemChild,itemId)"><i class="el-icon-delete"></i></el-button>
								</el-tooltip>
							</div>
							<el-form-item class="qx_rules" height="29px" :label="inputOption.name.length>0?inputOption.name:'日期时间'" prop="input">
							  <div class="w80p">
								<el-date-picker v-model="inputOption.vuedaytime" type="datetime" placeholder="选择日期时间" :format="inputOption.formatDateTime"></el-date-picker>
							  <div>	
							</el-form-item>
							<span class="t_red qx_pa">字段不能为空</span>
						<el-dialog :visible.sync="dialogSetDaytime" :close-on-click-modal="false" center>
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
							  <el-form-item label="日期时间格式">
							   <el-select class="w100p" v-model="daytime" size="mini" placeholder="请选择格式" @change="selectFormatDatetime">
							   	<el-option v-for="item in optionsRQSJ" :key="item.value" :label="item.label" :value="item.value"></el-option>
							   </el-select>
							  </el-form-item>
							  <el-form-item label="">
							    <el-checkbox-group v-model="addcheck">
							        <el-checkbox label="添加到共享字段" name="addcheck"></el-checkbox>
							  	/el-checkbox-group>	  
							  </el-form-item>
							</el-form> 
							<span slot="footer" class="dialog-footer">
								<el-button @click="dialogSetDaytime = false">取 消</el-button>
								<el-button type="primary" @click="sub">确定</el-button>
							</span>
						</el-dialog>
					</div>
									`,
		data() {
			return {
				title: '编辑字段',
				dialogSetDaytime: false,
				addcheck:[],
				fieldtype:'7',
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
				field: {
					name: "",
				},
				date1: '',
				date2: '',
				optionsRQSJ: [{ //选择日期时间
					value: '1',
					label: 'yyyy-MM-dd hh:mm:ss'
				}, {
					value: '2',
					label: 'yyyy-MM-dd hh:mm:ss A'
				},  {
					value: '3',
					label: 'yyyy/MM/dd hh:mm:ss'
				}, {
					value: '4',
					label: 'yyyy/MM/dd hh:mm:ss A'
				}],
				daytime: '1',
				time: '1',
				
				
			}
		},
		// mounted(){
		// 	if(!this.itemId){
		// 		this.dialogSetDaytime = true
		// 	}
		// },
		methods: {
			sub() {
				$.extend(this.inputOption,this.field)
				this.dialogSetDaytime = false
				this.$emit('subFildFun',this.item,this.itemName,this.inputOption)
			},
			delFun(valA, valB, valC) {
				this.$emit('delFildFun', valA, valB, valC)
			},
			//改变格式
			selectFormatDatetime(val){
				this.optionsRQSJ.forEach(item => {if(item.value === val){this.inputOption.formatDateTime = item.label}})
			},
		
		},
	}
	return Setdaytime
})
