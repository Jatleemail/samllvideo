define(['js/src/picture/setPicture.js','js/src/picture/viewPicture.js',"js/src/picture/setRelation.js","js/src/picture/viewDetail.js",'js/src/plug/proDr.js', 'js/src/plug/proExport.js','js/src/picture/batch01.js','js/src/picture/batch02.js'], 
function(setPicture,viewPicture,setRelation,viewDetail,prodr,pexport,batch1,batch2) {
	var App = {
		template: `<div class="qx_btvd_container" >
				<!--左侧模块-->
				<el-card class="box-card h100p" shadow="never">
				<div slot="header" class="clearfix">
					<ul class="qx_tablenav left">
						<li>
							<el-button class="qx_btn green fl" plain icon="el-icon-plus" size="mini" @click="handleAdd" v-if="currentUser.menuPermits.picture>2">批量生成</el-button>
							<el-button class="qx_btn blue fl" plain icon="fa fa-mail-reply" size="mini" @click="handleUpdate"" :disabled='multipleSelection.length == 0' v-if="currentUser.menuPermits.picture>2"> 数据填充</el-button>
							<el-button class="qx_btn blue fl" plain icon="fa fa-mail-reply" size="mini" @click="dialogprodr = true" v-if="currentUser.menuPermits.picture>2"> 导入</el-button>
							<el-button class="qx_btn blue fl" plain icon="fa fa-share-square-o" size="mini" @click="dialogexport= true" v-if="currentUser.menuPermits.picture>1"> 导出</el-button>
							<el-button class="qx_btn blue fl" plain icon="el-icon-download" size="mini" @click="downloadTemplate" v-if="currentUser.menuPermits.picture>2"> 下载模板</el-button>
						</li>
					</ul>
					
					<div class="fr">
						<div class="selectClass fl">
							<el-select v-model="searchField" clearable >
								<el-option value="picNum" label="图片编码" key="picNum"></el-option>
								<el-option value="productGroup" label="产出组" key="productGroup"></el-option>
								<el-option value="productPerson" label="制作人" key="productPerson"></el-option>
								<el-option value="applyTime" label="需求提出日期" key="applyTime"></el-option>
								<el-option value="publishTime" label="需求完成日期" key="publishTime"></el-option>
								<el-option value="simpleName" label="客户简称" key="simpleName"></el-option>
								<el-option value="statusName" label="完成状态" key="statusName"></el-option>
							</el-select>
						</div>
						<el-input class="fl w200 mr10" v-model.trim="inputsearch01" size="mini" placeholder="请输入搜索内容" clearable></el-input>
						<el-button class="fl" type="primary" icon="el-icon-zoom-in" @click="search" size="mini">查询</el-button>
						<el-button class="search_btn" @click="toggleClass" size="mini">高级搜索栏 <i :class="toggelStyle"></i></el-button>
					</div>
					<prodr :dialogprodr="dialogprodr" @dialogprodrFun="dialogprodrFun" @dialogprodrClose="dialogprodr = false" :module="'picture'" :company="currentUser.company"></prodr>
					<pexport :dialogexport="dialogexport" @dialogexportFun="dialogexportFun"  @dialogexportClose="dialogexport = false" :moduleName="'图片列表'" ></pexport>
					
					<setRelation :dialogSetRelation="dialogSetRelation" @dialogSetRelationFun="dialogSetRelation=false" ></setRelation>
					<setPicture :dialogSetPicture="dialogSetPicture" @dialogSetPictureFun="dialogSetPicture = false" :editData="editData" :currentUser="currentUser" @refresh="refresh" :selectDisabled="selectDisabled"></setPicture>
					<viewPicture :dialogViewPicture="dialogViewPicture" @dialogViewPictureFun="dialogViewPicture = false" ></viewPicture>
					<viewDetail  :dialogViewDetail="dialogViewDetail"  @dialogViewDetailFun="dialogViewDetail=false" :editData="editData" @refresh="refresh"></viewDetail>
					<batch1 :dialogBatchAdd="dialogBatchAdd" @dialogBatchAddFun="dialogBatchAdd=false" @refresh="refresh" :currentUser="currentUser" :selectDisabled="selectDisabled"></batch1>
					<batch2 :dialogBatchUpdate="dialogBatchUpdate" @dialogBatchUpdateFun="dialogBatchUpdate=false" @refresh="refresh" :currentUser="currentUser" :selectData="multipleSelection"></batch2>
				</div>
				<div>
					<el-collapse-transition>
					<div v-show="show3" class="search_box">
						<el-form :inline="true" :model="formInline" class="demo-form-inline" label-width="100px">
						  <el-row >
                             <el-col :span="8">	
								<el-form-item label="产出组">
									<el-select v-model="formInline.productGroup" placeholder="请选择"  class="w220" @change="handleChange" clearable :disabled="selectGroupDisabled">
										<el-option v-for="item in productGroupOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
									</el-select>
								</el-form-item>
							</el-col>
							<el-col :span="8">
							<el-form-item label="制作人">
								<el-select v-model="formInline.productPerson" filterable  placeholder="请选择"  class="w220"  clearable>
									<el-option v-for="item in productPersonOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
								</el-select>
							</el-form-item>
							</el-col>
							<el-col :span="8">
							<el-form-item label="需求提出日期" prop="applyTime">
								<el-date-picker class="fl mr10" v-model="formInline.applyTime" size="mini" type="daterange"
								:picker-options="pickerOptions" 
								range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间"  value-format="yyyy-MM-dd" clearable></el-date-picker>
							</el-form-item>
							</el-col>
						</el-row>
						<el-row >	
							<el-col :span="8">
							<el-form-item label="需求完成日期" prop="publishTime">
								<el-date-picker class="fl mr10" v-model="formInline.publishTime" size="mini" type="daterange"
								:picker-options="pickerOptions"
								range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间"  value-format="yyyy-MM-dd" clearable></el-date-picker>
							</el-form-item>
							</el-col>
							<el-col :span="8">
							<el-form-item label="客户唯一编码">
								<el-select v-model="formInline.customerId" filterable  placeholder="请选择"  class="w220" clearable>
									<el-option v-for="item in customerOption" :key="item.id" :label="item.code" :value="item.id"></el-option>
								</el-select>
							</el-form-item>
							</el-col>
							<el-col :span="6">
							<el-form-item label="完成状态">
								<el-select v-model="formInline.status" placeholder="请选择"  class="w220" clearable>
									<el-option v-for="item in statusOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
								</el-select>
							</el-form-item>
							</el-col>
							<el-col :span="2">
							<el-form-item>
								<el-button type="primary" @click="onSubmit" icon="el-icon-search" size="mini">搜索</el-button>
							</el-form-item>
							</el-col>
							</el-row>
						</el-form>
					</div>
				</el-collapse-transition>
				</div>
					<div class="qx_table_search" :class="{h_search02:show3}">
						<el-table :data="tableDataA"  
						v-loading="loading" :emptyText="emptyText" element-loading-spinner="el-icon-loading"
						 border stripe height="100%" width="100%" tooltip-effect="dark" :default-sort="{prop: 'date'}" @selection-change="handleSelectionChange" :cell-class-name="resetClass">
							<el-table-column type="selection" fixed="left" width="39" :selectable="resetSelection"></el-table-column>
							<el-table-column label="操作"  width="120" fixed="left" :resizable="false">
									<template slot-scope="scope">
										<el-tooltip effect="dark" content="编辑" placement="top-start" v-if="editButtonPermit(scope.row)">
											<el-button size="mini" type="warning" @click="handleEdit(scope.row)" icon="el-icon-edit"></el-button>
										</el-tooltip>
										<el-tooltip effect="dark" content="删除" placement="top-start" v-if="deleteButtonPermit(scope.row.productPersonName)">
											<el-popconfirm title="确定要删除所选内容吗？" @onConfirm="handleDelete(scope.row.id)">
												<el-button slot="reference" type="danger" size="mini" icon="el-icon-delete"></el-button>
											</el-popconfirm>
										</el-tooltip>							
										<el-tooltip effect="dark" content="详情" placement="top-start" v-if="currentUser.menuPermits.picture>0">
											<el-button size="mini" type="warning" @click="handleView(scope.$index,scope.row)" icon="el-icon-view"></el-button>
										</el-tooltip>
									</template>
								
							</el-table-column>
							<el-table-column prop="picNum" sortable label="图片编码" width="120" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="picType" sortable label="图片类型" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="productPersonName" sortable label="图片制作人" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="productGroup" sortable label="产出组" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="applyGroup" sortable label="需求提出组" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="applyPersonName" sortable label="需求提出人" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="applyTime" sortable label="需求提出日期" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="publishTime" sortable label="需求完成时间" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="customerCode" sortable label="客户唯一编码" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="simpleName" sortable label="客户简称" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="mediaName" sortable label="媒体简称" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="lineName" sortable label="媒体采购产品" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="statusName" sortable label="完成状态" :formatter="formatterProp"></el-table-column>
						</el-table>
						<div class="qx_page_box bt20">
							<el-tooltip effect="dark" content="刷新" placement="top-start">
								<el-button class="qx_Refresh" icon="el-icon-refresh" size="mini" @click="refresh"></el-button>
							</el-tooltip>
							<el-pagination class="fr" @size-change="handleSizeChange" @current-change="handleCurrentChange" background
							 :current-page="currentPage" :page-sizes="[25,50,100]" :page-size="currentPageSize" layout="total, sizes, prev, pager, next, jumper"
							 :total="totalCount">
							</el-pagination>
						</div>
					</div>
				</el-card>
		</div>`,
		components: {
			setPicture,viewPicture,setRelation,viewDetail,prodr,pexport,batch1,batch2
		},
		data() {
			return {
				inputsearch01: '', //搜索
				dialogSetPicture: false,
				dialogViewPicture: false,
				dialogSetRelation:false,
				dialogViewDetail: false,
				dialogexport: false, 
				dialogprodr: false, 
				dialogBatchAdd:false,
				dialogBatchUpdate:false,
				tableDataA: [],
				currentPage: 1,
				currentPageSize:25,
				totalCount:0,
				multipleSelection: [], //多选数组
				searchField:"",
				editData:{},
				currentUser:{},
				show3: false, 
				statusOption:[{id:'0',name:'未完成'},{id:'1',name:'已完成'}],
				applyOption:[],
				productGroupOption:[],
				productPersonOption:[],
				customerOption:[],
				formInline: { 
					productGroup:'',
					productPerson:'',
					applyTime:'',
					publishTime:'',
					customerId:'',
					status:'',
					applyStart:"",
					applyEnd:"",
					publishStart:'',
					publishEnd:''
				},
				loading:false,
				emptyText:'正在加载...',
				toggelStyle:'fa fa-angle-down',
				selectGroupDisabled:false,
				selectDisabled: true,
				pickerOptions: {
					shortcuts: [{
					  text: '最近一周',
					  onClick(picker) {
						const end = new Date();
						const start = new Date();
						start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
						picker.$emit('pick', [start, end]);
					  }
					}, {
					  text: '最近一个月',
					  onClick(picker) {
						const end = new Date();
						const start = new Date();
						start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
						picker.$emit('pick', [start, end]);
					  }
					}, {
					  text: '最近三个月',
					  onClick(picker) {
						const end = new Date();
						const start = new Date();
						start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
						picker.$emit('pick', [start, end]);
					  }
					}]
				  },
			}
		},
		mounted() {
			this.columnDrop()
		},
		created(){
			this.currentUser=getCurrentUserInfo();
			this.loadSelectItems();
			this.loadPicList(1,25,'','');
			let roles=this.currentUser.roles;
			for(var i=0;i<roles.length;i++){
				if(roles[i]=='1'){
					this.selectDisabled=false;
				}
			}
		},
		methods: { 
			editButtonPermit(row){
				let roles=this.currentUser.roles;
				let flag=false;
				for(var i=0;i<roles.length;i++){
					if(roles[i]=='1'){
						flag=true;
					}
				}
				let createdate=row.createTime;
				let outdate=new Date(createdate).toDateString() === new Date().toDateString();	
				return flag||(this.currentUser.menuPermits.picture>2&&this.currentUser.name==row.productPersonName&&(row.statusName!='已完成'||(row.statusName=='已完成'&&outdate)));
			},
			deleteButtonPermit(productPersonName){
				let roles=this.currentUser.roles;
				let flag=false;
				for(var i=0;i<roles.length;i++){
					if(roles[i]=='1'){
						flag=true;
					}
				}
				return flag||(this.currentUser.menuPermits.picture==4&&this.currentUser.name==productPersonName);
			},
			toggleClass(){
				this.resetForm();
				this.show3 = !this.show3;
				if(this.show3){
					this.toggelStyle='fa fa-angle-up';
				}else{
					this.toggelStyle='fa fa-angle-down';
				}
			},
			handleChange(val){
				apiRequest("/user/group?classify=userinfo_classify_12&departId="+val,{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.productPersonOption=response.data.data;
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			onSubmit(){
				this.inputsearch01="";
				this.searchField="";
				if(this.formInline.applyTime!=null&&this.formInline.applyTime!=''&&this.formInline.applyTime.length>0){
					this.formInline.applyStart=this.formInline.applyTime[0];
					this.formInline.applyEnd=this.formInline.applyTime[1];
				}else{
					this.formInline.applyEnd=this.getNowFormatDate;
					this.formInline.applyStart=this.getStartFormatDate;				
				}
				if(this.formInline.publishTime!=null&&this.formInline.publishTime!=''&&this.formInline.publishTime.length>0){
					this.formInline.publishStart=this.formInline.publishTime[0];
					this.formInline.publishEnd=this.formInline.publishTime[1];
				}else{
					this.formInline.publishEnd="";
					this.formInline.publishStart="";
				}
				this.currentPage=1;
				this.loadPicList(1,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			getStartFormatDate() {
				var date = new Date();
				var year = date.getFullYear();
				return year + "-01-01";
			},
			getNowFormatDate() {
				var date = new Date();
				var seperator1 = "-";
				var year = date.getFullYear();
				var month = date.getMonth() + 1;
				var strDate = date.getDate();
				if (month >= 1 && month <= 9) {
					month = "0" + month;
				}
				if (strDate >= 0 && strDate <= 9) {
					strDate = "0" + strDate;
				}
				var currentdate = year + seperator1 + month + seperator1 + strDate;
				return currentdate;
			},
			loadSelectItems(){
				apiRequest("/picture/selectItems/search?company="+this.currentUser.company,{method:'get'}).then(response=>{
					if(response.status=='200'){		
						let arr=this.currentUser.classifyIds!=null&&this.currentUser.classifyIds!=''?this.currentUser.classifyIds.split(","):[];
						if( $.inArray('userinfo_classify_12',arr)>=0){
							let departId='';
							if((this.currentUser.picturePermits.indexOf(1)!=-1&&this.currentUser.picturePermits.indexOf(2)==-1)||(this.currentUser.picturePermits.indexOf(3)!=-1&&this.currentUser.picturePermits.indexOf(2)==-1)){
								departId=this.currentUser.department;
							}
							
							if(departId!=''){
								this.formInline.productGroup=departId;
								this.selectGroupDisabled=true;
								this.handleChange(departId);
							}
						}else{
							this.selectGroupDisabled=false;
							this.formInline.productGroup='';
						}
						this.applyOption=response.data.data.applyOption;
						this.customerOption=response.data.data.customerOption;
						this.productGroupOption=response.data.data.productGroupOption;
					}
				}).catch(error=>{
					console.log(error);
				})				
			},			
			formatter(row, column) { //排序
				return row.picNum;
			},
			formatterProp(row,column){
				return row[column.property]==null||row[column.property]==''?"--":row[column.property];
			},
			search(){
				this.resetForm();
				this.currentPage=1;
				this.loadPicList(1,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			refresh(){
				this.inputsearch01="";
				this.resetForm();
				this.loadPicList(this.currentPage,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			resetClass(row){
				if (row.column.property === 'statusName') {
					if (row.row.statusName =='已完成') {
						return 't_green'
					} else {
						return 't_red'
					}
				} else {
					return ''
				}
			},
			resetSelection(row){
				let roles=this.currentUser.roles;
				let flag=false;
				for(var i=0;i<roles.length;i++){
					if(roles[i]=='1'){
						flag=true;
					}
				}
				return flag||(this.currentUser.menuPermits.picture>2&&this.currentUser.name==row.productPersonName&&row.statusName!='已完成');
			},
			loadPicList(pageIndex,pageSize,field,value){
				let opt={
					method:'post',
					data:JSON.stringify(this.formInline)
				};
				let departId='';
				let classify='';
				let arr=this.currentUser.classifyIds!=null&&this.currentUser.classifyIds!=''?this.currentUser.classifyIds.split(","):[];
				let picPermitFlag=(this.currentUser.picturePermits.indexOf(1)!=-1&&this.currentUser.picturePermits.indexOf(2)==-1)||(this.currentUser.picturePermits.indexOf(3)!=-1&&this.currentUser.picturePermits.indexOf(2)==-1);
				if(picPermitFlag){
					//图片菜单权限
					if( ($.inArray('userinfo_classify_12',arr)>=0||$.inArray('userinfo_classify_2',arr)>=0)){
						//制作、运营 查询制作人所在分组
						departId=this.currentUser.department;
					}else if( $.inArray('userinfo_classify_1',arr)>=0||$.inArray('userinfo_classify_3',arr)>=0){
						//销售、优化 查询需求申请人所在组
						classify='userinfo_classify_1';
					}
				}

				apiRequest("/picture/list?userId="+this.currentUser.id+"&classify="+classify+"&departId="+departId+"&pageIndex="+pageIndex+"&pageSize="+pageSize+"&field="+field+"&value="+value,opt).then(response=>{
					if(response.status=='200'){
						this.loading=false;
						this.tableDataA=response.data.data.list;
						this.totalCount=response.data.data.totalCount;
						if(this.totalCount==0){
							this.emptyText='暂无数据';
						}
					}else{
						this.$notify({
							title:'提示',
							dangerouslyUseHTMLString:true,
							message:'列表加载失败！',
							postion:'bottom-right',
							type:'warning',
							duration:2000
						})
					}
				}).catch(error=>{
					console.log(error);
				})					
			},
			handleAdd(){
				this.dialogBatchAdd= true;
			},
			handleUpdate(){
				this.dialogBatchUpdate=true;
			},
			handleEdit(row) {
				this.dialogSetPicture=true;
				this.editData=row;
			},
			handleView(index,row){
				this.dialogViewDetail=true;
				this.editData=row;
			},
			handleRelation(index,row){
				this.dialogSetRelation=true;
			},
			previewPicture(index,row){
				this.dialogViewPicture=true;
			},
			resetForm(){
				//制作组
				let arr=this.currentUser.classifyIds!=null&&this.currentUser.classifyIds!=''?this.currentUser.classifyIds.split(","):[];
				if($.inArray('userinfo_classify_12',arr)>=0){
					let departId='';
					if( (this.currentUser.picturePermits.indexOf(1)!=-1&&this.currentUser.picturePermits.indexOf(2)==-1)||(this.currentUser.picturePermits.indexOf(3)!=-1&&this.currentUser.picturePermits.indexOf(2)==-1)){
						departId=this.currentUser.department;
					}
					this.formInline.productGroup=departId;
				}else{
					this.formInline.productGroup='';
				}
				this.formInline.productPerson="";
				this.formInline.status="";
				this.formInline.customerId="";
				this.formInline.publishStart="";
				this.formInline.publishEnd="";
				this.formInline.applyStart="";
				this.formInline.applyEnd="";
				this.formInline.applyTime='';
				this.formInline.publishTime="";
			},
			handleDelete(id){
				let opt={
					method:'delete',
				};
				apiRequest("/picture/delete?id="+id,opt).then(response=>{
					if(response.status=='200'){
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'删除成功',
								postion:'bottom-right',
								type:'success',
								duration:2000
							})
							let page=this.currentPage;
							if(this.totalCount-1==(page-1)*this.currentPageSize){
								page=page-1;
							}
							page=page==0?1:page;
							this.loadPicList(page,this.currentPageSize,this.searchField,this.inputsearch01);
					}else{
						this.$notify({
							title:'提示',
							dangerouslyUseHTMLString:true,
							message:'删除失败',
							postion:'bottom-right',
							type:'warning',
							duration:2000
						})
					}
				}).catch(error=>{
					console.log(error);
				})				
			},
			dialogprodrFun(excelData) {
				this.dialogprodr = false;
				if(excelData!=null&&excelData.length==0){
					this.$notify({
						title: '提示',
						dangerouslyUseHTMLString: true,
						message: '<span class="t_red">[失败]文件内容为空，数据导入失败。</span>',
						position: 'bottom-right',
						type: 'error',
						duration: 5000
					});
				}else{
					let opt={
						method:'post',
						data:JSON.stringify(excelData),
						headers:{'Content-Type':'application/json'}
					};
					apiRequest("/picture/import",opt).then(response=>{	
						if(response.status=='200'){
							this.resetForm();
							this.loadPicList(1,this.currentPageSize,"","");
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'[成功]数据导入成功',
								postion:'bottom-right',
								type:'success',
								duration:2000
							})
						}else{
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'<span class="t_red">[失败]数据导入失败,请查看错误日志。</span>',
								postion:'bottom-right',
								type:'error',
								duration:2000
							})							
						}
					}).catch(error=>{
						this.$notify({
							title:'提示',
							dangerouslyUseHTMLString:true,
							message:'<span class="t_red">[失败]数据导入失败,请查看错误日志。</span>',
							postion:'bottom-right',
							type:'error',
							duration:2000
						})
						console.log(error);
					})
				}

			},
			dialogexportFun(fileName,selectFields) {
				let param={'fileName':fileName,'video':this.formInline,'param':{field:this.searchField,value:this.inputsearch01}};
				let opt={
					method:'post',
					data: JSON.stringify(param),
					responseType:'blob',
					headers:{'Content-Type':'application/json'}
				};
				let departId='';
				let classify='';
				let arr=this.currentUser.classifyIds!=null&&this.currentUser.classifyIds!=''?this.currentUser.classifyIds.split(","):[];
				if( $.inArray("userinfo_classify_12",arr)&&(this.currentUser.picturePermits.indexOf(1)!=-1&&this.currentUser.picturePermits.indexOf(2)==-1)||(this.currentUser.picturePermits.indexOf(3)!=-1&&this.currentUser.picturePermits.indexOf(2)==-1)){
					departId=this.currentUser.department;
				}else if( $.inArray('userinfo_classify_1',arr)>=0||$.inArray('userinfo_classify_3',arr)>=0&&(this.currentUser.picturePermits.indexOf(1)!=-1&&this.currentUser.picturePermits.indexOf(2)==-1)||(this.currentUser.picturePermits.indexOf(3)!=-1&&this.currentUser.picturePermits.indexOf(2)==-1)){
					classify='userinfo_classify_1';
				}
				apiRequest("/picture/export?userId="+this.currentUser.id+"&classify="+classify+"&departId="+departId,opt).then(response=>{	
					this.dialogexport = false;			
					let data=response.data;
					if(!data){
						return;
					}
					let blob = new Blob([data])
					let de = document.createElement('a');
					let hrefLink = window.URL.createObjectURL(blob); //创建下载的链接
					if(window.navigator.msSaveBlob){
						try{
							window.navigator.msSaveBlob(blob,fileName);
						}catch(e){
							console.log(e);
						}
					}else{
						de.href = hrefLink ;
						de.download = fileName; //下载后文件名
						document.body.appendChild(de);
						de.click(); //点击下载
						document.body.removeChild(de); //下载完成移除元素
						window.URL.revokeObjectURL(hrefLink); //释放掉blob对象	
					}				
					this.$notify({
						title: '提示',
						dangerouslyUseHTMLString: true,
						message: '[成功]数据导出成功。',
						position: 'bottom-right',
						type: 'success',
						duration: 2000
					});						
				}).catch(error=>{
					this.$notify({
						title:'提示',
						dangerouslyUseHTMLString:true,
						message:'<span class="t_red">[失败]数据导出失败,请查看错误日志。</span>',
						postion:'bottom-right',
						type:'warning',
						duration:2000
					})
					console.log(error);
				})
			},
			downloadTemplate(){
				let opt={
					method:'post',
					responseType:'blob'
				};
				apiRequest("/picture/download",opt).then(response=>{
					let data=response.data;
					if(!data){
						return;
					}
					let blob = new Blob([data])
					let de = document.createElement('a');
					let hrefLink = window.URL.createObjectURL(blob); //创建下载的链接
					if(window.navigator.msSaveBlob){
						try{
							window.navigator.msSaveBlob(blob,'图片导入模板.xlsx');
						}catch(e){
							console.log(e);
						}
					}else{
						de.href = hrefLink ;
						de.download = '图片导入模板.xlsx'; //下载后文件名
						document.body.appendChild(de);
						de.click(); //点击下载
						document.body.removeChild(de); //下载完成移除元素
						window.URL.revokeObjectURL(hrefLink); //释放掉blob对象
					}							
				}).catch(error=>{
					console.log(error);
					this.$notify({
						title: '提示',
						dangerouslyUseHTMLString: true,
						message: '下载模板文件失败！',
						position: 'bottom-right',
						type: 'error',
						duration: 2000
					});	
				})				
			},						
			handleSelectionChange(val) { //多选
				this.multipleSelection = val;
			},
			handleSizeChange(val) { //翻页:每页XX条
				console.log(`每页 ${val} 条`);
				this.currentPageSize=val;
				this.loadPicList(1,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			handleCurrentChange(val) { //当前页:
				console.log(`当前页: ${val}`);
				this.currentPage=val;
				this.loadPicList(this.currentPage,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			//行拖拽
			rowDrop() {
				const tbody = document.querySelector('.el-table__body-wrapper tbody')
				const _this = this
				Sortable.create(tbody, {
					onEnd({
						newIndex,
						oldIndex
					}) {
						// const currRow = _this.tableData.splice(oldIndex, 1)[0]
						// _this.tableData.splice(newIndex, 0, currRow)
					}
				})
			},
			//列拖拽
			columnDrop() {
				const wrapperTr = document.querySelector('.el-table__header-wrapper tr')
				this.sortable = Sortable.create(wrapperTr, {
					animation: 180,
					delay: 0,
					onEnd: evt => {
						const itemVal = $(evt.item).closest("tr").nextAll("tr").find("th")
						const oldItem = this.col[evt.oldIndex]
						const indexNum = evt.oldIndex - 2
						if (evt.oldIndex > evt.newIndex) {
							itemVal.eq(indexNum).insertBefore(itemVal.eq(evt.newIndex - 2))
						} else {
							itemVal.eq(indexNum).insertAfter(itemVal.eq(evt.newIndex - 2))
						}
						this.col.splice(evt.oldIndex, 1)
						this.col.splice(evt.newIndex, 0, oldItem)
					}
				})
			},
		
		}
	}

	return App
})
