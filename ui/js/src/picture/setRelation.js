define([], function() {
	const setRelation = {
		name: "关联投放",
		props: ["dialogSetRelation"],
		template: `<el-dialog :visible.sync="dialogSetRelation" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span v-show="name" class="qx_title_name">关联投放</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogSetRelationFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<el-form class="qx_preview clearfix" ref="groupforSet" :model="groupforSet" size="mini">

								<div class="qx_form_section qx_inline">
									<div class="qx_cursor_move clearfix">
										<el-form-item label="组 别" prop="groupId">
											<el-select v-model="groupforSet.groupId" placeholder="请选择" value-key="groupId" class="w100p"  filterable @change="handleGroupChange">
												<el-option v-for="item in groupOption" :key="item.id"  :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
											<el-form-item label="姓 名" prop="personId">
												<el-select v-model="groupforSet.personId" placeholder="请选择"  value-key="nameId" class="w100p">
													<el-option v-for="item in nameOption" :key="item.id"  :label="item.name" :value="item.id"></el-option>
												</el-select>										
											</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
											<el-form-item label="签约主体" prop="companyName">
												<el-input v-model="groupforSet.companyName" placeholder="请输入" class="w100p" clearable ></el-input>
											</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
											<el-form-item label="联系方式" prop="phone">
												<el-input v-model="groupforSet.phone" placeholder="请输入" class="w100p" clearable ></el-input>
											</el-form-item>
									</div>									
									<div class="qx_cursor_move clearfix">
										<el-form-item label="客户简称" prop="customerId">
											<el-select v-model="groupforSet.customerId" placeholder="请选择"  class="w100p" @change="handleCustomerChange">
												<el-option v-for="item in customerOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>								
									</div>	
									<div class="qx_cursor_move clearfix">
										<el-form-item label="客户全称" prop="wholeName">
											<el-input v-model="groupforSet.wholeName" placeholder="请输入" class="w100p" clearable disabled="true"></el-input>
										</el-form-item>								
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="投放渠道" prop="channelId">
											<el-select v-model="groupforSet.channelId" placeholder="请选择"  class="w100p">
												<el-option v-for="item in channelOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="投放周期" prop="cycle">
											<el-input v-model="groupforSet.cycle" placeholder="请输入" class="w50p" clearable ></el-input>　月
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">
										<el-form-item label="合同编码" prop="broadNum">
											<el-input v-model="groupforSet.broadNum" placeholder="请输入" class="w100p" clearable ></el-input>
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">
										<el-form-item label="月消费量" prop="monthPay">
											<el-input v-model="groupforSet.monthPay" placeholder="请输入" class="w50p" clearable ></el-input>　元
										</el-form-item>
									</div>																																														
								</div>
								<div class="qx_form_section">
									<div class="qx_cursor_move clearfix">
										<el-form-item label="备 注" prop="desc">
											<el-input type="textarea" v-model="groupforSet.desc" placeholder="请输入"  clearable ></el-input>
										</el-form-item>
									</div>
								</div>
							</el-form>
						
						</div>
						<span slot="footer" class="dialog-footer" >
						<el-button @click="$emit('dialogSetRelationFun')">取 消</el-button>
							<el-button type="primary" @click="$emit('dialogSetRelationFun')">提交</el-button>
						</span>
						
					</el-dialog>`,
		data() {
			return {
				name: '关联投放',
				age: '',
				groupforSet: {
					groupId:"1",
					personId:"",
					companyName:"公司001",
					customerId:"001",
					wholeName:"全称0001",
					channelId:"001",
					cycle:"2",
					broadNum:"HT00001",
					monthPay:20000,
					desc:"重点关注"
				},
				groupId:"",
				groupOption:[
					{id:'1',name:'优化师'},
					{id:'2',name:'拍摄人'},
					{id:'3',name:'产出组'},
					{id:'4',name:'制作人'},
					{id:'5',name:'脚本撰写人'},
					{id:'6',name:'剪辑人'},
					{id:'7',name:'需求提出人'},
					{id:'8',name:'运营'}
				],
				customerOption:[
					{id:"001",name:"客户001"},
					{id:"002",name:"客户002"},
					{id:"003",name:"客户003"},
					{id:"004",name:"客户004"}
				],
				channelOption:[{id:"001",name:"渠道001"},{id:"002",name:"渠道002"}],
				nameId:"",
				nameOption:[{id:'1001',name:'优化师001'},{id:"1002",name:"优化师002"}],
				fileList: [],
				imageFile:{}
	
			}
		},
		methods: {
			dialogSetRelationFun() {
				this.$emit
			},
			handleGroupChange(val){
				if(val=="1"){
					this.nameOption=[{id:'1001',name:'优化师001'},{id:"1002",name:"优化师002"}]
				}else{
					this.nameOption=[{id:'2001',name:'姓名001'},{id:"2002",name:"姓名002"}]
				}
			},
			handleCustomerChange(val){
				this.groupforSet.wholeName="全称"+val;
			}
	
		},
	}
	return setRelation
})
