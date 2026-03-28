define([], function() {
	const reportparam = {
		props: ["dialogReportparam"],
		template: `<el-dialog :visible.sync="dialogReportparam" :close-on-click-modal="false" :show-close="false" top="6vh" width="650px" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">系数设置</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form  class="pr50" :rules="rules" :model="groupforSet" label-width="20%" size="mini">
							<el-form-item label="报表名称" prop="name" style="margin-bottom:15px">
								<el-input v-model.trim="groupforSet.name" placeholder="请输入" maxlength="40" show-word-limit clearable class="w400 " style="height:30px"></el-input>
							</el-form-item>
							<el-form-item label="报表类型" prop="type" style="margin-bottom:15px" >
								<el-select class="w400" v-model="groupforSet.type">
									<el-option label="个人/客户工作占比统计" value="个人/客户工作占比统计"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item label="统计时间" prop="timerange" >
								<el-date-picker class="fl mr10" v-model="groupforSet.timerange" size="mini" type="datetimerange"
									range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间" format="yyyy-MM-dd HH:mm:ss"
									value-format="yyyy-MM-dd HH:mm:ss"  clearable></el-date-picker>
							</el-form-item>
						</el-form> 		
						<span slot="footer" class="dialog-footer">
							<el-button @click="cancel">关闭</el-button>
							<el-button type="primary" @click="submit" :disabled="buttonDisabled">保存</el-button>
						</span>
					</el-dialog>`,
		data() {
		
			return {
				groupforSet: {
					timerange:'',
					name:'',
					startTime:'',
					endTime:'',
					type:'个人/客户工作占比统计'
				},
				buttonDisabled:false,
				rules: {
					name:[{required:true,message:'请填写报表名称',trigger:'blur'}],
					timerange: [{required: true,message: '请选择时间',trigger: 'blur'}],
					type:[{required:true,message:'请选择报表',trigger:'blur'}]
				},

			}
		},
		watch:{
			dialogReportset:function(newVal,oldVal){
				if(newVal){		
					this.resetForm();
				}
			}
		},
		methods: {
			cancel(){
				this.resetForm();
				this.$emit('dialogReportparamFun');
			},
			submit(){
				this.buttonDisabled=true;
				this.groupforSet.startTime=this.groupforSet.timerange[0];
				this.groupforSet.endTime=this.groupforSet.timerange[1];
				this.groupforSet.timerange=this.groupforSet.startTime+"~"+this.groupforSet.endTime;
				this.groupforSet.operate='手动';
				let opt={
					method:'post',
					data: JSON.stringify(this.groupforSet)
				};
				apiRequest("/report/params",opt).then(response=>{
					if(response.status=='200'){
						this.buttonDisabled=false;
						this.$emit("dialogReportparamFun");
						this.$emit("refresh");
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
	return reportparam
})
