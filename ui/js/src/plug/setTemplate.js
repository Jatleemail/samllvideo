define(['js/src/plug/treeSelect.js'], function(treeSelect) {
	const Settem = {
		name: "模板配置",
		props: ["dialogSetTem", "inputOption"],
		template: `<el-dialog :visible.sync="dialogSetTem" :close-on-click-modal="false" :show-close="false" top="6vh" width="1020px" center>
						<div slot="title" class="header-title">
						    <span v-show="name" class="qx_title_name">{{ name }}</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogSetTemFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-table class="qx_temtable" :data="tableData" border stripe style="width: 100%">
						    <el-table-column prop="date" label="分组" width="180">
						    </el-table-column>
						    <el-table-column prop="name" width="150" label="字段名称" width="240">
						    </el-table-column>
						    <el-table-column prop="address" width="100" label="字典类型" width="120">
						    </el-table-column>
							<el-table-column prop="" label="默认值">
								<template slot-scope="scope">
									<!--单行编辑框-->
									<el-input v-if="scope.row.address=='单行编辑框'" type="text" v-model="scope.row.input01" placeholder="缺省值" maxlength="256" size="mini" ></el-input>
									<el-input v-else-if="scope.row.address=='多行编辑框'" type="textarea" v-model="scope.row.input01" placeholder="缺省值" maxlength="4096" size="mini"></el-input>
									<el-cascader v-else-if="scope.row.address=='下拉框'" v-model="scope.row.input01" :options="options" :props="{ expandTrigger: 'hover' }" placeholder="请选择"></el-cascader>
									<div v-else-if="scope.row.address=='多选框'">
										<el-select class="fl w35p" v-model="input02" filterable placeholder="请选择" size="mini"><!--选择字典-->
											<el-option v-for="item in optionsZD" :key="item.value" :label="item.label" :value="item.value">
											</el-option>
										</el-select>
										<el-select  v-model="array" multiple placeholder="请选择" size="mini" class="fr w60p">
											<el-option v-for="item in computedOptionsFX" :label="item" :value="item"></el-option>
										</el-select>
									</div>
									<el-date-picker v-else-if="scope.row.address=='日期时间'" v-model="scope.row.input01" type="datetime" placeholder="选择日期时间" size="mini" class="sh_w100p" ></el-date-picker>
									<el-input v-else-if="scope.row.address=='整数编辑框'" @input="value=value.replace(/[^0-9]/g,'')" maxlength="19" v-model="scope.row.input01" placeholder="缺省值" size="mini" ></el-input>
									<el-input v-else-if="scope.row.address=='小数编辑'" maxlength="44" v-model="scope.row.input01" placeholder="缺省值" size="mini" 
											oninput ="value=value.replace(/[^0-9.]/g,'')"  @blur="inputDecimals.test(scope.row.input01, scope.row.name)"></el-input>
									<el-input v-else-if="scope.row.address=='文本框'" type="textarea" v-model="scope.row.input01" placeholder="缺省值" size="mini" ></el-input>
								</template>
							</el-table-column>
						  </el-table>
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogSetTemFun')">取消</el-button>
							<el-button type="success" @click="$emit()">保存</el-button>
							<el-button type="primary" @click="$emit('dialogSetTemFun')">提交</el-button>
						</span>
					</el-dialog>`,
		components: {
			treeSelect,
		},
		data() {
			return {
				name: '模板配置',
				age: '',
				input02:'',
				array:[],
				tableData: [{
					date: '分组1',
					name: '字段1',
					address: '单行编辑框',
					input01: '', //单行编辑框
				}, {
					date: '分组1',
					name: '字段2',
					address: '多行编辑框',
					input01: ''
				}, {
					date: '分组1',
					name: '字段3',
					address: '下拉框',
					input01: ''
				}, {
					date: '分组1',
					name: '字段4',
					address: '多选框',
				}, {
					date: '分组2',
					name: '字段5',
					address: '日期时间',
					input01: ''
				}, {
					date: '分组2',
					name: '字段6',
					address: '整数编辑框',
					input01: ''
				}, {
					date: '分组2',
					name: '字段7',
					address: '小数编辑',
					input01: ''
				}, {
					date: '分组2',
					name: '字段8',
					address: '文本框',
					input01: ''
				}],
				options: [{
					value: '1',
					label: '影响度',
					children: [{
						value: '1-1',
						label: '高',
					}, {
						value: '1-2',
						label: '中的',
					}, {
						value: '1-3',
						label: '低',
					}]
				}, {
					value: '2',
					label: '级别',
					children: [{
						value: '2-1',
						label: '一级',
					}, {
						value: '2-2',
						label: '二级',
					}, {
						value: '2-3',
						label: '三级',
					}]
				}, {
					value: '3',
					label: '来源类型',
					children: [{
						value: '3-1',
						label: '类型1',
					}, {
						value: '3-2',
						label: '类型2',
					}, {
						value: '3-3',
						label: '类型3',
					}]
				}, {
					value: '4',
					label: '优先级',
					children: [{
						value: '4-1',
						label: '一级',
					}, {
						value: '4-2',
						label: '二级',
					}, {
						value: '4-3',
						label: '三级',
					}]
				}],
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
				//复选字典数组
				optionsFXA: ['高', '中', '低'],//复选影响度字典
				optionsFXB: ['一级', '二级', '三级'],//复选单选级别字典
				optionsFXC: ['类型A', '类型B', '类型C','类型D'],//复选来源类型
				optionsFXD: ['一级', '二级', '三级'],//复选优先级
				optionsFXE: ['请求类型1', '请求类型2', '请求类型3', '请求类型4'],//复选请求类型
				optionsFXF: ['一级', '二级', '三级'],//复选问题优先级
				optionsFXG: ['高级', '中级', '低级'],//复选问题紧急度
				inputDecimals: {
					test : function (val, dataName) {
						let reg = /(^[0-9]{1,37}$)|(^[0-9]{1,37}[\.]{1}[0-9]{0,6}$)/;
						if (val.length > 0 && !reg.test(val)) {
							alert(dataName + "格式不正确！最多37位整数和6位小数");
						}
					}
				}
			}
		},
		computed:{
			computedOptionsFX(){
				switch(this.input02){
					case '':
						this.array = []
						return this.optionsFXN
						break;
					case '1':
						this.array = []
						return this.optionsFXA
						break;
					case '2':
						this.array = []
						return this.optionsFXB
						break;
					case '3':
						this.array = []
						return this.optionsFXC
						break;
					case '4':
						this.array = []
						return this.optionsFXD
						break;
					case '5':
						this.array = []	
						return this.optionsFXE
						break;
					case '6':
						this.array = []
						return this.optionsFXF
						break;
					case '7':
						this.array = []
						return this.optionsFXG
						break;
					default:
						break;
				}
			}
		},
		methods: {
			dialogSetTemFun() {
				this.$emit
			},
			//treeSelect
			getValue(value) {
				this.valueId = value
				this.groupforSet.frameworks = value
				console.log(this.valueId);
			},
		},
	}
	return Settem
})
