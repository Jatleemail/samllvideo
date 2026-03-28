define([], function() {
	const Prodr = {
		props: ["dialogprodr","module","company"],
		template: `<el-dialog :visible.sync="dialogprodr" :close-on-click-modal="false" :show-close="false" center>
						<div slot="title" class="header-title">
						    <span v-show="name" class="qx_title_name">{{ name }}</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogprodrClose')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form ref="groupforSet" :model="groupforSet" label-width="25%" size="mini">
						 <el-form-item label="选择导入的文件" prop="vidurl">
						 	<el-upload class="upload-demo clearfix"  :action="groupforSet.action" :on-preview="handlePreview" :on-remove="handleRemove"
						 	 multiple :limit="1" :on-exceed="handleExceed" :file-list="fileList" :on-success="upFun" accept=".xlsx" :headers="headers">
						 		  <el-button size="mini" type="success">点击上传</el-button>
								  <div slot="tip" class="qx_upload_tip">只能上传xlsx文件，且不超过500kb</div>
						 	</el-upload>
						 	<el-input v-model="groupforSet.vidurl" v-if = "false" clearable placeholder="点击上传"></el-input>
						 </el-form-item>	
						</el-form> 
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogprodrClose')">取 消</el-button>
							<el-button type="primary" @click="dialogprodrFun" :disabled="buttonDisabled">确定</el-button>
						</span>
					</el-dialog>`,
		data() {
			return {
				name: '导入',
				groupforSet:{
					action: baseUrl+"/"+this.module+"/readExcel?company="+this.company,
					vidurl: '',
				},
				fileList: [],
				headers:{
					"AccessToken":window.sessionStorage.getItem("token")
				},
				excelData:[],
				buttonDisabled:false,
			}
		},
		watch:{
			dialogprodr:function(){
				this.excelData=[];
				this.fileList=[];
			}
		},
		methods: {
			dialogprodrFun() {
				this.$emit('dialogprodrFun',this.excelData);
			},
			dialogprodrClose() {
				this.$emit
			},
			//上传
			handleRemove(file, fileList) {
				console.log(file, fileList);
			},
			handlePreview(file) {
				console.log(file);
			},
			handleExceed(files, fileList) {
				this.$message.warning(`当前限制选择 1 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
			},
			beforeRemove(file, fileList) {
				return this.$confirm(`确定移除 ${ file.name }？`);
			},
			upFun(response, file) {
				if(response.status=='200'){
					let flag=response.data.flag;
					if(flag){
						this.buttonDisabled=false;
						this.excelData=response.data.list;
						var errorContent=response.data.error;
						var errorArray=response.data.error.split("<br>");
						if(errorArray.length>0&&response.data.failed>0){
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:this.excelData.length+'条数据校验通过可导入，<span class="t_red">'+response.data.failed+'条数据校验失败，请查看校验失败的原因.txt</span>',
								position:'bottom-right',
								type:'warning',
								duration:5000
							})
							var winErrorContent=errorContent.replace(/&nbsp;/g,"  ").replace(/<br>/g,"\r\n");
							this.downloadErrorTxt(winErrorContent);
						}
						
					}else{
						this.buttonDisabled=true;
						var errorContent=response.data.error;
						var errorArray=response.data.error.split("<br>");
						if(errorArray.length<=5){
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'<span class="t_red">'+errorContent+'</span>',
								position:'bottom-right',
								type:'warning',
								duration:10000
							})
						}else{
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'<span class="t_red">[失败]文件校验失败，请查看校验失败的原因</span>',
								position:'bottom-right',
								type:'warning',
								duration:5000
							})
							var winErrorContent=errorContent.replace(/&nbsp;/g,"  ").replace(/<br>/g,"\r\n");
							this.downloadErrorTxt(winErrorContent);
						}
					}
				}else{
					this.buttonDisabled=true;
					this.$notify({
						title:'提示',
						dangerouslyUseHTMLString:true,
						message:'<span class="t_red">[失败]文件校验失败。'+response.msg+'</span>',
						position:'bottom-right',
						type:'warning',
						duration:5000
					})
				}
			},
			downloadErrorTxt(content){
				var export_blob=new Blob([content]);
				if(window.navigator.msSaveBlob){
					try{
						window.navigator.msSaveBlob(export_blob,"校验失败的原因.txt");
					}catch(e){
						console.log(e);
					}
				}else{				
					var link=document.createElement("a");
					link.href=window.URL.createObjectURL(export_blob);
					link.download="校验失败的原因.txt";
					var ev=document.createEvent("MouseEvents");
					ev.initMouseEvent("click",true,false,window,0,0,0,0,0,false,false,false,false,0,null);
					link.dispatchEvent(ev);
				}
			}
			
		},
	}
	return Prodr
})
