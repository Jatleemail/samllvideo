define([], function() {
	const Setcheck = {
		name:"复选框",
		props: ["dialogCheck"],
		template: `<div class="qx_cursor_move clearfix qx_edit_box">
					<!--被拖入的字段,需要编辑删除的状态加上类名qx_edit_box-->
						<div class="qx_edit_boxin">
							<el-tooltip effect="dark" content="编辑" placement="bottom">
								<el-button size="small" @click="dialogCheck = true"><i class="el-icon-edit"></i></el-button>
							</el-tooltip>
							<el-tooltip effect="dark" content="删除" placement="bottom">
								<el-button size="small"><i class="el-icon-delete"></i></el-button>
							</el-tooltip>
						</div>
						<el-form-item :label="input.name.length>0?field.name:'复选框'" prop="input">
							<el-checkbox-group v-model="setcheck">
								<el-checkbox v-for="item in optionsDC" :label="item" :key="item">{{item}}</el-checkbox>
							</el-checkbox-group>
						</el-form-item>
						<el-dialog :visible.sync="dialogCheck" :close-on-click-modal="false" center>
							<div slot="title" class="header-title">
							    <span class="qx_title_name">{{title}}</span>
							</div>
							<el-form ref="field" :model="field" label-width="25%" size="mini">
							  <el-form-item label="字段名">
							    <el-input v-model="field.name" placeholder="请输入字段名"></el-input>
							  </el-form-item>
							</el-form> 
							<span slot="footer" class="dialog-footer">
								<el-button @click="dialogCheck = false">取 消</el-button>
								<el-button type="primary" @click="sub">确定</el-button>
							</span>
						</el-dialog>
					</div>
									`,
		data() {
			return {
				title: '编辑字段',
				dialogCheck:false,
				setcheck:'',
				field:{name:"",val:""},
				input:{name:"",val:""},
				optionsDC: ['选项1', '选项2'], //复选
			}
		},
		methods: {
			sub(){
				this.dialogCheck = false
				this.input = this.field
			}

		},
	}
	return Setcheck
})
