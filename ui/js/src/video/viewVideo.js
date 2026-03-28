define([], function() {
	const viewVideo = {
		props: ["dialogViewVideo","editData"],
		template: `<el-dialog :visible.sync="dialogViewVideo" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">查看视频</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<el-form class="qx_preview clearfix"  ref="groupforSet"  :model="groupforSet" size="mini" >
								<div class="qx_form_section qx_inline">	
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="需求提出人" prop="applyPersonName">
											<el-input v-model="groupforSet.applyPersonName" class="w220" disabled="true"></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="需求提出组" prop="applyGroup">
											<el-input  v-model="groupforSet.applyGroup"  class="w220 " clearable disabled="true"></el-input>	
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="需求提出时间" prop="applyTime">
											<el-date-picker type="date" v-model="groupforSet.applyTime" disabled="true" value-format="yyyy-MM-dd" clearable></el-date-picker>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="需求完成时间" prop="publishTime">
											<el-date-picker type="date" v-model="groupforSet.publishTime" disabled="true"  value-format="yyyy-MM-dd" clearable></el-date-picker>
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">
										<el-form-item label="产出组" prop="productGroup">
											<el-input v-model="groupforSet.productGroup"  disabled="true" class="w220" clearable ></el-input>
										</el-form-item>
									</div>									
									<div class="qx_cursor_move clearfix">	
									<el-form-item label="客户唯一编码" prop="customerCode">
										<el-input v-model="groupforSet.customerCode"  disabled="true" class="w220" clearable ></el-input>
									</el-form-item>
								</div>
								<div class="qx_cursor_move clearfix">	
									<el-form-item label="客户简称" prop="simpleName">
										<el-input v-model="groupforSet.simpleName"  disabled="true" class="w220" clearable ></el-input>
									</el-form-item>
								</div>
								<div class="qx_cursor_move clearfix">	
									<el-form-item label="媒体简称" prop="mediaName">
										<el-input v-model="groupforSet.mediaName"  disabled="true" class="w220" clearable ></el-input>
									</el-form-item>		
								</div>	
								<div class="qx_cursor_move clearfix">											
									<el-form-item label="媒体采购产品" prop="lineName">
									<el-input v-model="groupforSet.lineName"  disabled="true" class="w220" clearable ></el-input>
									</el-form-item>
								</div>		
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="视频类型" prop="videoTypeName">
										<el-input v-model="groupforSet.videoTypeName" class="w220" disabled="true"></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="剪辑" prop="productPersonName">
											<el-input v-model="groupforSet.productPersonName" disabled="true" class="w220"></el-input>
										</el-form-item>
									</div>									
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="编导" prop="directorPersonName">
										<el-input v-model="groupforSet.directorPersonName" class="w220" disabled="true"></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="摄像" prop="photoPersonName">
										<el-input v-model="groupforSet.photoPersonName" class="w220" disabled="true"></el-input>
										</el-form-item>
									</div>																		
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="视频表现" prop="commentName">
											<el-input v-model="groupforSet.commentName" class="w220" disabled="true"></el-input>
										</el-form-item>
									</div>										
								</div>
								<div class="qx_form_section" >
									<el-form-item label="视频" prop="videoFileList">
										<div v-for="item in groupforSet.videoFileList" :key="item.id" style="float: left;margin-right:15px" v-if="groupforSet.videoFileList.length>0">
											<video id="video"
												:autoplay="false"
												:src="item.path"
												controls="controls"
												class="demo-video"
											>
										</div>
										<div style="margin-left:20px" v-if="groupforSet.videoFileList.length==0">
											<span>无</span>
										</div>
									</el-form-item>
								</div>
							</el-form> 
						</div>		
						<span slot="footer" class="dialog-footer">
							<el-button @click="cancel">关 闭</el-button>
						</span>
					</el-dialog>`,
		data() {
			return {
				groupforSet: {
					applyGroup:'',
					applyPersonName: '',
					applyTime:'',
					channelId:'',
					mediaName:'',
					lineName:'',
					publishTime: '',
					customerCode:"",
					simpleName:'',
					statusName:'',
					videoTypeName:'',
					directorPersonName:'',
					photoPersonName:'',
					actComment:'',
					videoFileList:[],
					productPersonName:'',

				},
			}
		},
		watch:{
			dialogViewVideo:function(newVal,oldVal){
				if(newVal){
					this.resetForm();
					this.groupforSet.id=this.editData.id;
					this.groupforSet.applyPersonName=this.editData.applyPersonName;
					this.groupforSet.applyGroup=this.editData.applyGroup;
					this.groupforSet.applyTime=this.editData.applyTime;
					this.groupforSet.publishTime=this.editData.publishTime;
					this.groupforSet.mediaName=this.editData.mediaName;
					this.groupforSet.lineName=this.editData.lineName;
					this.groupforSet.simpleName=this.editData.simpleName;
					this.groupforSet.productPersonName=this.editData.productPersonName;
					this.groupforSet.productGroup=this.editData.productGroup;
					this.groupforSet.videoTypeName=this.editData.videoTypeName;
					this.groupforSet.commentName=this.editData.commentName;
					this.groupforSet.photoPersonName=this.editData.photoPersonName;
					this.groupforSet.directorPersonName=this.editData.directorPersonName;
					this.groupforSet.customerCode=this.editData.customerCode;
					apiRequest("/file/list?relateId="+this.groupforSet.id,{method:'get'}).then(response=>{
						if(response.status=='200'){
							this.groupforSet.videoFileList=response.data.data;
						}
					}).catch(error=>{
						console.log(error);
					})
				}else{
					let myVideo = document.getElementById('video')  ;
					  //对应video标签的ID
					if(myVideo!=null){
						myVideo.pause();
					}
					
				}
			}
		},
		methods: {
			cancel(){
				this.resetForm();
				this.$emit('dialogViewVideoFun');
			},
			resetForm(){
				if(this.$refs['groupforSet']!==undefined){
					this.$refs['groupforSet'].resetFields();
					this.$nextTick(function(){
						this.$refs['groupforSet'].clearValidate();
					})
				}			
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
	return viewVideo
})
