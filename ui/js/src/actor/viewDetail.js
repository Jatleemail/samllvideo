define([], function() {
	const viewActor = {
		name: "演员详情",
		props: ["dialogViewActor"],
		template: `<el-dialog :visible.sync="dialogViewActor" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span v-show="name" class="qx_title_name">演员详情</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogViewActorFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
						<el-form class="qx_preview clearfix" ref="groupforSet" :model="groupforSet" size="mini">

						<div class="qx_form_section qx_inline">
							<h4 class="qx_edit_box">基本信息</h4>
							<div class="qx_cursor_move clearfix">
								<el-form-item label="姓名" prop="actorName">
									<el-input v-model="groupforSet.actorName" class="w220" clearable  disabled="true"></el-input>
								</el-form-item>
						   </div>
						   <div class="qx_cursor_move clearfix">
						   <el-form-item label="年龄" prop="actorAge">
							   <el-input v-model="groupforSet.actorAge" class="w220" clearable  disabled="true"></el-input>
						   </el-form-item>
					   </div>
					   <div class="qx_cursor_move clearfix">
						   <el-form-item label="性别" prop="actorSex">
							   <el-input v-model="groupforSet.actorSex" class="w220" clearable  disabled="true"></el-input>
						   </el-form-item>
					   </div>	
					   <div class="qx_cursor_move clearfix">
						   <el-form-item label="类别" prop="actorType">
							   <el-input v-model="groupforSet.actorType" class="w220" clearable  disabled="true"></el-input>
						   </el-form-item>
					   </div>															   
					   <div class="qx_cursor_move clearfix">
							   <el-form-item label="证件号码" prop="cardNum">
								   <el-input v-model="groupforSet.cardNum" class="w220" clearable disabled="true"></el-input>
							   </el-form-item>
					   </div>
					   <div class="qx_cursor_move clearfix">
							   <el-form-item label="银行卡号" prop="bankNum">
								   <el-input v-model="groupforSet.bankNum"  class="w220" clearable  disabled="true"></el-input>
							   </el-form-item>
					   </div>
					   <div class="qx_cursor_move clearfix">
							   <el-form-item label="开户支行" prop="bankDepart">
								   <el-input v-model="groupforSet.bankDepart"  class="w220" clearable  disabled="true"></el-input>
							   </el-form-item>
					   </div>
					   <div class="qx_cursor_move clearfix">
							   <el-form-item label="联系方式" prop="phone">
								   <el-input v-model="groupforSet.phone"  class="w220" clearable  disabled="true"></el-input>
							   </el-form-item>
					   </div>
					   <div class="qx_cursor_move clearfix">
							   <el-form-item label="Email" prop="email">
								   <el-input v-model="groupforSet.email"  class="w220" clearable  disabled="true"></el-input>
							   </el-form-item>
					   </div>
					   <div class="qx_cursor_move clearfix">
						   <el-form-item label="当前价位" prop="price">
							   <el-input v-model="groupforSet.price" placeholder="请输入" class="w180" clearable disabled="true"></el-input>　元
						   </el-form-item>
					   </div>								
			   </div>
			   <div class="qx_form_section">
				   <div class="qx_cursor_move clearfix">
					   <el-form-item label="擅长行业" prop="hangye">
						   <el-input v-model="groupforSet.hangye" placeholder="请输入" class="w180" clearable disabled="true"></el-input>
					   </el-form-item>	
				   </div>	
				   <div class="qx_cursor_move clearfix">
					   <el-form-item label="擅长类型" prop="leixing">
						   <el-input v-model="groupforSet.leixing" placeholder="请输入" class="w180" clearable disabled="true"></el-input>
					   </el-form-item>	
				   </div>							
				   <div class="qx_cursor_move clearfix">
					   <el-form-item label="使用评价" prop="comment">
						   <el-input type="textarea" v-model="groupforSet.comment" placeholder="请输入"  class="w500" clearable disabled="true"></el-input>
					   </el-form-item>
				   </div>							
				   <div class="qx_cursor_move clearfix">
					   <el-form-item label="身份证扫描件" prop="cardPic">
						   <img id="img" style="width:500px;" :src="groupforSet.cardPic" />
					   </el-form-item>
				   </div>
				   <div class="qx_cursor_move clearfix">
					 <el-form-item label="演员照片" prop="actorPic">
						 <img id="img" style="width:500px;" :src="groupforSet.actorPic" />
					 </el-form-item>
					 </div>
						</div>						  
						  <div class="qx_form_section qx_inline">
						  		<h4 class="qx_edit_box">往来信息</h4>
						  		<div class="qx_cursor_move clearfix">
									<el-form-item label="企业付款金额" prop="payNum">
										<el-input v-model="groupforSet.payNum"  class="w180"  disabled="true" ></el-input>　元
									</el-form-item>
								</div>
								<div class="qx_cursor_move clearfix">
									<el-form-item label="演员实收金额" prop="realNum">
									<el-input v-model="groupforSet.realNum"  class="w180"  disabled="true" ></el-input>　元
									</el-form-item>
								</div>
								<div class="qx_cursor_move clearfix">
									<el-form-item label="费用发生时间" prop="payTime">
										<el-input v-model="groupforSet.payTime"  class="w220"  disabled="true" ></el-input>
									</el-form-item>
								</div>
								<div class="qx_cursor_move clearfix">
									<el-form-item label="应付款时间" prop="needTime">
										<el-input v-model="groupforSet.needTime"  class="w220"  disabled="true"></el-input>
									</el-form-item>
								</div>
								<div class="qx_cursor_move clearfix">
									<el-form-item label="费用申请人" prop="applicant">
										<el-input v-model="groupforSet.applicant" class="w220"  disabled="true"></el-input>
									</el-form-item>
								</div>
								<div class="qx_cursor_move clearfix">
									<el-form-item label="客户简称" prop="simpleName">
										<el-input v-model="groupforSet.simpleName" class="w220" disabled="true"></el-input>
									</el-form-item>
									
								</div>	
								<div class="qx_cursor_move clearfix">
									<el-form-item label="公司名称" prop="companyName">
										<el-input v-model="groupforSet.companyName"  class="w220" disabled="true"></el-input>
									</el-form-item>
								</div>
						  </div>
						</div>
						</el-form> 		
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogViewActorFun')">关闭</el-button>							
						</span>
					</el-dialog>`,
		data() {
			return {
				name: '演员详情',
				age: '',
				groupforSet: {
					actorName: '演员0001',
					phone:'15845758255',
					cardNum:"422011 18520141 4152",
					cardPic:"js/src/actor/idcard.jpg",
					bankNum:'6222 2222 2222 2222',
					bankDepart: '上海市XXXXXXXXXXXXXXXXXXXX支行',
					email:"152855222@sina.com.cn",
					payNum:"855555",
					realNum:"555855",
					payTime:"2020-01-05 12:30:52",
					needTime:"2021-02-01 12:22:15",
					applicant:"张三",
					companyName:"公司001",
					customerId:"001",
					simpleName:"简称001",
					actorPic:'js/src/actor/idcard.jpg',
					actorType:'个人',
					actorSex:"男",
					actorAge:"22",
					price:500000,
					comment:'还不错',
					hangye:'金融',
					leixing:'情景剧'					
				},
				fileList: [],
				imageFile:{},
	
			}
		},
		methods: {
			dialogViewActorFun() {
				this.$emit
			},
	
		},
	}
	return viewActor
})
