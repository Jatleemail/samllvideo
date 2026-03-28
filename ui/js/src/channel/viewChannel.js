define([], function() {
	const viewChannel = {
		props: ["dialogViewChannel","editData"],
		template: `<el-dialog :visible.sync="dialogViewChannel" :close-on-click-modal="false" :show-close="false" top="6vh" width="750px" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">查看渠道</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogViewChannelFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form class="pr50" ref="groupforSet" :model="groupforSet" label-width="25%" size="mini">
						  <el-form-item label="媒体简称" prop="mediaName" disabled="true">
							<el-input v-model="groupforSet.mediaName"  clearable class="w400 fl" disabled="true"></el-input>
						  </el-form-item>
						  <el-form-item label="媒体采购产品" prop="lineName" disabled="true">
						  <el-input v-model="groupforSet.lineName"  clearable class="w400 fl" disabled="true"></el-input>
						</el-form-item>
						</el-form> 	
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogViewChannelFun')">关闭</el-button>
						</span>	
					</el-dialog>`,
		data() {
			return {
				groupforSet: {
					mediaName:'',
					lineName:''
				},
	
			}
		},
		watch:{
			dialogViewChannel:function(newVal,oldVal){
				if(newVal){
					this.groupforSet.id=this.editData.id;
					this.groupforSet.mediaName=this.editData.mediaName;
					this.groupforSet.lineName=this.editData.lineName;
				}
			}
		},
		methods: {
	
		},
	}
	return viewChannel
})
