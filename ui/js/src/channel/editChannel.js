define([], function() {
	const editChannel = {
		props: ["dialogEditChannel","editData"],
		template: `<el-dialog :visible.sync="dialogEditChannel" :close-on-click-modal="false" :show-close="false" top="6vh" width="750px" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">编辑渠道</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogEditChannelFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form class="pr50" ref="groupforSet" :rules="rules" :model="groupforSet" label-width="25%" size="mini">
							<el-form-item label="媒体简称" prop="mediaName" >
								<el-input v-model.trim="groupforSet.mediaName"  clearable class="w400" ></el-input>
							</el-form-item>
							<el-form-item label="媒体采购产品" prop="lineName">
								<el-input v-model.trim="groupforSet.lineName"  clearable class="w400" ></el-input>
							</el-form-item>	
						</el-form>		
							<span slot="footer" class="dialog-footer">
								<el-button @click="cancel">取 消</el-button>
								<el-button type="primary" @click="submit" :disabled="buttonDisabled">提交</el-button>
							</span>
					</el-dialog>`,
		data() {
			var validateNameUniq=(rule,value,callback)=>{
				if(this.groupforSet.mediaName!=''&&this.groupforSet.lineName!=''){
					this.$refs['groupforSet'].clearValidate();
					apiRequest('/channel/validate?media='+this.groupforSet.mediaName+"&line="+this.groupforSet.lineName,{method:'get'}).then(res=>{
						if(res.status=='200'&&res.data.data>0){
							callback(new Error('媒体简称+采购产品不能重复!'));
						}else{
							callback();
						}
					});
				}
			};			
			return {
				groupforSet: {
					id: '',
					mediaName:'',
					lineName:''
				},
				rules: {
					mediaName: [{required: true,message: '请输入媒体简称',trigger: 'blur'},{pattern:/^[\u4E00-\u9FA5A-Za-z0-9-]+$/,message:'仅允许中文、英文、数字、下划线、-',trigger:'blur'},{validator:validateNameUniq,trigger:'blur'}],
					lineName:[{required: true,message: '请输入媒体采购产品',trigger: 'blur'},{pattern:/^[\u4E00-\u9FA5A-Za-z0-9-]+$/,message:'仅允许中文、英文、数字、下划线、-',trigger:'blur'},{validator:validateNameUniq,trigger:'blur'}],
				},
				buttonDisabled:false,
	
			}
		},
		watch:{
			dialogEditChannel:function(newVal,oldVal){
				if(newVal){
					this.buttonDisabled=false;
					this.resetForm();
					this.groupforSet.id=this.editData.id;
					this.groupforSet.mediaName=this.editData.mediaName;
					this.groupforSet.lineName=this.editData.lineName;
				}
			}
		},
		methods: {
			cancel(){
				this.$emit('dialogEditChannelFun');
			},
			resetForm(){
				if(this.$refs['groupforSet']!==undefined){
					this.$nextTick(function(){
						this.$refs['groupforSet'].clearValidate();
					})
				}
			},
			submit(){
				this.$refs['groupforSet'].validate((valid)=>{
					if(valid){
						this.buttonDisabled=true;
						let opt={
							method:'post',
							data: JSON.stringify(this.groupforSet)
						};
						apiRequest("/channel/update",opt).then(response=>{
							if(response.status=='200'){
								this.buttonDisabled=false;
								this.cancel();
								this.$emit('refresh');
								this.$notify({
									title:'提示',
									dangerouslyUseHTMLString:true,
									message:'保存成功!',
									postion:'bottom-right',
									type:'success',
									duration:2000
								})
							}else{
								this.$notify({
									title:'提示',
									dangerouslyUseHTMLString:true,
									message:'保存失败!',
									postion:'bottom-right',
									type:'warning',
									duration:2000
								})
							}
						}).catch(error=>{
							console.log(error);
						})
					}
				})
			}			
		
	
		},
	}
	return editChannel
})
