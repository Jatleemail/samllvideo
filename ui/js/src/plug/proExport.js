define([], function() {
	const Export = {
		props: ["dialogexport","selectAble","tableName","moduleName"],
		template: `<el-dialog :visible.sync="dialogexport" :close-on-click-modal="false" :show-close="false" center>
						<div slot="title" class="header-title">
						    <span v-show="name" class="qx_title_name">{{ name }}</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogexportClose')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<el-form ref="groupforSet" class="pr150" rules="rules" :model="groupforSet" label-width="25%" size="mini">
						 	<el-form-item label="导出文件">
						 	  <el-input v-model="fileName" readonly></el-input>
							 </el-form-item>
							 <el-form-item label="导出字段" prop="fields" v-if="selectAble">
								 <el-select v-model="groupforSet.fields" multiple>
								 	<el-option v-for="item in fieldOption" :key="item.id" :value="item.id" :label="item.name"></el-option>
								 </el-select>
							 </el-form-item>
						</el-form> 
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogexportClose')">取 消</el-button>
							<el-button type="primary" @click="dialogexportFun">确定</el-button>
						</span>
					</el-dialog>`,
		data() {
			return {
				name: '导出',
				groupforSet:{
					name: '',
					fields:[]
				},
				fieldOption:[],
				rules:[{
					fields:[{required:true,message:"请选择导出字段",trigger:'change'}]
				}]
			}
		},
		watch:{
			tableName:(newVal,oldVal)=>{
				this.loadSelectItems(newVal);
			}
		},
		computed:{
			fileName(){
				var date=this.getDate();
				return this.moduleName+'_'+date+".xlsx";
			}
		},
		methods: {
			dialogexportFun() {
				this.$emit('dialogexportFun',this.fileName,this.groupforSet.fields);
			},
			dialogexportClose(){
				this.$emit
			},
			loadSelectItems(type){
				let opt={
					method:'get',
				};
				apiRequest("/dict/find?type="+type,opt).then(response=>{
					if(response.status=='200'){
						this.fieldOption=response.data.data;
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			getDate(){
				let date=new Date();
				let year=date.getFullYear();
				let month=date.getMonth()+1;
				let dateStr=date.getDate();
				month=month<10?'0'+month:month;
				dateStr=dateStr<10?'0'+dateStr:dateStr;
				return ''+year+''+month+''+dateStr;
			}
		},
	}
	return Export
})
