define([], function() {
	const Setruser = {
		props: ["dialogRelation","editData"],
		template: `<el-dialog :visible.sync="dialogRelation" :close-on-click-modal="false" :show-close="false" top="15vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span class="qx_title_name">关联用户</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form ref="groupforSet"  :model="groupforSet" label-width="0" size="mini">
						  <el-form-item label="" prop="userList">
						    <div class="mt10" id="userSelectInputC" v-model="groupforSet.userList"></div
						  </el-form-item>
						</el-form> 
							
						<span slot="footer" class="dialog-footer">
							<el-button @click="cancel">取消</el-button>
							<el-button type="primary" @click="submit">确定</el-button>
						</span>
					</el-dialog>`,
		components: {
			
		},
		watch:{
			dialogRelation:function(newValue,oldValue){
				if(newValue){
					this.groupforSet.id=this.editData.id;
					this.groupforSet.userList=this.editData.userList;	
					this.loadAllUserMap();
				}
			}
		},	
		data() {
			return {
				groupforSet: {
					id:'',
					name:'',
					userList:[]
				},
				userMap:{}
				
				
			}
		},
		methods: {
			cancel() {
				this.$emit('dialogRelationFun');
			},
			loadAllUserMap(){
				apiRequest("/user/load/abc",{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.userMap=response.data.data;
						if($('#userSelectInputC').length>0){
							$.userSelect.config('data',this.userMap);
							$('#userSelectInputC').userSelect({
								hasInput : false,
								hasMultiple : true,
								hasNotLimited : false,
								complete : function(args){								
								},
								onSelect : function(args){								
								},
								onClose : function(args){		
								}
							});
							var inputs=document.getElementsByName("user_select_module");
							for(var i=0;i<inputs.length;i++){
								var username=inputs[i].getAttribute("data-username");
								inputs[i].checked=false;
								if(this.groupforSet.userList!=null&&this.groupforSet.userList.length>0){
									for(var j=0;j<this.groupforSet.userList.length;j++){
										if(this.groupforSet.userList[j]==username){
											inputs[i].checked=true;
											continue;
										}
									}
								}
							}
						}
					}
				})
			},
			submit(){		
					this.groupforSet.userList=[];	
					var inputs=document.getElementsByName("user_select_module");
					for(var i=0;i<inputs.length;i++){
						if(inputs[i].checked){
							this.groupforSet.userList.push(inputs[i].getAttribute("data-username"));
						}	
					}
						this.buttonDisabled=true;
						let opt={
							method:'post',
							data: JSON.stringify(this.groupforSet.userList)
						};
						apiRequest("/role/update/users?id="+this.groupforSet.id,opt).then(response=>{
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
						})	
				
			}
		},
	}
	return Setruser
})
