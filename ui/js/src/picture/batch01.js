define([], function() {
	const batch1 = {
		props: ["dialogBatchAdd","currentUser","selectDisabled"],
		template: `<el-dialog :visible.sync="dialogBatchAdd" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span class="qx_title_name">批量生成</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<el-form class="qx_preview clearfix" ref="groupforSet" :rules="rules" :model="groupforSet" size="mini" >
								<div class="qx_form_section qx_inline">	

									<div class="qx_cursor_move clearfix">											
										<el-form-item label="图片产出组" prop="productGroup">
											<el-select v-model="groupforSet.productGroup" placeholder="请选择"  class="w220" @change="handleGroupChange" clearable :disabled="selectDisabled">
												<el-option v-for="item in productGroupOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="图片制作人" prop="productPerson">
											<el-select v-model="groupforSet.productPerson" placeholder="请选择"  class="w220" clearable>
												<el-option v-for="item in productPersonOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>																		
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="生成数量" prop="count" >
											<el-input  v-model="groupforSet.count" placeholder="请输入" class="w220 " clearable ></el-input>	
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="完成状态" prop="status" >
											<el-input  value="未完成" class="w220 " clearable  disabled="true"></el-input>	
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
			var validateNum=(rule,value,callback)=>{	
				let num=parseInt(value);	
				if(num<0||num>50){
					callback(new Error("最大数量为50"))
				}else{
					callback();
				}
			};
			return {
				groupforSet: {
					picName: '',
					productGroup:'',
					productPerson:'',
					publishTime:"",
					count: "",
				},
				productPersonOption:[],
				productGroupOption:[],
				rules: {
					picName: [{required: true,message: '请输入图片名称',trigger: 'blur'}],
				//	publishTime:[{required:true,message:'请选择发布时间',trigger:'blur'}],
					productGroup:[{required:true,message:'请选择产出组',trigger:'blur'}],
					productPerson:[{required:true,message:'请选择制作人',trigger:'blur'}],
					count:[{required:true,message:'请输入数量',trigger:'blur'},
						   {pattern:/(^[1-9]\d*$)/,message:'请输入正整数',trigger:'blur'},
							{validator:validateNum,trigger:'blur'}]
				},
				buttonDisabled: false
			}
		},
		watch:{
			dialogBatchAdd:function(newVal,oldVal){
				if(newVal){
					this.buttonDisabled=false;
					if(!this.selectDisabled){
						this.groupforSet.productPerson='';
					}else{
						this.groupforSet.productPerson=this.currentUser.id;
					}
					this.loadSelectItems();
					
				}
			}
		},
		methods: {
			loadSelectItems(){
				apiRequest("/picture/selectItems/search?company="+this.currentUser.company,{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.productGroupOption=response.data.data.productGroupOption;
						for(var i=0;i<this.productGroupOption.length;i++){
							if(this.productGroupOption[i].id==this.currentUser.department){
								this.groupforSet.productGroup=this.currentUser.department;
								break;
							}
						}
						if(this.groupforSet.productGroup!=''){
							this.handleGroupChange(this.groupforSet.productGroup);
						}
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			handleGroupChange(val){
				apiRequest("/user/group?classify=userinfo_classify_12&departId="+val,{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.productPersonOption=response.data.data;
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			cancel() {
				this.resetForm();
				this.$emit('dialogBatchAddFun');
			},
			resetForm(){
				if(this.$refs['groupforSet']!==undefined){
					this.groupforSet.productPerson='';
					this.groupforSet.publishTime='';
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
						let opt={
							method:'post',
							data: JSON.stringify(this.groupforSet)
						};
						apiRequest("/picture/add",opt).then(response=>{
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
			}
		}
	}
	return batch1
})
