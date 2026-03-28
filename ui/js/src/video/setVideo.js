define([], function() {
	const setVideo = {
		props: ["dialogSetVideo","editData","currentUser","selectDisabled"],
		template: `<el-dialog :visible.sync="dialogSetVideo" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">编辑视频</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<el-form class="qx_preview clearfix" ref="groupforSet" :rules="rules" :model="groupforSet" size="mini" >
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
										<el-form-item label="产出组" prop="productGroup">
											<el-input v-model="groupforSet.productGroup"  disabled="true" class="w220" clearable ></el-input>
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
											<el-select v-model="groupforSet.mediaName" filterable placeholder="请选择"  class="w220" @change="handleMediaChange" clearable>
												<el-option v-for="item in mediaOption" :key="item" :label="item" :value="item"></el-option>
											</el-select>
										</el-form-item>
									</div>									

									<div class="qx_cursor_move clearfix">											
										<el-form-item label="媒体采购产品" prop="channelId">
											<el-select v-model="groupforSet.channelId" filterable placeholder="请选择"  class="w220" clearable>
												<el-option v-for="item in lineOption" :key="item.id" :label="item.lineName" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>		
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="视频类型" prop="videoType">
											<el-select v-model="groupforSet.videoType" placeholder="请选择"  class="w220" clearable @change="handleVideoType">
												<el-option v-for="item in videoTypeOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="剪辑" prop="productPersonName">
											<el-input v-model="groupforSet.productPersonName" disabled="true" class="w220"></el-input>
										</el-form-item>
									</div>									
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="编导" prop="directorPerson">
											<el-select v-model="groupforSet.directorPerson" filterable placeholder="请选择"  class="w220" clearable>
												<el-option v-for="item in directorOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="摄像" prop="photoPerson">
											<el-select v-model="groupforSet.photoPerson" filterable placeholder="请选择"  class="w220" clearable>
												<el-option v-for="item in photoOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>																		
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="视频表现" prop="actComment">
											<el-select v-model="groupforSet.actComment" placeholder="请选择"  class="w220" clearable>
												<el-option v-for="item in commentOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>										
								</div>
								<div class="qx_form_section">
									<el-form-item label="上传视频" prop="videoUrl">
										<el-upload 
												:action="uploadVideoActionUrl" 
												:limit="videoLimit"
												:on-preview="videoHandlePreview"
												:on-remove="videoHandleRemove"
												:on-exceed="handleVideoExceed"
												:file-list="videoFileList"
												accept="file/*"
												:on-success="handleVideoSuccess"
												:on-change="uploadVideo"
												ref="uploadVideo"
												show-file-list="false"
												:auto-upload="true"
												name="file">
											<i class="el-icon-plus" ></i>
											<div class="el-upload__tip" slot="tip">只能上传视频文件，最多上传1个且单个不超过30M</div>
										</el-upload>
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
			var validateDirector=(rule,value,callback)=>{
				if((this.groupforSet.videoType=='video_videotype_1'||this.groupforSet.videoType=='video_videotype_3')&&(value==null||value=='')){
					callback(new Error('实拍和创意制作时请选择编导！'));
				}else{
					callback();
				}
			};
			var validatePhotoPerson=(rule,value,callback)=>{
				if(this.groupforSet.videoType=='video_videotype_1'&&(value==null||value=='')){
					callback(new Error('实拍类型时请选择摄像！'));
				}else{
					callback();
				}
			};
			return {
				groupforSet: {
					applyGroup:'',
					applyPerson: '',
					applyTime:'',
					channelId:'',
					mediaName:'',
					publishTime: '',
					customerId:"",
					status:1,
					videoUrl:'',
					videoType:'',
					directorPerson:'',
					photoPerson:'',
					actComment:'',
					productPersonName:'',
					fileIds:[],
				},
				mediaOption:[],
				lineOption:[],
				channelOption:[],
				applyOption:[],
				codeOption:[],
				videoTypeOption:[],
				photoOption:[],
				directorOption:[],
				commentOption:[],
				buttonDisabled:false,
				videoLimit:1,
				videoFileList:[],
				videoList:[],
				dialogVideoVisible:false,
				uploadVideoActionUrl: baseUrl+'/file/upload?module=video'	,	
				rules:{
					applyPerson: [{required: true,message: '请选择需求提出人',trigger: 'blur'}],
					applyTime:[{required:true,message:'请选择需求提出时间',trigger:'blur'}],
					publishTime:[{required:true,message:'请选择需求完成时间',trigger:'blur'}],
					customerId:[{required:true,message:'请选择客户简称',trigger:'blur'}],
					mediaName:[{required:true,message:'请选择媒体简称',trigger:'blur'}],
					channelId:[{required:true,message:'请选择媒体采购产品',trigger:['blur','change']}],
					directorPerson: [{validator:validateDirector,trigger: 'change'}],
					photoPerson:[{validator:validatePhotoPerson,trigger:'change'}],
					videoType:[{required:true,message:'请选择视频类型',trigger:'blur'}],
				},
			}
		},
		watch:{
			dialogSetVideo:function(){
				this.buttonDisabled=false;
				this.resetForm();
				this.videoList=[];
				this.groupforSet.id=this.editData.id;
				this.groupforSet.applyPerson=this.editData.applyPerson;
				this.groupforSet.applyGroup=this.editData.applyGroup;
				this.groupforSet.applyTime=this.editData.applyTime;
				this.groupforSet.videoUrl=this.editData.videoUrl;
				this.groupforSet.publishTime=this.editData.publishTime;
				this.groupforSet.mediaName=this.editData.mediaName;
				this.groupforSet.channelId=this.editData.channelId;
				this.groupforSet.customerId=this.editData.customerId;
				this.groupforSet.productPerson=this.editData.productPerson;
				this.groupforSet.productPersonName=this.editData.productPersonName;
				this.groupforSet.productGroup=this.editData.productGroup;
				this.groupforSet.videoType=this.editData.videoType;
				this.groupforSet.actComment=this.editData.actComment;
				this.groupforSet.photoPerson=this.editData.photoPerson;
				this.groupforSet.directorPerson=this.editData.directorPerson;
				this.groupforSet.simpleName=this.editData.simpleName;
				this.videoFileList=[];			
				apiRequest("/file/list?relateId="+this.groupforSet.id,{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.groupforSet.fileIds=response.data.data;
						if(this.groupforSet.fileIds&&this.groupforSet.fileIds.length>0){
							for(var i=0;i<this.groupforSet.fileIds.length;i++){
								var obj={};
								obj.url=this.groupforSet.fileIds[i].path;
								obj.id=this.groupforSet.fileIds[i].id;
								obj.name=this.groupforSet.fileIds[i].name;
								this.videoFileList.push(obj);
							}
						}
					}
				}).catch(error=>{
					console.log(error);
				})
				setTimeout(this.loadSelectItems(),500);
			}
		},
		methods: {
			cancel(){
				this.resetForm();
				this.$emit('dialogSetVideoFun');
			},
			loadSelectItems(){
				let departId='';
				if( (this.currentUser.videoPermits.indexOf(1)!=-1&&this.currentUser.videoPermits.indexOf(2)==-1)||(this.currentUser.videoPermits.indexOf(3)!=-1&&this.currentUser.videoPermits.indexOf(2)==-1)){
					departId=this.currentUser.department;
				}
				apiRequest("/video/selectItems?depart="+departId+"&company="+this.currentUser.company,{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.applyOption=response.data.data.applyOption;
						this.directorOption=response.data.data.directorOption;
						this.photoOption=response.data.data.photoOption;
						this.commentOption=response.data.data.commentOption;
						this.videoTypeOption=response.data.data.videoTypeOption;
						this.codeOption=response.data.data.customerOption;
						this.mediaOption=response.data.data.mediaOption;
						this.channelOption=response.data.data.lineOption;
						this.lineOption=this.channelOption[this.groupforSet.mediaName];
					}
				}).catch(error=>{
					console.log(error);
				})				
			},
			resetForm(){
				if(this.$refs['groupforSet']!==undefined){
					this.$refs['groupforSet'].resetFields();
					this.$nextTick(function(){
						this.$refs['groupforSet'].clearValidate();
					})
				}			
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
			handleVideoType(val){
				this.$refs['groupforSet'].clearValidate("directorPerson");
				this.$refs['groupforSet'].clearValidate("photoPerson");
			},
			submit(){
				this.$refs['groupforSet'].validate((valid)=>{
					if(valid){
						if((this.groupforSet.actComment=='video_actcomment_2'||this.groupforSet.actComment=='video_actcomment_3')&&this.videoFileList.length==0){
							this.$alert('设置视频表现时请上传相关视频!', "提示", {
								confirmButtonText: "确定",
								type: "warning",
								dangerouslyUseHTMLString:true
							});
						}else{
							this.buttonDisabled=true;
							this.groupforSet.fileIds=this.videoList;
							var arr=[this.editData.id];
							this.groupforSet.selectData=arr;
							let opt={
								method:'post',
								data: JSON.stringify(this.groupforSet),
							};
							apiRequest("/video/update",opt).then(response=>{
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
			handleVideoExceed(files, fileList) {
				this.$message.warning(`当前限制选择 1 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
			},
			videoHandlePreview(file){
				this.dialogVideoUrl=file.url;
				this.dialogVideoVisible=true;
			},
			videoHandleRemove(file,fileList){
				var id=file.id;
				if(file.response&&file.response.data){
					id=file.response.data.id;
				}
				if(id){
					apiRequest("/file/delete?module=video&id="+id,{method:'delete'}).then(response=>{
						if(response.status=='200'){
							this.groupforSet.fileIds.remove(response.data);
						}
					}).catch(error=>{
						console.log(error);
					})				
				}
				this.videoFileList=fileList;
			},
			handleVideoSuccess(res,file){
				this.videoList.push(res.data);
			},
			uploadVideo(file,fileList){
				let _self = this;
                let isVideo = file.raw.type === 'video/mp4' || file.raw.type === 'video/ogg' || file.raw.type === 'video/flv' || file.raw.type === 'video/avi' || file.raw.type === 'video/wmv' || file.raw.type === 'video/rmvb';
                let isLt30M = file.size / 1024 / 1024 < 30;
                if (!isVideo) {
                    this.$message.warning('请上传正确格式的视频！');
                    fileList.pop();
                } else {
                    if (!isLt30M) {
                        this.$message.warning('上传视频文件大小不能超过 30MB!');
                        fileList.pop();
                    }
                }
				this.videoFileList=fileList;
			},			
			
	
		},
	}
	return setVideo
})
