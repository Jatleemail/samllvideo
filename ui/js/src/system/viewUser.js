define([], function() {
	const viewuser = {
		props: ["dialogViewUser","editData"],
		template: `<el-dialog :visible.sync="dialogViewUser" :close-on-click-modal="false" :show-close="false" top="12vh" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">查看用户</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogViewUserFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form class="pr150" ref="groupforSet" :model="groupforSet" label-width="35%" size="mini">
						<el-form-item label="用户名" prop="username">
						  <el-input v-model="groupforSet.username" disabled="true" class="w400" clearable></el-input>
						</el-form-item>
						<el-form-item label="姓名" prop="name">
						  <el-input v-model="groupforSet.name" class="w400" disabled="true" clearable></el-input>
						</el-form-item>
						<el-form-item label="简称" prop="simpleName">
						  <el-input v-model="groupforSet.simpleName" class="w400" disabled="true" clearable></el-input>
						</el-form-item>	
						<el-form-item label="所属分组" prop="departmentName">
							<el-input v-model="groupforSet.departmentName" disabled="true" class="w400" clearable></el-input>
						</el-form-item>
						<el-form-item label="职能" prop="classifyName">
							<el-input v-model="groupforSet.classifyName" disabled="true" class="w400" clearable></el-input>
						</el-form-item>											
						<el-form-item label="身份证号" prop="idNumber">
						  <el-input v-model="groupforSet.idNumber" class="w400"  disabled="true" clearable></el-input>
						</el-form-item>
						<el-form-item label="邮箱" prop="email">
						  <el-input v-model="groupforSet.email" class="w400"  disabled="true" clearable></el-input>
						</el-form-item>
						<el-form-item label="手机号" prop="phone">
						  <el-input v-model="groupforSet.phone" class="w400"  disabled="true" clearable></el-input>
						</el-form-item>
						<el-form-item label="选择角色" prop="roles">	
							<span style="margin-left:15px">{{groupforSet.roles}}</span>
						</el-form-item>							
						<el-form-item label="备注" prop="remarks">
							<span style="margin-left:15px">{{groupforSet.remarks}}</span>
						</el-form-item>

					  </el-form> 
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogViewUserFun')">关闭</el-button>
						</span>
					</el-dialog>`,
		components: {
		},
		data() {
			return {
				groupforSet:{
					id:'',
					name:'',
					username:'',
					department:null,
					departmentName:'',
					classifyName:'',
					email:'',
					phone:'',
					remarks:'',
					idNumber:'',
					simpleName:'',
					roles:[]
				},

			}
		},
		watch:{
			dialogViewUser(){
				this.groupforSet.id=this.editData.id;
				this.groupforSet.name=this.editData.name;
				this.groupforSet.username=this.editData.username;
				this.groupforSet.remarks=this.editData.remarks;
				this.groupforSet.email=this.editData.email;
				this.groupforSet.phone=this.editData.phone;
				this.groupforSet.idNumber=this.editData.idNumber;
				this.groupforSet.simpleName=this.editData.simpleName;
				this.groupforSet.classifyName=this.editData.classifyName;
				if(this.groupforSet.username=='admin'){
					this.groupforSet.departmentName='公司';
				}else{
					this.groupforSet.departmentName=this.editData.departmentName;
				}
				this.loadRoles();
			}
		},
		methods: {
			dialogViewUserFun() {
				this.$emit
			},
			loadRoles(){
				apiRequest("/user/info?id="+this.groupforSet.id,{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.groupforSet.roles=response.data.data.roleNames;
						if(this.groupforSet.roles==''){
							this.groupforSet.roles='无';
						}
					}
				})
			},
		},
	}
	return viewuser
})
