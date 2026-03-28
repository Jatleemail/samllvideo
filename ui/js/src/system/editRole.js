define([], function() {
	const editRole = {
		props: ["dialogEditrole","editData"],
		template: `<el-dialog :visible.sync="dialogEditrole" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">编辑角色</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>

						<el-form class="pr50" ref="groupforSet" :rules="rules" :model="groupforSet" label-width="15%" size="mini">
							<el-form-item label="角色说明：" >
								<div style="border:1px solid red">
									<p style="text-indent:1em;line-height:15px">选择某个菜单的查看按钮时，具备该菜单的查看权限；</p>
									<p style="text-indent:1em;line-height:15px">演员、道具管理选择部分查看时，只能查看基本信息；选择全部查看可查看所有信息；</p>
									<p style="text-indent:1em;line-height:15px">客户管理、图片、视频选择部分查看时，只能查看当前用户所在组的信息</p>
									<p style="text-indent:1em;line-height:15px">选择某个菜单的编辑按钮时，具备该菜单的添加、编辑权限；</p>
									<p style="text-indent:1em;line-height:15px">选择某个菜单的删除按钮时，具备该菜单的所有按钮权限；</p>
								</div>
							</el-form-item>
						  	<el-form-item label="角色名称" prop="roleName">
						    	<el-input v-model.trim="groupforSet.roleName" class="w100p" placeholder="请输入角色名称" disabled></el-input>
						  	</el-form-item>					  
						  	<el-form-item label="备注" prop="remarks">
						    	<el-input type="textarea" v-model.trim="groupforSet.remarks" clearable class="w100p" placeholder="请输入备注"></el-input>
						  	</el-form-item>
						</el-form> 
						<div class="qx_addbox clearfix">
							<div class="qx_addbox_in">
								<h3 class="qx_addbox_tit w100"><span class="t_red">*</span> 权限功能</h3>
								<div class="qx_roletable">
								  <el-table :data="groupforSet.menuPermits" ref="multipleTable"
										style="width: 100%;" row-key="menuId" border default-expand-all 
										:tree-props="{children: 'children', hasChildren: 'hasChildren'}">									
									<el-table-column prop="menuName" width="150" label="功能分类"></el-table-column>	
									<el-table-column prop="menuDesc" label="功能说明"></el-table-column>
									<el-table-column prop="date" width="80" label="部分查看">
										<template slot-scope="scope">
											<el-checkbox v-model="scope.row.view" v-if="scope.row.menuId!='system'&&scope.row.menuId!='channel'" ></el-checkbox>
									 	</template>
									</el-table-column>
									<el-table-column prop="date" width="80" label="全部查看">
										<template slot-scope="scope">
										    <el-checkbox v-model="scope.row.viewall"  ></el-checkbox>
										 </template>
									</el-table-column>
								    <el-table-column prop="name" width="80" label="添加/编辑">
										<template slot-scope="scope">
										    <el-checkbox v-model="scope.row.edit" ></el-checkbox>
										 </template>
									</el-table-column>
								    <el-table-column prop="name" width="80" label="删除">
										<template slot-scope="scope">
										    <el-checkbox v-model="scope.row.delete"  ></el-checkbox>
										 </template>
									</el-table-column>									
								  </el-table>
								</div>
							</div>
						</div>		
						<span slot="footer" class="dialog-footer">
							<el-button @click="cancel">取 消</el-button>
							<el-button type="primary" @click="submit" :disabled="buttonDisabled">提交</el-button>
						</span>
					</el-dialog>`,
		data() {
			return {
				groupforSet: {
					id:'',
					roleName: '',
					remarks: '',
					menuPermits: [],
				},
				rules: {
					
				},
				buttonDisabled: false,
			}
		},
		watch:{
			dialogEditrole:function(newVal,oldVal){
				if(newVal){
					this.resetForm();
					this.groupforSet.id=this.editData.id;
					this.groupforSet.roleName=this.editData.roleName;
					this.groupforSet.remarks=this.editData.remarks;
					this.groupforSet.menuPermits=this.editData.menuPermits;
					if(this.editData.menuPermits.length==0){
						this.groupforSet.menuPermits=[{
							menuId: 'channel',
							menuName: '渠道管理',
							menuDesc: '对渠道进行管理及查看',
							view: false,
							viewall:false,
							edit: false,
							delete: false,
							orderIndex:1,
							roleId: this.groupforSet.id				
						}, {
							menuId: 'customer',
							menuName: '客户管理',
							menuDesc: '对客户资料进行管理及查看',
							view: false,
							viewall:false,
							edit: false,
							delete: false,
							orderIndex:2,
							roleId: this.groupforSet.id				
						}, {
							menuId: 'actor',
							menuName: '演员管理',
							menuDesc: '对演员信息进行管理及查看',
							view:false,
							viewall: false,
							edit: false,
							delete: false,
							orderIndex:3,
							roleId: this.groupforSet.id				
						},
						{
							menuId: 'picture',
							menuName: '图片管理',
							menuDesc: '对图片进行管理及查看',
							view: false,
							viewall:false,
							edit: false,
							delete:false,
							orderIndex:4	,
							roleId: this.groupforSet.id				
						},
						{
							menuId: 'video',
							menuName: '视频管理',
							menuDesc: '对视频进行管理及查看',
							view: false,
							viewall:false,
							edit: false,
							delete:false,
							orderIndex:5,
							roleId: this.groupforSet.id	
						}, {
							menuId: 'stage',
							menuName: '道具管理',
							menuDesc: '对道具进行管理及查看',
							view: false,
							viewall:false,
							edit: false,
							delete:false,
							orderIndex:6											
						},{
							menuId:'system',
							menuName:'系统管理',
							menuDesc:'用户、角色、分组及字典模块的查看及管理权限',
							view: false,
							viewall:false,
							edit: false,
							delete: false	,
							orderIndex:7	,
							roleId: this.groupforSet.id				
						}];
					}
				}
			}
		},
		methods: {
			cancel(){
				this.resetForm();
				this.$emit('dialogEditroleFun');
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
						//获取菜单权限
						var len=$(".qx_roletable").find("input[type=checkbox]:checked").length;
						if(len==0){
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'请选择菜单权限!',
								postion:'bottom-right',
								type:'warning',
								duration:2000
							})
						}else{
							this.buttonDisabled=true;
							let opt={
								method:'post',
								data: JSON.stringify(this.groupforSet)
							};
							apiRequest("/role/update",opt).then(response=>{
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
					}
				})
			}			
		},
	}
	return editRole
})
