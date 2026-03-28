define(['js/src/plug/treeSelect.js'], function(treeSelect) {
	const setuser = {
		props: ["dialogSetuser","treeOption","selectNode"],
		template: `<el-dialog :visible.sync="dialogSetuser" class="sh_has_treeselect" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span class="qx_title_name">新增用户</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div style="overflow:auto;">
							<el-form class="qx_preview clearfix" ref="groupforSet" 
							:rules="rules" label-width="150px" 
							:model="groupforSet"  size="mini">
								<el-row>
									<el-col span="11">
										<el-form-item label="用户名" prop="username">
											<el-input v-model.trim="groupforSet.username" placeholder="请输入用户名" class="w220" maxlength="30" show-word-limit clearable></el-input>
										</el-form-item>	
									</el-col>
									<el-col span="11">										
										<el-form-item label="姓名" prop="name">
											<el-input v-model.trim="groupforSet.name" placeholder="请输入姓名" class="w220"  maxlength="30" show-word-limit clearable></el-input>
										</el-form-item>	
									</el-col>
								</el-row>
								<el-row>
									<el-col span="11">				
										<el-form-item label="密码" prop="password">
											<el-input type="password" v-model.trim="groupforSet.password" class="w220"  maxlength="30" show-word-limit autocomplete="off" clearable></el-input>
										</el-form-item>	
									</el-col>
									<el-col span="11">									
										<el-form-item label="确认密码" prop="checkPass">
											<el-input type="password" v-model.trim="groupforSet.checkPass" class="w220"  maxlength="30" show-word-limit autocomplete="off" clearable></el-input>
										</el-form-item>	
									</el-col>
								</el-row>
								<el-row>	
									<el-col span="11">											
										<el-form-item label="所属分组" prop="department">
											<treeselect :options="treeData" v-model="groupforSet.department" class="w220" :disable-branch-nodes="true"  placeholder="请选择..." />
										</el-form-item>
									</el-col>
									<el-col span="11">
										<el-form-item label="职能" prop="classifyId">
											<el-select v-model="groupforSet.classifyId" class="w220" multiple >
												<el-option v-for="item in classifyOption" :key="item.id" :label="item.name" :value="item.id" ></el-option>
											</el-select>
										</el-form-item>
									</el-col>
								</el-row>	
								<el-row>	
									<el-col span="11">	
										<el-form-item label="简称" prop="simpleName">
											<el-input v-model.trim="groupforSet.simpleName" placeholder="请输入简称" class="w220" clearable></el-input>
										</el-form-item>		
									</el-col>
									<el-col span="11">												
										<el-form-item label="身份证号" prop="idNumber">
											<el-input v-model.trim="groupforSet.idNumber" placeholder="请输入身份证号" class="w220"  maxlength="18" show-word-limit clearable></el-input>
										</el-form-item>			
									</el-col>
								</el-row>	
								<el-row>	
									<el-col span="11">															
										<el-form-item label="手机号" prop="phone">
											<el-input v-model.trim="groupforSet.phone" placeholder="请输入手机号" class="w220"  maxlength="11" show-word-limit clearable></el-input>
										</el-form-item>	
									</el-col>
									<el-col span="11">									
										<el-form-item label="邮箱" prop="email">
											<el-input v-model.trim="groupforSet.email" placeholder="请输入邮箱" class="w220"  maxlength="30" show-word-limit clearable></el-input>
										</el-form-item>	
									</el-col>	
								</el-row>		
								<el-row>
									<el-col>
										<el-form-item label="选择角色" prop="roles">	
											<div style="border:1px solid #DCDFE6;width:600px;max-height:200px;overflow:auto;" >
												<el-checkbox-group v-model="groupforSet.roles" style="margin:15px 15px 15px 15px">
													<el-checkbox  v-for="item in roleOption"  :label="item.id">{{item.roleName}}</el-checkbox>
												</el-checkbox-group>
											</div>
										</el-form-item>		
									</el-col>
								</el-row>
								<el-row>
									<el-col>
										<el-form-item label="备注" prop="remarks">
											<el-input type="textarea" v-model.trim="groupforSet.remarks" class="w600"  maxlength="200" show-word-limit placeholder="请输入备注"></el-input>
										</el-form-item>		 					
									</el-col>
								</el-row>
							</el-form> 
						</div>
						<span slot="footer" class="dialog-footer">
							<el-button @click="cancel">取 消</el-button>
							<el-button type="success" @click="submit" :disabled="buttonDisabled">提交</el-button>
						</span>
					</el-dialog>`,
		components: {
			treeSelect,
		},
		data() {
			var validatePass = (rule, value, callback) => {
				if (value === '') {
					callback(new Error('请输入密码'));
				} else {
					if (this.groupforSet.checkPass !== '') {
						this.$refs.groupforSet.validateField('checkPass');
					}
					callback();
				}
			};
			var validatePass2 = (rule, value, callback) => {
				if (value === '') {
					callback(new Error('请再次输入密码'));
				} else if (value !== this.groupforSet.password) {
					callback(new Error('两次输入密码不一致!'));
				} else {
					callback();
				}
			};
			var validateUsername=(rule,value,callback)=>{
				if(value!=''){
					this.$refs['groupforSet'].clearValidate("username");
					apiRequest('/user/validate?username='+this.groupforSet.username,{method:'get'}).then(res=>{
						if(res.status=='200'&&res.data.data>0){
							callback(new Error('用户名已存在!'));
						}else{
							callback();
						}
					});
				}
			};
			validateName=(rule,value,callback)=>{
				this.$refs['groupforSet'].clearValidate("name");
				if(value!=null&&value!=''){
					apiRequest('/user/find/name?name='+value,{method:'get'}).then(res=>{
						if(res.status=='200'&&res.data.data>0){
								callback(new Error("姓名已存在"));
						}else{
							callback();
						}							
						
					});				
				}else{
					callback();
				}
			};
			validateEmailRepeat=(rule,value,callback)=>{
				this.$refs['groupforSet'].clearValidate("email");
				if(value!=null&&value!=''){
					apiRequest('/user/find/email?email='+value.trim(),{method:'get'}).then(res=>{
						if(res.status=='200'&&res.data.data>0){
								callback(new Error("邮箱已存在"));
						}else{
							callback();
						}							
						
					});				
				}else{
					callback();
				}
			};
			return {
				groupforSet: {
					username: '',
					password: '',
					checkPass: '',
					department:null,	
					name: '',
					idNumber:'',
					email:'',
					remarks: '',
					phone:'',
					status: 1,
					simpleName:'',
					classifyId:'',
					roles:[]
				},
				roleOption:[],
				classifyOption:[],
				rules: {
					department: [{required: true,message: '请选择分组',trigger: 'blur'}],
					username: [{required: true,message: '请输入用户名',trigger: 'blur'},{pattern:/^[0-9a-zA-Z_]{1,30}$/,message:'必须为字母、数字或者下划线',trigger:'blur'},{validator:validateUsername,trigger:'blur'}],
					name: [{required: true,message: '请输入姓名',trigger: 'blur'},{validator:validateName,trigger:'blur'}],
					password: [{required: true,validator: validatePass,trigger: 'blur'},{pattern:/^[0-9a-zA-Z_]{1,30}$/,message:'必须为字母、数字或者下划线',trigger:'blur'}],
					checkPass: [{required: true,validator: validatePass2,trigger: 'blur'}],
					idNumber:[{pattern:/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/, message: '格式不正确', trigger: 'blur' }],//身份证验证
					email:[{ type: 'email', message: '请输入正确的邮箱地址', trigger: ['blur', 'change'] },{validator:validateEmailRepeat,trigger:'blur'}],
					phone:[{pattern:/^\d{11,11}$/, message: '必须为长度11的数字值', trigger: 'blur'}]//手机号验证
				},
				treeData:[],
				buttonDisabled:false
				
			}
		},
		watch:{
			dialogSetuser:function(newVal,oldVal){
				if(newVal){
					this.treeData=this.treeOption;
					this.resetForm();
					this.loadSelectItems("userinfo_classify");
					if(this.selectNode.level==2){
						this.groupforSet.department=this.selectNode.id;
					}else{
						this.groupforSet.department=null;
					}
					this.loadRoles();
				}
			}
		},
		methods: {
			loadSelectItems(type){
				let opt={
					method:'get',
				};
				apiRequest("/dict/find?type="+type,opt).then(response=>{
					if(response.status=='200'){
						this.classifyOption=response.data.data;
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			checkDepartment(val){
				this.$nextTick(()=>{
					this.$refs.groupforSet.validateField('department');
				}) 
			},
			cancel(){
				this.resetForm();
				this.$emit('dialogSetuserFun');
			},
			loadRoles(){
				apiRequest("/role/all",{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.roleOption=response.data.data;
					}
				})
			},
			resetForm(){
				if(this.$refs['groupforSet']!==undefined){
					this.groupforSet.type='';
					this.groupforSet.classifyId='';
					this.$refs['groupforSet'].resetFields();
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
						this.groupforSet.status=1;
						apiRequest("/user/add",opt).then(response=>{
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
	return setuser
})
