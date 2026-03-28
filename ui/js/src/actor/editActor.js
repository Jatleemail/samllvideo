define([], function() {
    const editActor = {
        props: ["dialogEditActor","editData"],
        template: `<el-dialog :visible.sync="dialogEditActor" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">编辑演员</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<el-form class="qx_preview clearfix" ref="groupforSet" :rules="rules" :model="groupforSet" size="mini" id="actorForm">
								<div class="qx_form_section qx_inline">				
									<div class="qx_cursor_move clearfix">
										<el-form-item label="姓名" prop="actorName">
											<el-input v-model.trim="groupforSet.actorName" placeholder="请输入演员姓名" class="w220" clearable ></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="艺名" prop="displayName">
											<el-input v-model.trim="groupforSet.displayName" placeholder="请输入演员艺名" class="w220" clearable ></el-input>
										</el-form-item>
									</div>								 									
									<div class="qx_cursor_move clearfix">
										<el-form-item label="性别" prop="actorSex" >
											<el-radio-group v-model="groupforSet.actorSex" class="w220" clearable >
												<el-radio v-for="item in sexOption"  :label="item.id">{{item.name}}</el-radio>
											</el-radio-group>								
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="证件类型" prop="cardType">
											<el-select v-model="groupforSet.cardType" placeholder="请选择证件类型"  clearable class="w220" @change="handleCardTypeChange">
												<el-option v-for="item in cardTypeOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>										
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="证件号码" prop="cardNum" id="cardNum">
											<el-input v-model.trim="groupforSet.cardNum" maxlength="50" placeholder="请输入证件号码" class="w220" clearable ></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="年龄段" prop="ageLevel">
										<el-select v-model="groupforSet.ageLevel" placeholder="请选择" class="w220" clearable>
										<el-option
										v-for="item in ageLevelOption"
										:key="item.id"
										:label="item.name"
										:value="item.id">
										</el-option>
									</el-select>
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">
										<el-form-item label="当前价位" prop="price">
											<el-input v-model="groupforSet.price" placeholder="请输入" class="w180" clearable ></el-input>　元
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="录入时间" prop="createTime">
											<el-date-picker type="date" v-model="groupforSet.createTime" placeholder="请选择"  value-format="yyyy-MM-dd" clearable></el-date-picker>
										</el-form-item>
									</div>											
									<div class="qx_cursor_move clearfix">
										<el-form-item label="类别" prop="actorType">
											<el-select v-model="groupforSet.actorType" placeholder="请选择类别"  clearable class="w220" @change="handleActorTypeChange">
												<el-option v-for="item in actorTypeOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix" v-if="showCompany">
										<el-form-item label="经纪公司名称" prop="companyName">
											<el-input v-model.trim="groupforSet.companyName" placeholder="请输入经纪公司名称" class="w220" clearable ></el-input>
										</el-form-item>
									</div>																					
									<div class="qx_cursor_move clearfix">
										<el-form-item :label="bankNumLabelName" prop="bankNum">
											<el-input v-model.trim="groupforSet.bankNum" placeholder="请输入银行卡号" class="w220" clearable ></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item :label="bankDepartLabelName" prop="bankDepart">
											<el-input v-model.trim="groupforSet.bankDepart" placeholder="请输入开户支行" class="w220" clearable ></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item :label="phoneLabelName" prop="phone">
											<el-input v-model.trim="groupforSet.phone" placeholder="请输入联系方式" class="w220" clearable ></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item :label="emailLabelName" prop="email">
											<el-input v-model.trim="groupforSet.email" placeholder="请输入邮箱" class="w220" clearable ></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix required">
										<el-form-item label="常住地址" prop="address">
											<el-select v-model="groupforSet.province" placeholder="请选择省份（直辖市）" class="w100" @change="renderCity" clearable>
												<el-option
												v-for="item in provinceListAll"
												:key="item.name"
												:value="item.name">
												</el-option>
											</el-select>
											<el-select v-model="groupforSet.city"  placeholder="请选择城市" class="w100"   clearable>
												<el-option
												v-for="item in cityListAll"
												:key="item.name"
												:value="item.name">
												</el-option>
											</el-select>
										</el-form-item>
									</div>	
							
								</div>
								<div class="qx_form_section ">
									<div class="qx_cursor_move clearfix">
										<el-form-item label="擅长行业" prop="hangye">
											<el-checkbox-group  v-model="groupforSet.hangye" class="w460">
												<el-checkbox v-for="item in hangyeOption" :label="item.id" :key="item.id">{{item.name}}</el-checkbox>
											</el-checkbox-group>
										</el-form-item>	
									</div>	
									<div class="qx_cursor_move clearfix">
										<el-form-item label="擅长类型" prop="leixing">
											<el-checkbox-group  v-model="groupforSet.leixing" class="w460">
												<el-checkbox v-for="item in leixingOption" :label="item.id" :key="item.id">{{item.name}}</el-checkbox>
											</el-checkbox-group>
										</el-form-item>	
									</div>	
									<div class="qx_cursor_move clearfix">
										<el-form-item label="擅长角色" prop="juese">
											<el-checkbox-group  v-model="groupforSet.juese" class="w460">
												<el-checkbox v-for="item in jueseOption" :label="item.id" :key="item.id">{{item.name}}</el-checkbox>
											</el-checkbox-group>
										</el-form-item>	
									</div>															
									<div class="qx_cursor_move clearfix">
										<el-form-item label="使用评价" prop="comment">
											<el-input type="textarea" v-model.trim="groupforSet.comment" placeholder="请输入"  class="w460" clearable ></el-input>
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">
										<el-form-item label="身份证扫描件" prop="cardPic">
											<el-upload ref="upload" :action="uploadCardAction" multiple
											 :limit="cardLimit" :file-list="cardFileList" list-type="picture-card"
											:on-preview="handleCardPreview" 
											:on-change="handleCardChange" 
											:on-remove="handleCardRemove" 
											:on-exceed="handleCardExceed"
											:on-success="handleCardSuccess"
											accept="image/jpeg,image/png,image/jpg" 
											:auto-upload="true"
											name="file">
												<i class="el-icon-plus" ></i>
												<div class="el-upload__tip" slot="tip">只能上传jpg/png文件，最多上传2张且单张图片不超过10M</div>
											</el-upload>
											<el-dialog :visible.sync="dialogVisible" append-to-body>
												<img width="100%" :src="dialogImageUrl" alt="">
											</el-dialog>
										</el-form-item>
									</div>								
									<div class="qx_cursor_move clearfix">
										<el-form-item label="演员照片" prop="photo">
											<el-upload ref="uploadPhoto" :action="uploadPicAction" multiple 
											:limit="photoLimit" :file-list="photoFileList" list-type="picture-card"
											:on-preview="handlePhotoPreview" 
											:on-change="handlePhotoChange" 
											:on-remove="handlePhotoRemove" 
											:on-exceed="handlePhotoExceed"
											:on-success="handlePhotoSuccess"
											accept="image/jpeg,image/png,image/jpg" 
											:auto-upload="true"
											name="file">
											<i class="el-icon-plus" ></i>
												<div class="el-upload__tip" slot="tip">只能上传jpg/png文件，最多上传3张且单张图片不超过10M</div>
											</el-upload>
											<el-dialog :visible.sync="dialogPhotoVisible" append-to-body>
												<img width="100%" :src="dialogPhotoUrl" alt="">
											</el-dialog>										
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix"> 
										<el-form-item label="上传视频" prop="videoUrl">
												<el-upload 
														:action="uploadVideoAction" 
														:limit="videoLimit"
														:auto-upload="true"						
														:file-list="videoFileList"
														accept="file/*"
														:on-remove="handleVideoRemove"
														:on-exceed="handleVideoExceed"
														:on-success="handleVideoSuccess"
														:on-change="handleVideoChange"
														multiple
														ref="uploadVideo"
														name="file">
													<i class="el-icon-plus" ></i>
													<div class="el-upload__tip" slot="tip">只能上传视频文件，最多上传2个且单个不超过30M</div>
												</el-upload>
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
			var validateAddress=(rule,value,callback)=>{
				value=this.groupforSet.province;
				if(value==null||value==''||value==undefined	){
					callback(new Error('请选择常住地！'));	
				}	
				callback();
			};
            return {
				disabledFlag:true,
                groupforSet: {
                    actorName: '',
                    displayName:'',
                    ageLevel:"",
                    phone:'',
                    address:'',
                    cardNum:"",
                    cardPic:"",
                    bankNum:'',
                    bankDepart: '',
                    email:"",
                    actorType:'',
                    actorSex:"",
					price:null,
					province:"",
					city:"",
                    comment:'',
                    hangye:[],
                    leixing:[],
					juese:[],
					companyName:'',
					cardFiles:[],
					photoFiles:[],
					videoFiles:[],
					createTime:'',
					cardType:''
                },
				cardFileList:[],
				photoFileList:[],
				videoFileList:[],
                customerGroup:[],
				actorTypeOption:[],
				hangyeOption:[],
				leixingOption:[],
				jueseOption:[],
				cardTypeOption:[],
				sexOption:[{id:1,name:'男'},{id:2,name:'女'}],
				bankNumLabelName:'银行卡号',
				bankDepartLabelName:'开户行',
				phoneLabelName:'电话',
				emailLabelName:'EMAIL',
                rules: {
					address:[{validator:validateAddress,trigger:['blur','change']}],	
					actorName: [{required: true,message: '请输入姓名',trigger: 'blur'}],
					actorSex: [{required: true,message: '请选择性别',trigger:'blur'}],
					actorType:[{required:true,message:'请选择类别',trigger:['blur','change']}],
					email:[{ type: 'email', message: '请输入正确的邮箱地址', trigger: ['blur', 'change'] }],
					ageLevel:[{required: true,message: '请选择年龄段',trigger:'blur'}],
					price:[{required:true,message:'请填写价位',trigger:'blur'},{pattern:/(^[1-9]\d*$)/,message:'请输入正整数',trigger:'blur'}],
					createTime:[{required:true,message:'请填写录入时间',trigger:'blur'}],
				//	bankNum:[{pattern:/^([1-9]{1})(\d{15}|\d{18})$/,message:'银行卡号格式不正确',trigger:['blur','change']}],

				},
            	showCompany:false,
				provinceListAll:[], 
				cityListAll:[],       
				citySelectAble: false, 
				buttonDisabled:false,
				cardLimit: 2,
				dialogVisible: false,
				dialogImageUrl: '',
				photoLimit:3,
				dialogPhotoVisible:false,
				dialogPhotoUrl:'',
				videoLimit:2,
				dialogVideoVisible:false,
				dialogVideoUrl:'',
				uploadCardAction:baseUrl+'/file/upload?module=actor_card'	,	
				uploadPicAction:baseUrl+'/file/upload?module=actor_photo'	,	
				uploadVideoAction:baseUrl+'/file/upload?module=actor_video'	,	
				ageLevelOption:[],
            }
		},
		watch:{
			dialogEditActor:function(newVal,oldVal){
				if(newVal){
					this.buttonDisabled=false;
					this.resetForm();
					this.loadSelectItem();
					this.loadCity();
					this.groupforSet.id=this.editData.id;
					this.groupforSet.actorName=this.editData.actorName;
					this.groupforSet.ageLevel=this.editData.ageLevel;
					this.groupforSet.displayName=this.editData.displayName;
					this.groupforSet.hangye=this.editData.hangye;
					this.groupforSet.juese=this.editData.juese;
					this.groupforSet.leixing=this.editData.leixing;
					this.groupforSet.actorType=this.editData.actorType;
					this.groupforSet.price=this.editData.price;
					this.groupforSet.comment=this.editData.comment;
					this.groupforSet.phone=this.editData.phone;
					this.groupforSet.email=this.editData.email;
					this.groupforSet.bankNum=this.editData.bankNum;
					this.groupforSet.bankDepart=this.editData.bankDepart;
					this.groupforSet.cardNum=this.editData.cardNum;
					this.groupforSet.actorSex=this.editData.actorSex;
					this.groupforSet.companyName=this.editData.companyName;
					this.groupforSet.address=this.editData.address;
					this.groupforSet.createTime=this.editData.createTime;
					this.groupforSet.cardType=this.editData.cardType;
					this.handleActorTypeChange(this.editData.actorType);
					if(this.groupforSet.address!=''){
						let arr=this.groupforSet.address.split(";");
						this.groupforSet.province=arr[0];
						if(arr.length==2){
							this.groupforSet.city=arr[1];
						}
					}

					this.groupforSet.cardFiles=this.editData.cardFiles;
					this.groupforSet.photoFiles=this.editData.photoFiles;
					this.groupforSet.videoFiles=this.editData.videoFiles;
					this.photoFileList=[];
					this.cardFileList=[];
					this.videoFileList=[];
					if(this.groupforSet.cardFiles&&this.groupforSet.cardFiles.length>0){
						for(var i=0;i<this.groupforSet.cardFiles.length;i++){
							var data=this.groupforSet.cardFiles[i];
							var obj={};
							obj.url=data.path;
							obj.id=data.id;
							obj.name=data.name;
							this.cardFileList.push(obj);
						}
					}
					if(this.groupforSet.photoFiles&&this.groupforSet.photoFiles.length>0){
						for(var i=0;i<this.groupforSet.photoFiles.length;i++){
							var data=this.groupforSet.photoFiles[i];
							var obj={};
							obj.url=data.path;
							obj.id=data.id;
							obj.name=data.name;
							this.photoFileList.push(obj);
						}
					}
					if(this.groupforSet.videoFiles&&this.groupforSet.videoFiles.length>0){
						for(var i=0;i<this.groupforSet.videoFiles.length;i++){
							var data=this.groupforSet.videoFiles[i];
							var obj={};
							obj.url=data.path;
							obj.id=data.id;
							obj.name=data.name;
							this.videoFileList.push(obj);
						}
					}	
				}		

			}
		},
        methods: {
			loadCity(){
				getJsonData("json/city.json").then(response=>{
					this.provinceListAll=response.data;
				})
			},
			loadSelectItem(){
				let opt={
					method:'get',
				};
				apiRequest("/actor/selectItems",opt).then(response=>{
					if(response.status=='200'){
						this.actorTypeOption=response.data.data.actorTypeOption;
						this.hangyeOption=response.data.data.hangyeOption;
						this.leixingOption=response.data.data.leixingOption;
						this.jueseOption=response.data.data.jueseOption;
						this.ageLevelOption=response.data.data.ageLevelOption;
						this.cardTypeOption=response.data.data.cardTypeOption;
					}
				}).catch(error=>{
					console.log(error);
				})
			},
            cancel() {
				this.resetForm();
				this.$emit('dialogEditActorFun');
			},
			resetForm(){
				if(this.$refs['groupforSet']!==undefined){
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
						if(this.groupforSet.province!=''){
							this.groupforSet.address=this.groupforSet.province;
							if(this.groupforSet.city!=''){
								this.groupforSet.address=this.groupforSet.address+";"+this.groupforSet.city;
							}
						}
						let opt={
							method:'post',
							data: JSON.stringify(this.groupforSet)
						};
						apiRequest("/actor/update",opt).then(response=>{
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
			}	,					
            handleActorTypeChange(val){
				var bankDepartLables=['收款银行','经纪公司收款银行','合同指定收款银行','合同指定收款银行'];
				var bankNumLabels=['收款卡号','经纪公司收款卡号','合同指定收款卡号','合同指定收款卡号'];
				var phoneLables=['电话','经纪人电话','合同指定联系人电话','合同指定联系人电话'];
				var emailLables=['Email','经纪公司联络人邮箱','合同指定联络人邮箱','合同指定联络人邮箱'];
				var index=3;
				if(val.indexOf("_")!=-1){
					index=val.split("_")[2];
				}
				this.bankNumLabelName=bankNumLabels[index-1];
				this.bankDepartLabelName=bankDepartLables[index-1];
				this.phoneLabelName=phoneLables[index-1];
				this.emailLabelName=emailLables[index-1];
				if(index==2){
					this.showCompany=true;
				}else{
					this.showCompany=false;
				}
			},
			handleCardTypeChange(val){
				this.groupforSet.cardNum='';
			}	,		
			renderCity() {    
				if(this.groupforSet.province.length > 0) {
					this.cityListAll = this.provinceListAll.filter(item => item.name == this.groupforSet.province)[0].city;
					this.citySelectAble = true;
				} else if(!this.groupforSet.province) {
					this.citySelectAble = false;
					this.groupforSet.city = '';    
				}
			},
			//预览图片时
			handleCardPreview(file) {
				this.dialogImageUrl = file.url;
				this.dialogVisible = true;
			},
			handleCardChange(file, fileList) {
				let isType = file.type === 'image/jpeg' || 'image/png'||'image/jpg'
				let isLt5M = file.size / 1024 / 1024 < 10
				if (!isType) {
					this.$message.error('上传图片只能是 JPG 格式!');
					fileList.pop()
				}
				if (!isLt5M) {
					this.$message.error('上传图片大小不能超过 10MB!');
					fileList.pop()
				}
				this.cardFileList=fileList;
			},
			//删除图片时
			handleCardRemove(file, fileList) {
				var id=file.id;
				if(file.response&&file.response.data){
					id=file.response.data.id;
				}
				if(id){
					apiRequest("/file/delete?module=actor_card&id="+id,{method:'delete'}).then(response=>{
						this.groupforSet.cardFiles.remove(response.data);
					}).catch(error=>{
						console.log(error);
					})				
				}
				this.cardFileList = fileList;
			},
			handleCardSuccess(res,file){
				this.groupforSet.cardFiles.push(res.data);
			},
			handleCardExceed(files, fileList) {
				this.$message.warning(`当前限制选择 2 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
			},			
			//预览图片时
			handlePhotoPreview(file) {
				this.dialogPhotoUrl = file.url;
				this.dialogPhotoVisible = true;
			},
			handlePhotoChange(file, fileList) {
				let isType = file.type === 'image/jpeg' || 'image/png'||'image/jpg'
				let isLt5M = file.size / 1024 / 1024 < 10
				if (!isType) {
					this.$message.error('上传图片只能是 JPG 格式!');
					fileList.pop()
				}
				if (!isLt5M) {
					this.$message.error('上传图片大小不能超过 10MB!');
					fileList.pop()
				}
				this.photoFileList=fileList;
			},
			//删除图片时
			handlePhotoRemove(file, fileList) {
				var id=file.id;
				if(file.response&&file.response.data){
					id=file.response.data.id;
				}
				if(id){
					apiRequest("/file/delete?module=actor_photo&id="+id,{method:'delete'}).then(response=>{
						this.groupforSet.photoFiles.remove(response.data);
					}).catch(error=>{
						console.log(error);
					})				
				}
				this.photoFileList = fileList;
			},
			handlePhotoSuccess(res,file){
				this.groupforSet.photoFiles.push(res.data);
			},
			handlePhotoExceed(files, fileList) {
				this.$message.warning(`当前限制选择 3 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
			},		
			handleVideoChange(file,fileList){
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
			handleVideoRemove(file,fileList){
				var id=file.id;
				if(file.response&&file.response.data){
					id=file.response.data.id;
				}
				if(id){
					apiRequest("/file/delete?module=actor_video&id="+id,{method:'delete'}).then(response=>{
						this.groupforSet.videoFiles.remove(response.data);
					}).catch(error=>{
						console.log(error);
					})				
				}
				this.videoFileList=fileList;
			},
			handleVideoSuccess(res,file){
				this.groupforSet.videoFiles.push(res.data);
			},
			handleVideoExceed(files, fileList) {
				this.$message.warning(`当前限制选择 2 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
			},
		}

	}
    return editActor
})
