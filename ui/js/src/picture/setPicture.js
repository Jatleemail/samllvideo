define([], function() {
	const setPicture = {
		props: ["dialogSetPicture","editData","currentUser"],
		template: `<el-dialog :visible.sync="dialogSetPicture" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span class="qx_title_name">编辑图片</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<el-form class="qx_preview clearfix" :rules="rules" ref="groupforSet"  :model="groupforSet" size="mini" >
								<div class="qx_form_section qx_inline">	
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="需求提出人" prop="applyPerson">
											<el-select v-model="groupforSet.applyPerson" placeholder="请选择" filterable clearable  class="w220" @change="handlePersonChange">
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
											<el-date-picker type="date" v-model="groupforSet.applyTime" clearable placeholder="请选择" value-format="yyyy-MM-dd" ></el-date-picker>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="需求完成时间" prop="publishTime">
											<el-date-picker type="date" v-model="groupforSet.publishTime" placeholder="请选择" clearable value-format="yyyy-MM-dd"></el-date-picker>
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">
										<el-form-item label="产出组" prop="productGroup">
											<el-input v-model="groupforSet.productGroup"  disabled="true" class="w220" clearable ></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="图片制作人" prop="productPersonName">
											<el-input v-model="groupforSet.productPersonName"  disabled="true" class="w220" clearable ></el-input>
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
											<el-select v-model="groupforSet.mediaName" placeholder="请选择" filterable class="w220" @change="handleMediaChange" clearable>
												<el-option v-for="item in mediaOption" :key="item" :label="item" :value="item"></el-option>
											</el-select>
										</el-form-item>
									</div>										

									<div class="qx_cursor_move clearfix">											
										<el-form-item label="媒体采购产品" prop="channelId">
											<el-select v-model="groupforSet.channelId" placeholder="请选择" filterable class="w220" clearable>
												<el-option v-for="item in lineOption" :key="item.id" :label="item.lineName" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>	
								</div>
								<div class="qx_cursor_move clearfix">
									<el-form-item label="上传图片" prop="picUrl">
										<el-upload ref="upload" :action="uploadPicActionUrl" 
										:limit="photoLimit" :file-list="photoFileList" list-type="picture-card"
										:on-preview="handlePhotoPreview" :on-change="OnPhotoChange" 
										:on-remove="handlePhotoRemove" :on-exceed="handlePhotoExceed"
										:on-success="handleSuccess"
										accept="image/jpg,image/png,image/jpeg" :auto-upload="true" name="file">
										<i class="el-icon-plus" ></i>
											<div class="el-upload__tip" slot="tip">只能上传jpg/png文件，最多上传1张且单张图片不超过30M</div>
										</el-upload>
										<el-dialog :visible.sync="dialogPhotoVisible" append-to-body>
											<img width="100%" :src="dialogPhotoUrl" alt="">
										</el-dialog>										
									</el-form-item>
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
					publishTime: '',
					customerId:"",
					simpleName:'',
					mediaName:'',
					lineName:'',
					status:1,
					picUrl:'',
					channelId:'',
					fileIds:[]
				},
				mediaOption:[],
				lineOption:[],
				channelOption:[],
				applyOption:[],
				codeOption:[],
				buttonDisabled:false,
				photoLimit:1,
				dialogPhotoVisible:false,
				dialogPhotoUrl:'',		
				uploadPicActionUrl: baseUrl+'/file/upload?module=picture'	,	
				photoFileList:[],
				photoList:[],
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
			dialogSetPicture:function(newVal,oldVal){
				if(newVal){
					this.buttonDisabled=false;
					this.resetForm();
					this.photoList=[];
					this.groupforSet.channelId=this.editData.channelId;
					this.groupforSet.mediaName=this.editData.mediaName;
					this.groupforSet.lineName=this.editData.lineName;		
					this.groupforSet.id=this.editData.id;
					this.groupforSet.applyPerson=this.editData.applyPerson;
					this.groupforSet.applyGroup=this.editData.applyGroup;
					this.groupforSet.productPerson=this.editData.productPerson;
					this.groupforSet.productPersonName=this.editData.productPersonName;
					this.groupforSet.productGroup=this.editData.productGroup;
					this.groupforSet.applyTime=this.editData.applyTime;
					this.groupforSet.picUrl=this.editData.picUrl;
					this.groupforSet.publishTime=this.editData.publishTime;				
					this.groupforSet.customerId=this.editData.customerId;
					this.groupforSet.simpleName=this.editData.simpleName;
					this.photoFileList=[];
					apiRequest("/file/list?relateId="+this.groupforSet.id,{method:'get'}).then(response=>{
						if(response.status=='200'){
							this.groupforSet.fileIds=response.data.data;
							if(this.groupforSet.fileIds&&this.groupforSet.fileIds.length>0){
								for(var i=0;i<this.groupforSet.fileIds.length;i++){
									var obj={};
									obj.url=this.groupforSet.fileIds[i].path;
									obj.id=this.groupforSet.fileIds[i].id;
									obj.name=this.groupforSet.fileIds[i].name;
									this.photoFileList.push(obj);
								}
							}
						}
					}).catch(error=>{
						console.log(error);
					})
					setTimeout(this.loadSelectItems(),500);
				}
			}
		},
		methods: {
			cancel(){
				this.resetForm();
				this.$emit('dialogSetPictureFun');
			},
			loadSelectItems(){
				apiRequest("/picture/selectItems?company="+this.currentUser.company,{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.applyOption=response.data.data.applyOption;
						this.codeOption=response.data.data.customerOption;
						this.mediaOption=response.data.data.mediaOption;
						this.channelOption=response.data.data.lineOption;
						this.lineOption=this.channelOption[this.groupforSet.mediaName];
					}
				}).catch(error=>{
					console.log(error);
				})				
			},
			handleCustomerChange(val){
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
						this.groupforSet.fileIds=this.photoList;
						var arr=[this.editData.id];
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
			handlePhotoPreview(file){
				this.dialogPhotoUrl=file.url;
				this.dialogPhotoVisible=true;
			},
			OnPhotoChange(file,fileList){
				let isType = file.type === 'image/jpeg' || 'image/png'||'image/jpg'
				let isLt5M = file.size / 1024 / 1024 < 30
				if (!isType) {
					this.$message.error('上传图片只能是 JPG 格式!');
					fileList.pop()
				}
				if (!isLt5M) {
					this.$message.error('上传图片大小不能超过 30MB!');
					fileList.pop()
				}
				this.photoFileList=fileList;
			},
			handleSuccess(res,file){
				this.photoList.push(res.data);
			},
			handlePhotoRemove(file,fileList){
				var id=file.id;
				if(file.response&&file.response.data){
					id=file.response.data.id;
				}
				if(id){
					apiRequest("/file/delete?module=picture&id="+id,{method:'delete'}).then(response=>{
						if(response.status=='200'){
							this.groupforSet.fileIds.remove(response.data);
						}
					}).catch(error=>{
						console.log(error);
					})				
				}
				this.photoFileList=fileList;
			},
			handlePhotoExceed(files, fileList) {
				this.$message.warning(`当前限制选择 1 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
			},
						
		}
	}
	return setPicture
})
