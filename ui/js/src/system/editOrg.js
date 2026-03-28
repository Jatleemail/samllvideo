define([], function() {
	const editorg = {
		props: ["dialogEditmechanism","editData"],
		template: `<el-dialog :visible.sync="dialogEditmechanism" class="sh_has_treeselect" :close-on-click-modal="false" :show-close="false" center>
						<div slot="title" class="header-title">
						    <span class="qx_title_name">编辑分组</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form class="pr50" ref="groupforSet" :rules="rules" :model="groupforSet" label-width="25%" size="mini">
						  <el-form-item label="所属公司" prop="companyId" >
						  	<el-select v-model="groupforSet.companyId" class="w400">
								  <el-option v-for="item in companyOption"  :key="item.id" :label="item.name" :value="item.id" ></el-option>
							</el-select>	  
						  </el-form-item>
						  <el-form-item label="分组名称" prop="name">
						    <el-input v-model.trim="groupforSet.name" class="w400" placeholder="请输入分组名称" maxlength="30" show-word-limit clearable></el-input>
						  </el-form-item>
						  <el-form-item label="备注" prop="description">
						    <el-input type="textarea" v-model.trim="groupforSet.description" class="w400" maxlenth="100" show-word-limit placeholder="请输入备注"></el-input>
						  </el-form-item>						  
						</el-form> 
						<span slot="footer" class="dialog-footer">
							<el-button @click="cancel">取 消</el-button>
							<el-button type="success" @click="submit" :disabled="buttonDisabled">提交</el-button>
						</span>
					</el-dialog>`,
		data() {
			var validateNameUniq=(rule,value,callback)=>{
				this.$refs['groupforSet'].clearValidate();
				apiRequest('/department/validate?id='+this.groupforSet.id+'&name='+this.groupforSet.name,{method:'get'}).then(res=>{
					if(res.status=='200'&&res.data.data>0){
						callback(new Error('分组名称已存在!'));
					}else{
						callback();
					}
				});
	
			};			
			return {
				groupforSet: {
					id:'',
					name: '',
					companyId: '',
					description:''
				},
				companyOption:[],
				buttonDisabled:false,
				rules: {
					companyId: [{required: true,message: '请选择所属公司',trigger: 'change'}],
					name: [{required: true,message: '请输入分组名称',trigger: 'blur'},{pattern:/^[\u4E00-\u9FA5A-Za-z0-9-]+$/,message:'仅允许中文、英文、数字、-',trigger:'blur'},{validator:validateNameUniq,trigger:'blur'}],
				},
			}
		},
		watch:{
			dialogEditmechanism(newVal,oldVal){
				if(newVal){
					this.buttonDisabled=false;
					this.resetForm();
					this.groupforSet.name=this.editData.name;
					this.groupforSet.companyId=this.editData.companyId;
					this.groupforSet.id=this.editData.id;
					this.groupforSet.description=this.editData.description;
					this.loadSelectItems();	
				}			
			}
		},
		methods: {
			cancel(){
				this.resetForm();
				this.$emit('dialogEditmechanismFun')
			},
			resetForm(){
				if(this.$refs['groupforSet']!==undefined){
					this.$nextTick(function(){
						this.$refs['groupforSet'].clearValidate();
					})
				}
			},
			loadSelectItems(){
				let opt={
					method:'get',
				};
				apiRequest("/department/selectItems",opt).then(response=>{
					if(response.status=='200'){
						this.companyOption=response.data.data.companyOption;
					//	this.classifyOption=response.data.data.classifyOption;
					}
				}).catch(error=>{
					console.log(error);
				})
			},			
			submit(){
				this.$refs['groupforSet'].validate((valid)=>{
					if(valid){
						this.buttonDisabled=true;
						let opt={
							method:'post',
							data: JSON.stringify(this.groupforSet)
						};
						apiRequest("/department/update",opt).then(response=>{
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
	return editorg
})
