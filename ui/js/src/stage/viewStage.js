define([], function() {
	const viewStage = {
		props: ["dialogViewStage","editData","importantFlag"],
		template: `<el-dialog :visible.sync="dialogViewStage" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span class="qx_title_name">道具详情</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogViewStageFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<el-form class="qx_preview clearfix" ref="groupforSet" :model="groupforSet" size="mini">
								<div class="qx_form_section qx_inline">
									<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
										<el-form-item label="采购渠道" prop="sourceName" >
											<el-input v-model="groupforSet.sourceName"  disabled="true" class="w220" clearable ></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="道具类型" prop="classifyName">
											<el-input v-model="groupforSet.classifyName"  disabled="true" class="w220" clearable ></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="名称" prop="name">
											<el-input v-model="groupforSet.name"  disabled="true" class="w220" clearable ></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
										<el-form-item label="采购价格" prop="price" >
											<el-input v-model="groupforSet.price"  disabled="true" class="w220" clearable ></el-input>
										</el-form-item>
									</div>																	
									<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
										<el-form-item label="需求发起人" prop="applyPersonName" >
											<el-input v-model="groupforSet.applyPersonName"  disabled="true" class="w220" clearable ></el-input>
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
										<el-form-item label="入库时间" prop="inTime">
											<el-date-picker type="date" v-model="groupforSet.inTime" placeholder="请选择"  disabled="true"  value-format="yyyy-MM-dd"></el-date-picker>
										</el-form-item>
									</div>														   
									<div class="qx_cursor_move clearfix" v-if="importantFlag=='yes'">
										<el-form-item label="责任人" prop="confirmPersonName">
											<el-input v-model="groupforSet.confirmPersonName"  disabled="true" class="w220" clearable ></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
									<el-form-item label="所在地" prop="address">
										<el-input v-model="groupforSet.address"  class="w220" clearable  disabled="true"></el-input>
									</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="状态" prop="statusName">
											<el-input v-model="groupforSet.statusName"  disabled="true" class="w220" clearable ></el-input>
										</el-form-item>
									</div>																	
								</div>
								<div class="qx_cursor_move clearfix">
									<el-form-item label="备注" prop="demo">
										<span style="margin-left:15px">{{groupforSet.demo}}</span>
									</el-form-item>
								</div>
								<div class="qx_cursor_move clearfix">
									<el-form-item label="图片" prop="imageList">
										<div v-for="item_img in groupforSet.imageList" :key="item_img.id" style="float: left;margin-right:15px" v-if="groupforSet.imageList&&groupforSet.imageList.length>0">
											<el-popover placement="right" trigger="click">
												<img :src="item_img.path" class="demo-image-view">
												<img slot="reference" :src="item_img.path" class="demo-image">
											</el-popover>
										</div>
										<div style="margin-left:20px" v-if="groupforSet.imageList.length==0">
											<span>无</span>
										</div>
									</el-form-item>
								</div>	
							</el-form> 	
						</div>		
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogViewStageFun')">关闭</el-button>							
						</span>
					</el-dialog>`,
		data() {
			return {
				groupforSet: {
					sourceName:'',
					classifyName:'',
					name:'',
					applyPersonName:'',
					inTime:'',
					confirmPersonName:'',
					price:'',
					statusName:'',
					demo:'',
					imageList:[],
					address:''
				},
			
			}
		},
		watch:{
			dialogViewStage:function(newVal,oldVal){
				if(newVal){
					this.groupforSet.id=this.editData.id;
					this.groupforSet.sourceName=this.editData.sourceName;
					this.groupforSet.classifyName=this.editData.classifyName;
					this.groupforSet.name=this.editData.name;
					this.groupforSet.price=this.editData.price;
					this.groupforSet.applyPersonName=this.editData.applyPersonName;
					this.groupforSet.inTime=this.editData.inTime;
					this.groupforSet.imageList=this.editData.fileIds;
					this.groupforSet.confirmPersonName=this.editData.confirmPersonName;
					this.groupforSet.statusName=this.editData.statusName;
					this.groupforSet.demo=this.editData.demo;
					this.groupforSet.address=this.editData.address.replace(";"," ");
				}
			}
		},
		methods: {

		},
	}
	return viewStage
})
