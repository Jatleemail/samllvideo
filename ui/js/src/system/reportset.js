define([], function() {
	const reportset = {
		props: ["dialogReportset"],
		template: `<el-dialog :visible.sync="dialogReportset" :close-on-click-modal="false" :show-close="false" top="6vh" width="850px" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">系数设置</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form  ref="groupforSet" :inline="true" :rules="rules" :model="groupforSet" style="margin-left:50px" size="mini">
							<h3>纯剪辑</h3>
							<el-form-item label="系数" prop="editTotalRate">
								<el-input v-model.trim="groupforSet.editTotalRate" placeholder="请输入" maxlength="4" show-word-limit clearable class="w100" ></el-input>
							</el-form-item>
							<el-form-item label="剪辑" prop="editTotalRate">
								<el-input v-model.trim="groupforSet.editTotalRate" placeholder="请输入" maxlength="4" show-word-limit clearable class="w100" disabled ></el-input>
							</el-form-item>
							<h3>创意制作</h3>
							<el-form-item label="系数" prop="articTotalRate">
								<el-input v-model.trim="groupforSet.articTotalRate" placeholder="请输入" maxlength="5" show-word-limit clearable class="w100 " ></el-input>
							</el-form-item>
							<el-form-item label="剪辑" prop="articEdit">
								<el-input v-model.trim="groupforSet.articEdit" placeholder="请输入" maxlength="5" show-word-limit clearable class="w100 " ></el-input>
							</el-form-item>
							<el-form-item label="编导" prop="articDirector">
								<el-input v-model.trim="groupforSet.articDirector" placeholder="请输入" maxlength="5" show-word-limit clearable class="w100 " disabled></el-input>
							</el-form-item>							
							<h3>实拍</h3>
							<el-form-item label="系数" prop="realTotalRate">
								<el-input v-model.trim="groupforSet.realTotalRate" placeholder="请输入" maxlength="5" show-word-limit clearable class="w100 " ></el-input>
							</el-form-item>
							<el-form-item label="剪辑" prop="realEdit">
								<el-input v-model.trim="groupforSet.realEdit" placeholder="请输入" maxlength="5" show-word-limit clearable class="w100 " ></el-input>
							</el-form-item>
							<el-form-item label="编导" prop="realDirector">
								<el-input v-model.trim="groupforSet.realDirector" placeholder="请输入" maxlength="5" show-word-limit clearable class="w100 " ></el-input>
							</el-form-item>
							<el-form-item label="摄像" prop="realCamera">
								<el-input v-model.trim="groupforSet.realCamera" placeholder="请输入" maxlength="5" show-word-limit clearable class="w100 " disabled></el-input>
							</el-form-item>

						</el-form> 		
						<span slot="footer" class="dialog-footer">
							<el-button @click="cancel">取 消</el-button>
							<el-button type="primary" @click="submit" :disabled="buttonDisabled">提交</el-button>
						</span>
					</el-dialog>`,
		data() {
			var validateNum1=(rule,value,callback)=>{
				var total=this.groupforSet.articTotalRate!=''&&this.groupforSet.articTotalRate!=0?parseFloat(this.groupforSet.articTotalRate):0;
				var edit=this.groupforSet.articEdit!=''&&this.groupforSet.articEdit!=0?parseFloat(this.groupforSet.articEdit):0;
				if(total<=edit){
					callback("必须小于总数");
				}else{
					this.groupforSet.articDirector=total-edit;
					callback();
				}
			};
			var validateNum2=(rule,value,callback)=>{
				var total=this.groupforSet.realTotalRate!=''&&this.groupforSet.realTotalRate!=0?parseFloat(this.groupforSet.realTotalRate):0;
				var edit=this.groupforSet.realEdit!=''&&this.groupforSet.realEdit!=0?parseFloat(this.groupforSet.realEdit):0;
				var director=this.groupforSet.realDirector!=''&&this.groupforSet.realDirector!=0?parseFloat(this.groupforSet.realDirector):0;
				if(total<=edit+director){
					callback("分配比例不正确");
				}else{
					this.groupforSet.realCamera=total-edit-director;
					callback();
				}			
				
			};
			return {
				groupforSet: {
					id:'',
					editTotalRate:5,
					articTotalRate:'',
					articEdit:'',
					articDirector:'',
					realTotalRate:'',
					realEdit:'',
					realDirector:'',
					realCamera:''	
				},
				buttonDisabled:false,
				rules: {
					editTotalRate: [{required: true,message: '请输入总系数',trigger: 'blur'},{pattern: /^([0-9]{1,}[.]{0,1}[0-9]*)$/,message:'请输入整数或1位小数',trigger:'blur'}],
					articTotalRate: [{required: true,message: '请输入系数',trigger: 'blur'},{pattern: /^([0-9]{1,}[.]{0,1}[0-9]*)$/,message:'请输入整数或1位小数',trigger:'blur'},{validator:validateNum1,trigger:'blur'}],
					articEdit: [{required: true,message: '请输入系数',trigger: 'blur'},{pattern: /^([0-9]{1,}[.]{0,1}[0-9]*)$/,message:'请输入整数或1位小数',trigger:'blur'},{validator:validateNum1,trigger:'blur'}],
					realTotalRate: [{required: true,message: '请输入系数',trigger: 'blur'},{pattern: /^([0-9]{1,}[.]{0,1}[0-9]*)$/,message:'请输入整数或1位小数',trigger:'blur'}],
					realEdit: [{required: true,message: '请输入系数',trigger: 'blur'},{pattern: /^([0-9]{1,}[.]{0,1}[0-9]*)$/,message:'请输入整数或1位小数',trigger:'blur'},{validator:validateNum2,trigger:'blur'}],
					realDirector: [{required: true,message: '请输入系数',trigger: 'blur'},{pattern: /^([0-9]{1,}[.]{0,1}[0-9]*)$/,message:'请输入整数或1位小数',trigger:'blur'},{validator:validateNum2,trigger:'blur'}]
				},

			}
		},
		watch:{
			dialogReportset:function(newVal,oldVal){
				if(newVal){		
					this.loadSetting();
				}
			}
		},
		methods: {
			cancel(){
				this.resetForm();
				this.$emit('dialogReportsetFun');
			},
			submit(){
				this.buttonDisabled=true;
				let opt={
					method:'post',
					data: JSON.stringify(this.groupforSet)
				};
				apiRequest("/report/setting",opt).then(response=>{
					if(response.status=='200'){
						this.buttonDisabled=false;
						this.$emit("dialogReportsetFun");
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
			},
			loadSetting(){
				let opt={
					method:'get',
				};
				apiRequest("/report/info",opt).then(response=>{
					if(response.status=='200'){
						this.groupforSet=response.data.data;
					}
				}).catch(error=>{
					console.log(error);
				})	
			},
			resetForm(){
				if(this.$refs['groupforSet']!==undefined){
					this.groupforSet.type='';
					this.$refs['groupforSet'].resetFields();
					this.$nextTick(function(){
						this.$refs['groupforSet'].clearValidate();
					})
				}
			},
	
	
		},
	}
	return reportset
})
