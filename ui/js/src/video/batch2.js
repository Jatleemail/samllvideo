define([], function() {
	const batch2 = {
		props: ["dialogBatchUpdate","selectData","currentUser","selectDisabled"],
		template: `<el-dialog :visible.sync="dialogBatchUpdate" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">数据填充</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<el-form class="qx_preview clearfix" ref="groupforSet" :rules="rules" :model="groupforSet" size="mini" >
								<div class="qx_form_section qx_inline">	
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="需求提出人" prop="applyPerson">
											<el-select v-model="groupforSet.applyPerson" placeholder="请选择" filterable class="w220" @change="handlePersonChange" clearable>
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
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="视频类型" prop="videoType">
											<el-select v-model="groupforSet.videoType" placeholder="请选择"  class="w220"  clearable  @change="handleVideoType">
												<el-option v-for="item in videoTypeOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="编导" prop="directorPerson">
											<el-select v-model="groupforSet.directorPerson" placeholder="请选择" filterable class="w220" clearable>
												<el-option v-for="item in directorOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="摄像" prop="photoPerson">
											<el-select v-model="groupforSet.photoPerson" placeholder="请选择"  filterable class="w220" clearable>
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
					simpleName:'',
					status:1,
					videoUrl:'',
					videoType:'',
					directorPerson:'',
					photoPerson:'',
					actComment:'',
					videoFileList:[],
				},
				applyOption:[],
				codeOption:[],
				videoTypeOption:[],
				photoOption:[],
				directorOption:[],
				commentOption:[],
				buttonDisabled:false,
				videoLimit:2,
				mediaOption:[],
				lineOption:[],
				channelOption:[],
				rules:{
					applyPerson: [{required: true,message: '请选择需求提出人',trigger: 'blur'}],
					applyTime:[{required:true,message:'请选择需求提出时间',trigger:'blur'}],
					publishTime:[{required:true,message:'请选择需求完成时间',trigger:'blur'}],
					customerId:[{required:true,message:'请选择客户唯一编码',trigger:'blur'}],
					directorPerson: [{validator:validateDirector,trigger: 'change'}],
					photoPerson:[{validator:validatePhotoPerson,trigger:'change'}],
					videoType:[{required:true,message:'请选择视频类型',trigger:'blur'}],
					mediaName:[{required:true,message:'请选择媒体简称',trigger:'blur'}],
					channelId:[{required:true,message:'请选择媒体采购产品',trigger:['blur','change']}],
				},
			}
		},
		watch:{
			dialogBatchUpdate:function(){
				this.buttonDisabled=false;
				this.resetForm();
				this.loadSelectItems();
				this.groupforSet.publishTime=this.dateToString(new Date());
			}
		},
		methods: {
			cancel(){
				this.resetForm();
				this.$emit('dialogBatchUpdateFun');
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
					this.groupforSet.applyPerson='';
					this.groupforSet.applyTime='';
					this.groupforSet.customerId="";
					this.groupforSet.channelId="";
					this.groupforSet.mediaName="";
					this.groupforSet.photoPerson="";
					this.groupforSet.directorPerson="";
					this.groupforSet.actComment="";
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
			handleVideoType(val){
				this.$refs['groupforSet'].clearValidate("directorPerson");
				this.$refs['groupforSet'].clearValidate("photoPerson");
			},
			submit(){
				this.$refs['groupforSet'].validate((valid)=>{
					if(valid){
						this.buttonDisabled=true;
						var arr=[];
						debugger;
						for(var i=0;i<this.selectData.length;i++){
							arr.push(this.selectData[i].id)
						}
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
