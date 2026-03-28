define([], function() {
	const Seturge = {
		name: "批量催办",
		props: ["dialogSeturge"],
		template: `<el-dialog :visible.sync="dialogSeturge" :close-on-click-modal="false" :show-close="false" center>
						<div slot="title" class="header-title">
						    <span v-show="name" class="qx_title_name">{{ name }}</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogSeturgeClose')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form class="pr150" ref="groupforSet" :rules="rules" :model="groupforSet" label-width="25%" size="mini">
						  <el-form-item label="催办原因" prop="remarks">
						    <el-input type="textarea" v-model="groupforSet.remarks"  :autosize="{ minRows: 8, maxRows: 8}" placeholder="请输入备注"></el-input>
						  </el-form-item>
						</el-form> 
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogSeturgeClose')">取 消</el-button>
							<el-button type="primary" @click="$emit('dialogSeturgeFun')">确定</el-button>
						</span>
					</el-dialog>`,
		components: {
		},
		data() {
			return {
				name: '批量催办',
				age: '',
				groupforSet: {
					name: '',
					menushow: '1',
					remarks: ''
				},
				rules: {
					frameworks: [{
						required: true,
						message: '请选择上级地域',
						trigger: 'blur'
					}],
					name: [{
						required: true,
						message: '请输入菜单名称',
						trigger: 'blur'
					}]
				},
				optionsXS: [{
					value: '1',
					label: '是'
				}, {
					value: '2',
					label: '否'
				}],
				props: { // 配置项（必选）
					value: 'value',
					label: 'label',
					children: 'children',
					// disabled:true
				},
			}
		},
		methods: {
			dialogSeturgeFun() {
				this.$emit
			},
			dialogSeturgeClose(){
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
	return Seturge
})
