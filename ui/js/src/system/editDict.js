define([], function() {
	const editDict = {
		props: ["dialogEditDict","editData"],
		template: `<el-dialog :visible.sync="dialogEditDict" :close-on-click-modal="false" :show-close="false" top="6vh" width="650px" center>
						<div slot="title" class="header-title">
						    <span  class="qx_title_name">编辑字典</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogEditDictFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form class="pr50" ref="groupforSet" :rules="rules" :model="groupforSet" label-width="20%" size="mini">
						  <el-form-item label="字典类型" prop="parentId">
							<el-select v-model="groupforSet.parentId" placeholder="请选择"  class="w400" disabled>
								<el-option v-for="item in typeOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
							</el-select>
						  </el-form-item>
						  <el-form-item label="字典值" prop="name">
						  <el-input v-model.trim="groupforSet.name" placeholder="请输入" maxlength="30" show-word-limit clearable class="w400 " ></el-input>
						</el-form-item>
						<el-form-item :label="labelName" prop="description" >
							<div v-if="showFlag">
								<el-input v-model.trim="groupforSet.description" placeholder="请输入" maxlength="100" show-word-limit clearable class="w400 " ></el-input>
							</div>
							<div v-if="!showFlag">
								<el-input v-model.number="groupforSet.desc1"  maxlength="3" class="w80" clearable ></el-input> ~	
								<el-input v-model.number="groupforSet.desc2" maxlength="3"  class="w80" clearable ></el-input>
							</div>				  
						</el-form-item>	
						</el-form> 		
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogEditDictFun')">取 消</el-button>
							<el-button type="primary" @click="submit" :disabled="buttonDisabled">提交</el-button>
						</span>
					</el-dialog>`,
		data() {
			var validateAge=(rule,value,callback)=>{
				if(this.groupforSet.parentId=='actor_agelevel'){
					if(!(/(^[1-9]\d*$)/.test(this.groupforSet.desc1))||!(/(^[1-9]\d*$)/.test(this.groupforSet.desc2))){
						callback(new Error('必须为正整数！'));
					}else{
						if(this.groupforSet.desc1>=this.groupforSet.desc2){
							callback(new Error('年龄范围错误！'));
						}else{
							this.groupforSet.description=this.groupforSet.desc1+"~"+this.groupforSet.desc2;
						}
					}
				}else{
					callback();
				}
				
			};
			var validateNameUniq=(rule,value,callback)=>{
				if(this.groupforSet.parentId!=''){
					if(this.groupforSet.parentId=='stage_classify'){
						if(!/^[\u4E00-\u9FA5A-Za-z0-9-]+$/.test(value)){
							callback(new Error('仅允许中文、英文、数字、-'));
						}
					}else{
						if(!/^[\u4E00-\u9FA5A-Za-z0-9_\[\]\(\)\（\）-]+$/.test(value)){
							callback(new Error('不允许输入特殊字符'));
						}else{
							callback();
						}
					}
				}else{
					callback();
				}
			};
			return {
				groupforSet: {
					name:"",
					parentId:"",
					desc1:'',
					desc2:'',
					description:""
				},
				showFlag:true,
				labelName:'描述',
				typeOption:[],
				buttonDisabled:false,
				rules: {
					name: [{required: true,message: '请输入字典值',trigger: 'blur'},{validator:validateNameUniq,trigger:'blur'}],
					description:[{validator:validateAge,trigger:'blur'}]
				},
			}
		},
		created(){			
			this.loadSelectItems();
		},
		watch:{
			dialogEditDict:function(newVal,oldVal){
				if(newVal){
					this.buttonDisabled=false;
					this.resetForm();
					this.groupforSet.id=this.editData.id;
					this.groupforSet.name=this.editData.name;
					this.groupforSet.parentId=this.editData.parentId;
					this.groupforSet.description=this.editData.description;
					if(this.groupforSet.parentId=='actor_agelevel'){
						this.showFlag=false;
						this.labelName='年龄段';
						let arr=this.groupforSet.description.split("~");
						this.groupforSet.desc1=arr[0];
						this.groupforSet.desc2=arr[1];
					}else{
						this.showFlag=true;
						this.labelName='描述';
					}
				}
			}
		},
		methods: {
			loadSelectItems(){
				let opt={
					method:'get',
				};
				apiRequest("/dict/customer/type",opt).then(response=>{
					if(response.status=='200'){
						this.typeOption=response.data.data;
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			resetForm(){
				if(this.$refs['groupforSet']!==undefined){
					this.$nextTick(function(){
						this.$refs['groupforSet'].clearValidate();
					})
				}
			},
			submit(){
				this.buttonDisabled=true;
				let opt={
					method:'post',
					data: JSON.stringify(this.groupforSet)
				};
				apiRequest("/dict/update",opt).then(response=>{
					if(response.status=='200'){
						this.buttonDisabled=false;
						this.$emit("dialogEditDictFun");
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
	
		},
	}
	return editDict
})
