define([], function() {
	const viewDetail = {
		props: ["dialogViewDetail", "editData"],
		template: `<el-dialog :visible.sync="dialogViewDetail" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span class="qx_title_name">图片详情</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<el-form class="qx_preview clearfix" ref="groupforSet" :model="groupforSet" size="mini">

								<div class="qx_form_section qx_inline">
									<div class="qx_cursor_move clearfix">
										<el-form-item label="图片编号" prop="picNum">
											<el-input v-model="groupforSet.picNum" disabled="true" class="w220" clearable></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="图片类型" prop="picType">
											<el-select v-model="groupforSet.picType" placeholder="请选择" class="w220" clearable>
												<el-option v-for="item in picTypeOptions" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="需求提出人" prop="applyPersonName">
											<el-input v-model="groupforSet.applyPersonName" disabled="true" class="w220" clearable></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="需求提出组" prop="applyGroup">
											<el-input v-model="groupforSet.applyGroup" disabled="true" class="w220" clearable></el-input>
										</el-form-item>
									</div>							
									<div class="qx_cursor_move clearfix">
										<el-form-item label="需求提出时间" prop="applyTime">
											<el-date-picker type="date" v-model="groupforSet.applyTime" placeholder="请选择" disabled="true" value-format="yyyy-MM-dd"></el-date-picker>
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">
										<el-form-item label="需求完成时间" prop="publishTime">
											<el-date-picker type="date" v-model="groupforSet.publishTime" placeholder="请选择" disabled="true" value-format="yyyy-MM-dd"></el-date-picker>
										</el-form-item>
									</div>																	   
									<div class="qx_cursor_move clearfix">
										<el-form-item label="产出组" prop="productGroup">
											<el-input v-model="groupforSet.productGroup" disabled="true" class="w220" clearable></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">
										<el-form-item label="图片制作人" prop="productPersonName">
											<el-input v-model="groupforSet.productPersonName" disabled="true" class="w220" clearable></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">	
										<el-form-item label="客户唯一编码" prop="customerCode">
											<el-input v-model="groupforSet.customerCode" disabled="true" class="w220" clearable></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">	
										<el-form-item label="客户简称" prop="simpleName">
											<el-input v-model="groupforSet.simpleName" disabled="true" class="w220" clearable></el-input>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">	
										<el-form-item label="媒体简称" prop="mediaName">
											<el-input v-model="groupforSet.mediaName" disabled="true" class="w220" clearable></el-input>
										</el-form-item>		
									</div>	
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="媒体采购产品" prop="lineName">
										<el-input v-model="groupforSet.lineName" disabled="true" class="w220" clearable></el-input>
										</el-form-item>
									</div>																			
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
							<el-button @click="cancel">关闭</el-button>
							<el-button type="primary" @click="submit" :disabled="buttonDisabled">保存</el-button>
						</span>
					</el-dialog>`,
		data() {
			return {
				groupforSet: {
					id: '',
					picNum: '',
					picType: '',
					productGroup: '',
					productPersonName: '',
					applyPersonName: '',
					applyGroup: '',
					applyTime: '',
					publishTime: '',
					mediaName: '',
					lineName: '',
					simpleName: "",
					customerCode: '',
					imageList: [],
					selectData: []
				},
				picTypeOptions: [],
				buttonDisabled: false,
				tableDataA: []
			}
		},
		watch: {
			dialogViewDetail: function(newVal, oldVal) {
				if (newVal) {
					this.buttonDisabled = false;
					this.groupforSet.id = this.editData.id;
					this.groupforSet.picNum = this.editData.picNum;
					this.groupforSet.picType = this.editData.picType;
					this.groupforSet.productGroup = this.editData.productGroup;
					this.groupforSet.productPersonName = this.editData.productPersonName;
					this.groupforSet.applyGroup = this.editData.applyGroup;
					this.groupforSet.applyPersonName = this.editData.applyPersonName;
					this.groupforSet.applyTime = this.editData.applyTime;
					this.groupforSet.publishTime = this.editData.publishTime;
					this.groupforSet.customerCode = this.editData.customerCode;
					this.groupforSet.simpleName = this.editData.simpleName;
					this.groupforSet.mediaName = this.editData.mediaName;
					this.groupforSet.lineName = this.editData.lineName;
					this.groupforSet.selectData = [this.editData.id];
					this.groupforSet.imageList = [];
					this.loadPicTypes();
					apiRequest("/file/list?relateId=" + this.editData.id, { method: 'get' }).then(response => {
						if (response.status == '200') {
							this.groupforSet.imageList = response.data.data;
						}
					}).catch(error => {
						console.log(error);
					})
				}
			}
		},
		methods: {
			loadPicTypes() {
				apiRequest("/dict/find?type=pic_type", { method: 'get' }).then(response => {
					if (response.status == '200') {
						this.picTypeOptions = response.data.data || [];
					}
				}).catch(error => {
					console.log(error);
				})
			},
			cancel() {
				this.$emit('dialogViewDetailFun');
			},
			submit() {
				this.buttonDisabled = true;
				let opt = {
					method: 'post',
					data: JSON.stringify({
						id: this.groupforSet.id,
						picType: this.groupforSet.picType,
						selectData: this.groupforSet.selectData,
						status: this.editData.status,
						applyPerson: this.editData.applyPerson,
						applyTime: this.editData.applyTime,
						publishTime: this.editData.publishTime,
						customerId: this.editData.customerId,
						picUrl: this.editData.picUrl,
						channelId: this.editData.channelId,
						mediaName: this.editData.mediaName
					})
				};
				apiRequest("/picture/update", opt).then(response => {
					this.buttonDisabled = false;
					if (response.status == '200') {
						this.$emit('dialogViewDetailFun');
						this.$emit('refresh');
						this.$notify({
							title: '提示',
							dangerouslyUseHTMLString: true,
							message: '保存成功!',
							postion: 'bottom-right',
							type: 'success',
							duration: 2000
						})
					} else {
						this.$notify({
							title: '提示',
							dangerouslyUseHTMLString: true,
							message: '保存失败!',
							postion: 'bottom-right',
							type: 'warning',
							duration: 2000
						})
					}
				}).catch(error => {
					this.buttonDisabled = false;
					console.log(error);
				})
			}
		}
	}
	return viewDetail
})