define([], function() {
	const batch2 = {
		props: ["dialogBatchUpdate","selectData","currentUser","editData"],
		template: `<el-dialog :visible.sync="dialogBatchUpdate" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">数据填充</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<el-form class="qx_preview clearfix" :rules="rules" ref="groupforSet"  :model="groupforSet" size="mini" >
								<div class="qx_form_section qx_inline">	
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="需求提出人" prop="applyPerson">
											<el-select v-model="groupforSet.applyPerson" filterable placeholder="请选择"  class="w220" @change="handlePersonChange" clearable>
												<el-option v-for="item in applyOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="需求提出组" prop="applyGroup">
											<el-input  v-model="groupforSet.applyGroup"  class="w220 " clearable disabled="true"></el-input>	
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="需求提出时间" prop="applyTime">
											<el-date-picker type="date" v-model="groupforSet.applyTime" placeholder="请选择" value-format="yyyy-MM-dd" clearable></el-date-picker>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="需求完成时间" prop="publishTime">
											<el-date-picker type="date" v-model="groupforSet.publishTime" placeholder="请选择"  value-format="yyyy-MM-dd" clearable></el-date-picker>
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="客户唯一编码" prop="customerId">
											<el-select v-model="groupforSet.customerId" placeholder="请选择" filterable  class="w220" @change="handleCustomerChange" clearable>
												<el-option v-for="item in codeOption" :key="item.id" :label="item.code" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="客户简称" prop="simpleName">
											<el-input v-model="groupforSet.simpleName" class="w220" disabled="true"/>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="媒体简称" prop="mediaName">
											<el-select v-model="groupforSet.mediaName" placeholder="请选择" filterable  class="w220" @change="handleMediaChange" clearable>
												<el-option v-for="item in mediaOption" :key="item" :label="item" :value="item"></el-option>
											</el-select>
										</el-form-item>
									</div>									
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="媒体采购产品" prop="channelId">
											<el-select v-model="groupforSet.channelId" placeholder="请选择" filterable  class="w220" clearable>
												<el-option v-for="item in lineOption" :key="item.id" :label="item.lineName" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>															
								</div>							
							</el-form> 
						</div>		
						<span slot="footer" class="dialog-footer">
							<el-button @click="cancel">取 消</el-button>
							<el-button type="primary" @click="submit" :disabled="buttonDisabled">提交</el-button>
						</span>
					</el-dialog>`,
		data() {
			return {
				groupforSet: {
					applyGroup:'',
					applyPerson: '',
					applyTime:'',
					mediaName:'',
					publishTime: '',
					customerId:"",
					simpleName:'',
					lineName:'',
					status:1,
					channelId:'',
					picUrl:'',
					photoFileList:[]
				},
				applyOption:[],
				codeOption:[],
				buttonDisabled:false,
				mediaOption:[],
				lineOption:[],
				channelOption:[],
				rules: {
					applyPerson: [{required: true,message: '请选择需求提出人',trigger: 'blur'}],
					applyTime:[{required:true,message:'请选择需求提出时间',trigger:'blur'}],
					publishTime:[{required:true,message:'请选择需求完成时间',trigger:'blur'}],
					customerId:[{required:true,message:'请选择客户唯一编码',trigger:'blur'}],
					mediaName:[{required:true,message:'请选择媒体简称',trigger:'blur'}],
					channelId:[{required:true,message:'请选择媒体采购产品',trigger:['blur','change']}]
				},
			}
		},
		watch:{
			dialogBatchUpdate:function(newVal,oldVal){
				if(newVal){
					this.buttonDisabled=false;
					this.resetForm();
					this.loadSelectItems();
					this.groupforSet.publishTime=this.dateToString(new Date());
				}
			}
		},
		methods: {
			cancel(){
				this.resetForm();
				this.$emit('dialogBatchUpdateFun');
			},
			loadSelectItems(){
				apiRequest("/picture/selectItems?company="+this.currentUser.company,{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.applyOption=response.data.data.applyOption;
						this.codeOption=response.data.data.customerOption;
						this.mediaOption=response.data.data.mediaOption;
						this.channelOption=response.data.data.lineOption;
					}
				}).catch(error=>{
					console.log(error);
				})				
			},
			handleCustomerChange(val){
				debugger;
				apiRequest("/customer/info?id="+val,{method:'get'}).then(resp=>{
					if(resp.status=='200'){
						let resData=resp.data.data;
						this.groupforSet.simpleName=resData.simpleName;
					}
				}).catch(error=>{
					console.log(error);
				})	
			},
			handleMediaChange(val){
				this.groupforSet.channelId="";
				this.lineOption=this.channelOption[val];	
			},			
			resetForm(){
				if(this.$refs['groupforSet']!==undefined){
					this.groupforSet.applyPerson='';
					this.groupforSet.applyTime='';
					this.groupforSet.customerId="";
					this.groupforSet.channelId="";
					this.groupforSet.mediaName="";
					this.$refs['groupforSet'].resetFields();
					this.$nextTick(function(){
						this.$refs['groupforSet'].clearValidate();
					})
				}			
			},
			handlePersonChange(val){
				if(val!=''){
					apiRequest("/user/info?id="+val,{method:'get'}).then(response=>{
						if(response.status=='200'){
							this.groupforSet.applyGroup=response.data.data.departmentName;
						}
					}).catch(error=>{
						console.log(error);
					})
				}else{
					this.groupforSet.applyGroup='';
				}
			},
			submit(){
				this.$refs['groupforSet'].validate((valid)=>{
					if(valid){
						this.buttonDisabled=true;
						var arr=[];
						for(var i=0;i<this.selectData.length;i++){
							arr.push(this.selectData[i].id)
						}
						this.groupforSet.selectData=arr;
						let opt={
							method:'post',
							data: JSON.stringify(this.groupforSet),
						};
						apiRequest("/picture/update",opt).then(response=>{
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
			
			},
			dateToString: function(date){ 
				var year = date.getFullYear(); 
				var month =(date.getMonth() + 1).toString(); 
				var day = (date.getDate()).toString();  
				if (month.length == 1) { 
					month = "0" + month; 
				} 
				if (day.length == 1) { 
					day = "0" + day; 
				}
				var dateTime = year + "-" + month + "-" + day;
				return dateTime; 
			},
	
		},
	}
	return batch2
})
