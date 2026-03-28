define([], function() {
	const viewActor = {
		props: ["dialogViewActor","editData","importantFlag"],
		template: `<el-dialog :visible.sync="dialogViewActor" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span class="qx_title_name">演员详情</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogViewActorFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
						<el-form class="qx_preview clearfix" ref="groupforSet" :model="groupforSet" size="mini">
							<div class="qx_form_section qx_inline">						
								<div class="qx_cursor_move clearfix">
									<el-form-item label="姓名" prop="actorName">
										<el-input v-model="groupforSet.actorName" class="w220" clearable  disabled="true"></el-input>
									</el-form-item>
								</div>
								<div class="qx_cursor_move clearfix">
									<el-form-item label="艺名" prop="displayName">
										<el-input v-model="groupforSet.displayName" placeholder="请输入演员艺名" class="w220" clearable disabled="true"></el-input>
									</el-form-item>
								</div>									
								<div class="qx_cursor_move clearfix">
									<el-form-item label="性别" prop="actorSexName">
										<el-input v-model="groupforSet.actorSexName" class="w220" clearable  disabled="true"></el-input>
									</el-form-item>
								</div>
								<div class="qx_cursor_move clearfix">
									<el-form-item label="证件类型" prop="cardTypeName">
										<el-input v-model="groupforSet.cardTypeName" class="w220" clearable  disabled="true"></el-input>
									</el-form-item>										
								</div>
								<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
									<el-form-item label="证件号码" prop="cardNum">
										<el-input v-model="groupforSet.cardNum" class="w220" clearable disabled="true"></el-input>
									</el-form-item>
								</div>									
						   		<div class="qx_cursor_move clearfix">
									<el-form-item label="年龄段" prop="ageLevel">
										<el-input v-model="groupforSet.ageLevel" class="w220" clearable  disabled="true"></el-input>
									</el-form-item>
								</div>
								<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
									<el-form-item label="当前价位" prop="price">
										<el-input v-model="groupforSet.price" placeholder="请输入" class="w180" clearable disabled="true"></el-input>　元
									</el-form-item>
								</div>	
								<div class="qx_cursor_move clearfix">											
								<el-form-item label="录入时间" prop="createTime">
									<el-date-picker type="date" v-model="groupforSet.createTime" placeholder="请选择"  value-format="yyyy-MM-dd" clearable disabled="true"></el-date-picker>
								</el-form-item>
								</div>								
								<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
									<el-form-item label="类别" prop="actorTypeName">
										<el-input v-model="groupforSet.actorTypeName" class="w220" clearable  disabled="true"></el-input>
									</el-form-item>
								</div>															   
								<div class="qx_cursor_move clearfix" v-if="showCompany&&importantFlag=='yes'">
								<el-form-item label="经纪公司名称" prop="companyName">
									<el-input v-model="groupforSet.companyName" placeholder="请输入经纪公司名称" class="w200" clearable ></el-input>
								</el-form-item>
							</div>																					
							<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
								<el-form-item :label="bankNumLabelName" prop="bankNum">
									<el-input v-model="groupforSet.bankNum" disabled="true" class="w200" clearable ></el-input>
								</el-form-item>
							</div>
							<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
								<el-form-item :label="bankDepartLabelName" prop="bankDepart">
									<el-input v-model="groupforSet.bankDepart"  class="w200" disabled="true"></el-input>
								</el-form-item>
							</div>
							<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
							<el-form-item :label="phoneLabelName" prop="phone">
							<el-input v-model="groupforSet.phone"  class="w200" disabled="true"></el-input>
								</el-form-item>
							</div>
							<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
								<el-form-item :label="emailLabelName" prop="email">
									<el-input v-model="groupforSet.email"  class="w200" disabled="true" ></el-input>
								</el-form-item>
							</div>							
								<div class="qx_cursor_move clearfix">
									<el-form-item label="常住地址" prop="address">
										<el-input v-model="groupforSet.address"  class="w220" clearable  disabled="true"></el-input>
									</el-form-item>
								</div>
							
						</div>
						<div class="qx_form_section">
							<div class="qx_cursor_move clearfix">
								<el-form-item label="擅长行业" prop="hangyeName">
									<!--<el-input type="textarea" v-model="groupforSet.hangyeName"  class="w500" disabled="true" ></el-input>-->
									<div style="margin-left:20px;" >
										<span v-if="groupforSet.hangyeName!=''">{{groupforSet.hangyeName}}</span>
										<span v-if="groupforSet.hangyeName==''">无</span>
									</div>
								</el-form-item>	
							</div>	
							<div class="qx_cursor_move clearfix">
								<el-form-item label="擅长类型" prop="leixingName">
									<!--<el-input type="textarea" class="textareaDisabled" v-model="groupforSet.leixingName"  class="w500" disabled="true" ></el-input>-->
									<div style="margin-left:20px;" >
									<span v-if="groupforSet.leixingName!=''">{{groupforSet.leixingName}}</span>
									<span v-if="groupforSet.leixingName==''">无</span>
								</div>
								</el-form-item>	
							</div>
							<div class="qx_cursor_move clearfix">
								<el-form-item label="擅长角色" prop="jueseName">
									<!--<el-input type="textarea" v-model="groupforSet.jueseName"   class="w500" disabled="true" ></el-input>-->
									<div style="margin-left:20px;" >
									<span v-if="groupforSet.jueseName!=''">{{groupforSet.jueseName}}</span>
									<span v-if="groupforSet.jueseName==''">无</span>
								</div>
								</el-form-item>	
							</div>								
							<div class="qx_cursor_move clearfix">
								<el-form-item label="使用评价" prop="comment">
									<!--<el-input type="textarea" v-model="groupforSet.comment"  class="w500" disabled="true"></el-input>-->
									<div style="margin-left:20px;" >
									<span v-if="groupforSet.comment!=''">{{groupforSet.comment}}</span>
									<span v-if="groupforSet.comment==''">无</span>
								</div>
								</el-form-item>
							</div>							
							<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
								<el-form-item label="身份证扫描件" prop="cardList">
									<div v-for="item_img in groupforSet.cardList" :key="item_img.id" style="float: left;margin-right:15px" v-if="groupforSet.cardList.length>0">
										<el-popover placement="right" trigger="click">
											<img :src="item_img.path" class="demo-image-view" >
											<img slot="reference" :src="item_img.path" class="demo-image">
										</el-popover>
									</div>
									<div style="margin-left:20px" v-if="groupforSet.cardList.length==0">
										<span>无</span>
									</div>
								</el-form-item>
							</div>
							<div class="qx_cursor_move clearfix">
							  <el-form-item label="演员照片" prop="photoList">
									<div v-for="item_img in groupforSet.photoList" :key="item_img.id" style="float: left;margin-right:15px" v-if="groupforSet.photoList.length>0">
										<el-popover placement="right" trigger="click">
											<img :src="item_img.path" class="demo-image-view">
											<img slot="reference" :src="item_img.path" class="demo-image">
										</el-popover>
									</div>	
									<div style="margin-left:20px" v-if="groupforSet.photoList.length==0">
										<span>无</span>
									</div>
							  </el-form-item>
							  </div>
							  <div class="qx_cursor_move clearfix">
							  <el-form-item label="演员视频" prop="videoList">
									<div v-for="item in groupforSet.videoList" :key="item.id" style="float: left;margin-right:15px" v-if="groupforSet.videoList.length>0">
										<video
											:autoplay="false"
											:src="item.path"
											controls="controls"
											class="demo-video"
											id="video"
										>
									</div>
									<div style="margin-left:20px" v-if="groupforSet.videoList.length==0">
										<span>无</span>
									</div>
							  </el-form-item>
						  	</div>							  
						</div>

						</el-form>
						</div> 		
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogViewActorFun')">关闭</el-button>							
						</span>
					</el-dialog>`,
		data() {
			return {
				groupforSet: {
					actorName: '',
					displayName:'',
					phone:'',
					cardNum:'',
					bankNum:'',
					bankDepart: '',
					email:"",
					actorType:'',
					actorTypeName:'',
					actorSexName:"",
					ageLevel:"",
					price:0,
					comment:'',
					hangyeName:'',
					leixingName:'',
					jueseName:'',
					address:'',	
					companyName:'',
					cardList:[],
					photoList:[],
					videoList:[],
					cardTypeName:''
				},
				bankNumLabelName:'银行卡号',
				bankDepartLabelName:'开户行',
				phoneLabelName:'电话',
				emailLabelName:'EMAIL',
				showCompany:false,
			}
		},
		mounted(){
			$(".el-textarea__inner").css("color","black");
		},
		watch:{
			dialogViewActor:function(newVal,oldVal){
				if(newVal){
					this.groupforSet.id=this.editData.id;
					this.groupforSet.actorName=this.editData.actorName;
					this.groupforSet.ageLevel=this.editData.ageLevelName;
					this.groupforSet.displayName=this.editData.displayName;
					this.groupforSet.hangyeName=this.editData.hangyeName;
					this.groupforSet.jueseName=this.editData.jueseName;
					this.groupforSet.leixingName=this.editData.leixingName;
					this.groupforSet.actorType=this.editData.actorType;
					this.groupforSet.actorTypeName=this.editData.actorTypeName;
					this.groupforSet.price=this.editData.price;
					this.groupforSet.comment=this.editData.comment;
					this.groupforSet.address=this.editData.address.replace(";"," ");
					this.groupforSet.phone=this.editData.phone;
					this.groupforSet.email=this.editData.email;
					this.groupforSet.bankNum=this.editData.bankNum;
					this.groupforSet.bankDepart=this.editData.bankDepart;
					this.groupforSet.cardNum=this.editData.cardNum;
					this.groupforSet.actorSexName=this.editData.actorSexName;
					this.groupforSet.companyName=this.editData.companyName;
					this.groupforSet.createTime=this.editData.createTime;
					this.groupforSet.cardTypeName=this.editData.cardTypeName;
					this.handleActorTypeChange(this.editData.actorType);
					this.groupforSet.cardList=this.editData.cardFiles;
					this.groupforSet.photoList=this.editData.photoFiles;
					this.groupforSet.videoList=this.editData.videoFiles;
					$(".el-textarea__inner").css("color","black");
				}else{
					let myVideo = document.getElementById('video')    //对应video标签的ID
					myVideo.pause()
				}
			}
		},
		methods: {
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
	
		},
	}
	return viewActor
})
