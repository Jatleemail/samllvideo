define([], function() {
	const setDetail = {
		name: "新增演员",
		props: ["dialogSetActor","dialogName"],
		template: `<el-dialog :visible.sync="dialogSetActor" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span v-show="name" class="qx_title_name">{{ dialogName }}</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogSetActorFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<el-form class="qx_preview clearfix" ref="groupforSet" :rules="rules" :model="groupforSet"  size="mini">
								<div class="qx_form_section qx_inline">	
									<div class="qx_cursor_move clearfix">		
										<el-form-item label="演员姓名" prop="actorName">
											<el-select v-model="groupforSet.actorName" placeholder="请选择演员"  class="w220 fl" filterable
											@input.native="filterData" ref="searchSelect">
												<el-option v-for="item in actorOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">										
										<el-form-item label="费用申请人" prop="applicant">
											<el-input v-model="groupforSet.applicant" placeholder="请输入费用申请人" class="w220 fl" ></el-input>
										</el-form-item>
									</div>									
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="费用发生时间" prop="payTime">
											<el-date-picker type="datetime" v-model="groupforSet.payTime" placeholder="请输入费用发生时间" class="w220 fl" ></el-date-picker>
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="应付款时间" prop="needTime">
											<el-date-picker type="datetime" v-model="groupforSet.needTime" placeholder="请选择应付款时间" class="w220 fl"></el-date-picker>
										</el-form-item>
									</div>																	
									<div class="qx_cursor_move clearfix">										
										<el-form-item label="企业付款金额" prop="payNum">
											<el-input v-model="groupforSet.payNum" placeholder="请输入付款金额" class="w160 fl" ></el-input>　元
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="演员实收金额" prop="realNum">
											<el-input v-model="groupforSet.realNum" placeholder="请输入实收金额" class="w160 fl" ></el-input>　元
										</el-form-item>
									</div>
								</div>
								<div class="qx_form_section">	
									<div class="qx_cursor_move clearfix">										
										<el-form-item label="客户简称" prop="customers">
											<el-select v-model="groupforSet.customers" placeholder="请选择" multiple  class="w500" >
												<el-option v-for="item in customerGroup" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>	
									</div>
									<div class="qx_cursor_move clearfix">																		
										<el-form-item label="公司名称" prop="customerNames">
											<el-input v-model="groupforSet.customerNames" placeholder="" class="w500" disabled="true"></el-input>
										</el-form-item>
									</div>
								</div>											
							</el-form> 	
						</div>	
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogSetActorFun')">取 消</el-button>
							<el-button type="primary" @click="$emit('dialogSetActorFun')">提交</el-button>
						</span>
					</el-dialog>`,
		data() {
			return {
				name: '新增费用',
				groupforSet: {
					actorName: '演员0001',
					payNum:"855555",
					realNum:"555855",
					payTime:"2020-01-05 12:30:52",
					needTime:"2021-02-01 12:22:15",
					applicant:"张三",
					customers:["001","002"],
					customerNames:"公司001，公司002"
				},	
				customerGroup:[
					{id:"001",name:"客户001"},
					{id:"002",name:"客户002"},
					{id:"003",name:"客户003"},
					{id:"004",name:"客户004"}
				],
				actorOption:[{id:'1',name:'演员0001'},{id:'2',name:'演员0002'},{id:'3',name:'演员0003'}],
				rules: {
					actorName: [{
						required: true,
						message: '请输入姓名',
						trigger: 'blur'
					}],
				},
			}
		},
		methods: {
			dialogSetActorFun() {
				this.$emit
			},
			filterData(){
				var str = this.$refs.searchSelect.$data.selectedLabel;// 此属性得到输入的文字
				// 控制的js
				if(str.length>20){this.$refs.searchSelect.$data.selectedLabel = str.substr(0,21)
				} 
			}
		},
	}
	return setDetail
})
