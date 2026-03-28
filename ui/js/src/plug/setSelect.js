define([], function() {
	const Seteslect = {
		name:"下拉框",
		props: ["dialogSelect"],
		template: `<div class="qx_cursor_move clearfix qx_edit_box">
					<!--被拖入的字段,需要编辑删除的状态加上类名qx_edit_box-->
						<div class="qx_edit_boxin">
							<el-tooltip effect="dark" content="编辑" placement="bottom">
								<el-button size="small" @click="dialogSelect = true"><i class="el-icon-edit"></i></el-button>
							</el-tooltip>
							<el-tooltip effect="dark" content="删除" placement="bottom">
								<el-button size="small"><i class="el-icon-delete"></i></el-button>
							</el-tooltip>
						</div>
						<el-form-item :label="input.name.length>0?field.name:'下拉框'" prop="input">
							<el-select v-model="region" placeholder="请选择字段">
								<el-option v-for="item in optionsXL" :key="item.value" :label="item.label" :value="item.value"></el-option>
							</el-select>
						</el-form-item>
						<el-dialog :visible.sync="dialogSelect" :close-on-click-modal="false" center>
							<div slot="title" class="header-title">
							    <span class="qx_title_name">{{title}}</span>
							</div>
							<el-form ref="field" :model="field" label-width="25%" size="mini">
							  <el-form-item label="字段名">
							    <el-input v-model="field.name" placeholder="请输入字段名"></el-input>
							  </el-form-item>
							</el-form> 
							<span slot="footer" class="dialog-footer">
								<el-button @click="dialogSelect = false">取 消</el-button>
								<el-button type="primary" @click="sub">确定</el-button>
							</span>
						</el-dialog>
					</div>
									`,
		data() {
			return {
				title: '编辑字段',
				dialogSelect:false,
				region:'',
				field:{name:"",val:""},
				input:{name:"",val:""},
				optionsXL: [{ //下拉选择字段
					value: '1',
					label: '字段1'
				}, {
					value: '2',
					label: '字段2'
				}, {
					value: '3',
					label: '字段3'
				}],
			}
		},
		methods: {
			sub(){
				this.dialogSelect = false
				this.input = this.field
			}

		},
	}
	return Seteslect
})
