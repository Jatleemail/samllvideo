define([], function() {
	const Setg = {
		props: ["dialogSetg","groupName","groupIndex"],
		template: `<el-dialog :visible.sync="dialogSetg" :close-on-click-modal="false" :show-close="false" center>
						<div slot="title" class="header-title">
						    <span v-show="name" class="qx_title_name">{{ name }}</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogSetgFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form ref="groupName" :model="groupName" label-width="25%" size="mini">
						  <el-form-item label="组名">
						    <el-input v-model="groupName" placeholder="请输入组名"></el-input>
						  </el-form-item>
						</el-form> 
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogSetgFun')">取 消</el-button>
							<el-button type="primary" @click="dialogSubFun">确定</el-button>
						</span>
					</el-dialog>`,
		data() {
			return {
				name: '编辑组',
			}
		},
		methods: {
			dialogSetgFun() {
				this.$emit
			},
			dialogSubFun(){
				console.log(this.groupName);
				this.$emit("dialogSetgFun")
				this.$emit("changeGroupName",this.groupName,this.groupIndex)
			}
			
		},
	}
	return Setg
})
