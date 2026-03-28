define([], function() {
	const editCustomer = {
		props: ["dialogEditCustomer","editData","saleGroupOption","salePersonOption"],
		template: `<el-dialog :visible.sync="dialogEditCustomer" :close-on-click-modal="false" :show-close="false" top="6vh" width="750px" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">编辑客户</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogEditCustomerFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form class="qx_preview clearfix" ref="groupforSet" :rules="rules" :model="groupforSet" label-width="25%" size="mini">
						<el-form-item label="客户唯一编码" prop="code">
							<el-input v-model.trim="groupforSet.code" placeholder="请输入客户唯一编码" clearable class="w400 fl"></el-input>
					  	</el-form-item>	
						  <el-form-item label="客户属性" prop="ownerProp">
						  <el-select v-model="groupforSet.ownerProp" placeholder="请选择" filterable  class="w400 fl"  clearable>
							 <el-option v-for="item in ownerPropOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
							</el-select>
					  </el-form-item>	
					  <el-form-item label="二代简称" prop="secondName">
						<el-input v-model.trim="groupforSet.secondName" placeholder="请输入二代简称" clearable class="w400 fl"></el-input>
					  </el-form-item>						
						<el-form-item label="客户简称" prop="simpleName">
							<el-select v-model="groupforSet.simpleName" placeholder="请选择" filterable  class="w400 fl"  clearable>
							 	<el-option v-for="item in simpleNameOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
						  	</el-select>
						</el-form-item>
						<el-form-item label="客户全称" prop="wholeName">
							<el-select v-model="groupforSet.wholeName" placeholder="请选择" filterable  class="w400 fl"  clearable>
								<el-option v-for="item in wholeNameOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
							</el-select>
						</el-form-item>					
						  <el-form-item label="推广主体" prop="subjectId">
						    <el-select v-model="groupforSet.subjectId" placeholder="请选择" filterable  class="w400 fl"  clearable>
							  <el-option v-for="item in subjectOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
						    </el-select>
						  </el-form-item>						  					  
						  <el-form-item label="收款主体" prop="typeId">
							<el-select v-model="groupforSet.typeId" placeholder="请选择" filterable  class="w400 fl" clearable>
								<el-option v-for="item in typeOption"  :label="item.name" :value="item.id" :key="item.id"></el-option>
							</el-select>
						  </el-form-item>						  
						  <el-form-item label="所属销售组" prop="saleGroupId">
								<el-select v-model="groupforSet.saleGroupId" placeholder="请选择"  class="w400 fl" clearable >
									<el-option v-for="item in saleGroupOption"  :label="item.name" :value="item.id" :key="item.id"></el-option>
								</el-select>
						  </el-form-item>						  

						  <el-form-item label="备注" prop="demo">
							<el-input type="textarea" v-model.trim="groupforSet.demo" placeholder="" clearable class="w400 fl"></el-input>
						  </el-form-item>
						</el-form> 		
						<span slot="footer" class="dialog-footer">
							<el-button @click="cancel">取 消</el-button>
							<el-button type="primary" @click="submit" :disabled="buttonDisabled">提交</el-button>
						</span>
					</el-dialog>`,
		data() {
			var validateCodeUniq=(rule,value,callback)=>{
				let opt={
					method:'get',
				};
				apiRequest("/customer/validate?code="+value+"&id="+this.groupforSet.id,opt).then(resp=>{
					if(resp.status=='200'){
						let flag=resp.data.data>0;
						if(flag){
							callback(new Error('客户唯一编码已存在！'));
						}else{
							callback();
						}
					}
				}).catch(error=>{
					console.log(error);
				})
				
			};		
			return {
				groupforSet: {
					code:'',
					simpleName: '',
					wholeName:'',
					ownerProp:'',
					secondName:'',
					// channelId:'',
					// mediaName:'',
					// lineName:'',
					typeId:"",
				//	phone: '',
					saleGroupId:"",
				//	salePersonId:"",
					subjectId:'',
					demo:"",
				//	productName:'',
					id:''
				},
				option:[],
				// mediaOption:[],
				// lineOption:[],
				typeOption:[],
			//	channelOption:[],
				subjectOption:[],
				simpleNameOption:[],
				wholeNameOption:[],
				ownerPropOption:[],
			//	userOption:[],
				buttonDisabled: false,
				rules: {
					code: [{required: true,message: '请输入客户唯一编码',trigger: 'blur'},{validator:validateCodeUniq,trigger:'blur'}],
					simpleName: [{required: true,message: '请选择简称',trigger: 'blur'}],
					wholeName: [{required: true,message: '请选择全称',trigger: 'blur'}],
					ownerProp:[{required:true,message:'请选择客户属性',trigger:'blur'}],
				//	channelId: [{required: true,message: '请选择媒体简称',trigger: 'blur'}],
					subjectId:[{required:true,message:'请选择推广主体',trigger:'blur'}],
					saleGroup: [{required: true,message: '请选择销售组',trigger: 'blur'}],
				//	salePersonId: [{required: true,message: '请选择直接销售',trigger: 'blur'}],
				},
				currentUser:{},
			}
		},
		watch:{
			dialogEditCustomer:function(newVal,oldVal){
				if(newVal){
					this.currentUser=getCurrentUserInfo();
					this.buttonDisabled=false;
					this.resetForm();
					this.groupforSet.code=this.editData.code;
					// this.groupforSet.saleGroupId=this.editData.saleGroupId;
					// this.groupforSet.salePersonId=this.editData.salePersonId;
					this.groupforSet.id=this.editData.id;
					this.groupforSet.simpleName=this.editData.simpleName;
					this.groupforSet.wholeName=this.editData.wholeName;
					this.groupforSet.ownerProp=this.editData.ownerProp;
					this.groupforSet.secondName=this.editData.secondName;
					this.groupforSet.saleGroupId=this.editData.saleGroupId;
					// this.groupforSet.channelId=this.editData.channelId;
					// this.groupforSet.mediaName=this.editData.mediaName;
					// this.groupforSet.lineName=this.editData.lineName;
					this.groupforSet.typeId=this.editData.typeId;
					this.groupforSet.subjectId=this.editData.subjectId;
					// this.groupforSet.phone=this.editData.phone;
					this.groupforSet.demo=this.editData.demo;
					//this.groupforSet.productName=this.editData.productName;
					this.loadSelectItems();
				}
			}
		},
		methods: {
			cancel(){
				this.resetForm();
				this.$emit('dialogEditCustomerFun');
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
				apiRequest("/customer/selectItems?company="+this.currentUser.company,opt).then(response=>{
					if(response.status=='200'){
						this.simpleNameOption=response.data.data.simpleNameOption;
						this.wholeNameOption=response.data.data.wholeNameOption;
					//	this.mediaOption=response.data.data.mediaOption;
						this.option=response.data.data.lineOption;
					//	this.lineOption=this.option[this.groupforSet.mediaName];
						this.typeOption=response.data.data.typeOption;
						this.subjectOption=response.data.data.subjectOption;
					//	this.userOption=response.data.data.userOption;
						this.ownerPropOption=response.data.data.ownerPropOption;
					//	this.salePersonOption=this.userOption[this.groupforSet.saleGroupId];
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
						apiRequest("/customer/update",opt).then(response=>{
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
			
		}
	}
	return editCustomer
})
