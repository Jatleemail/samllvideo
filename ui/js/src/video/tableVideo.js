define(['js/src/video/setVideo.js','js/src/video/viewVideo.js',"js/src/picture/setRelation.js","js/src/video/viewVideoDetail.js",
'js/src/plug/proDr.js', 'js/src/plug/proExport.js','js/src/video/batch1.js','js/src/video/batch2.js'], 
function(setVideo,viewVideo,setRelation,viewVideoDetail,prodr,pexport,batch1,batch2) {
	var App = {
		template: `<div class="qx_btvd_container" >
				<!--左侧模块-->
				<el-card class="box-card h100p" shadow="never">
				<div slot="header" class="clearfix">
					<ul class="qx_tablenav left">
						<li>
							<el-button class="qx_btn green fl" plain icon="el-icon-plus" size="mini" @click="handleAdd" v-if="currentUser.menuPermits.video>2">批量生成</el-button>
							<el-button class="qx_btn blue fl" plain icon="fa fa-mail-reply" size="mini" @click="handleUpdate" :disabled='multipleSelection.length == 0' v-if="currentUser.menuPermits.video>2"> 数据填充</el-button>
							<el-button class="qx_btn blue fl" plain icon="fa fa-mail-reply" size="mini" @click="dialogprodr = true" v-if="currentUser.menuPermits.video>2"> 导入</el-button>
							<el-button class="qx_btn blue fl" plain icon="fa fa-share-square-o" size="mini" @click="dialogexport= true" v-if="currentUser.menuPermits.video>1"> 导出</el-button>
							<el-button class="qx_btn blue fl" plain icon="el-icon-download" size="mini" @click="downloadTemplate" v-if="currentUser.menuPermits.video>2"> 下载模板</el-button>
						</li>
					</ul>
					
					<div class="fr">
						<div class="selectClass fl">
							<el-select v-model="searchField" clearable >
								<el-option value="videoNum" label="视频编号" key="videoNum"></el-option>
								<el-option value="productGroup" label="产出组" key="productGroup"></el-option>
								<el-option value="productPerson" label="剪辑人" key="productPerson"></el-option>
								<el-option value="applyTime" label="需求提出日期" key="applyTime"></el-option>
								<el-option value="publishTime" label="需求完成日期" key="publishTime"></el-option>
								<el-option value="simpleName" label="客户简称" key="simpleName"></el-option>
								<el-option value="commentName" label="视频表现" key="commentName"></el-option>
								<el-option value="statusName" label="完成状态" key="statusName"></el-option>
							</el-select>
						</div>
						<el-input class="fl w200 mr10" v-model.trim="inputsearch01" size="mini" placeholder="请输入搜索内容" clearable></el-input>
						<el-button class="fl" type="primary" icon="el-icon-zoom-in" @click="search"size="mini">查询</el-button>
						<el-button class="search_btn" @click="toggleClass" size="mini">高级搜索栏 <i :class="toggelStyle"></i></el-button>
					</div>
					<prodr :dialogprodr="dialogprodr" @dialogprodrFun="dialogprodrFun" @dialogprodrClose="dialogprodr = false" :module="'video'" :company="currentUser.company"></prodr>
					<pexport :dialogexport="dialogexport" @dialogexportFun="dialogexportFun"  @dialogexportClose="dialogexport = false" :moduleName="'视频列表'"></pexport>
					<setRelation :dialogSetRelation="dialogSetRelation" @dialogSetRelationFun="dialogSetRelation=false" ></setRelation>
					<setVideo :dialogSetVideo="dialogSetVideo" @dialogSetVideoFun="dialogSetVideo = false" :editData="editData" :currentUser="currentUser" @refresh="refresh" :selectDisabled="selectDisabled"></setVideo>
					<viewVideo :dialogViewVideo="dialogViewVideo" @dialogViewVideoFun="dialogViewVideo = false" :editData="editData"></viewVideo>
					<batch1 :dialogBatchAdd="dialogBatchAdd" @dialogBatchAddFun="dialogBatchAdd=false" @refresh="refresh" :currentUser="currentUser" :selectDisabled="selectDisabled"></batch1>
					<batch2 :dialogBatchUpdate="dialogBatchUpdate" @dialogBatchUpdateFun="dialogBatchUpdate=false" @refresh="refresh" :currentUser="currentUser" :selectData="multipleSelection" :selectDisabled="selectDisabled"></batch2>					
					<viewVideoDetail :dialogViewVideoDetail="dialogViewVideoDetail" @dialogViewVideoDetailFun="dialogViewVideoDetail = false" ></viewVideoDetail>
				</div>
				<div>
					<el-collapse-transition>
						<div v-show="show3" class="search_box">
							<el-form :inline="true" :model="formInline" class="demo-form-inline" label-width="100px">
							 <el-row >
                                     <el-col :span="6">
						     			<el-form-item label="产出组">
											<el-select class="w220" v-model="formInline.productGroup" placeholder="请选择"   @change="handleChange" clearable :disabled="selectGroupDisabled">
												<el-option v-for="item in productGroupOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</el-col>
									<el-col :span="6">
										<el-form-item label="剪辑人">
											<el-select class="w220" v-model="formInline.productPerson" filterable  placeholder="请选择"   clearable>
												<el-option v-for="item in productPersonOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</el-col>								 
									<el-col :span="6">
									<el-form-item label="客户唯一编码">
										<el-select v-model="formInline.customerId"  placeholder="请选择" filterable  class="w220" clearable>
											<el-option v-for="item in customerOption" :key="item.id" :label="item.code" :value="item.id"></el-option>
										</el-select>
									</el-form-item>
									</el-col>
									 <el-col :span="6">
										<el-form-item label="视频表现">
											<el-select v-model="formInline.actComment" placeholder="请选择"  class="w220" clearable>
												<el-option v-for="item in commentOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</el-col>
								</el-row>
								<el-row >	
								 <el-col :span="6">
									<el-form-item label="需求提出日期" prop="applyTime">
										<el-date-picker v-model="formInline.applyTime" size="mini" type="daterange"
										:picker-options="pickerOptions"
										range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间"  value-format="yyyy-MM-dd" clearable></el-date-picker>
									</el-form-item>
								</el-col>
									 <el-col :span="6">
										<el-form-item label="需求完成日期" prop="publishTime">
											<el-date-picker  v-model="formInline.publishTime" size="mini" type="daterange"
											:picker-options="pickerOptions"
											range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间"  value-format="yyyy-MM-dd" clearable></el-date-picker>
										</el-form-item>
									</el-col>
									<el-col :span="10">
										<el-form-item label="完成状态">
											<el-select v-model="formInline.status" placeholder="请选择"  class="w220" clearable>
												<el-option v-for="item in statusOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
											<el-button type="primary" @click="onSubmit" icon="el-icon-search" size="mini">搜索</el-button>
										</el-form-item>
									</el-col>
								</el-row>
								

							</el-form>
						</div>
					</el-collapse-transition>
				</div>
					<div class="qx_table_search" :class="{h_search:show3}" >
						<el-table :data="tableDataA" 
							v-loading="loading" :emptyText="emptyText" element-loading-spinner="el-icon-loading"
							border stripe height="100%" width="100%" tooltip-effect="dark" :default-sort="{prop: 'date'}" @selection-change="handleSelectionChange" :cell-class-name="resetClass">
							<el-table-column type="selection" fixed="left" width="39" :selectable="resetSelection"></el-table-column>
							<el-table-column label="操作"  width="120">
									<template slot-scope="scope">
										<el-tooltip effect="dark" content="编辑" placement="top-start" v-if="editButtonPermit(scope.row)">
											<el-button size="mini" type="warning" @click="handleEdit(scope.row)" icon="el-icon-edit"></el-button>
										</el-tooltip>
										<el-tooltip effect="dark" content="删除" placement="top-start" v-if="deleteButtonPermit(scope.row)">
											<el-popconfirm title="确定要删除所选内容吗？" @onConfirm="handleDelete(scope.row.id)">
												<el-button slot="reference" type="danger" size="mini" icon="el-icon-delete"></el-button>
											</el-popconfirm>
										</el-tooltip>
										<el-tooltip effect="dark" content="详情" placement="top-start" v-if="currentUser.menuPermits.video>0">
											<el-button size="mini" type="warning" @click="handleView(scope.row)" icon="el-icon-view"></el-button>
										</el-tooltip>
									</template>
								
							</el-table-column>
							<el-table-column prop="videoNum" sortable label="视频编号" width="120" :formatter="formatterProp"></el-table-column>			
							<el-table-column prop="applyPersonName" sortable label="需求提出人" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="applyGroup" sortable label="需求提出组" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="applyTime" sortable label="需求提出时间" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="publishTime" sortable label="需求完成时间" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="customerCode" sortable label="客户唯一编码" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="simpleName" sortable label="客户简称" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="mediaName" sortable label="媒体简称" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="lineName" sortable label="媒体采购产品" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="videoTypeName" sortable label="视频类型" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="productPersonName" sortable label="剪辑人" :formatter="formatterProp"></el-table-column>		
							<el-table-column prop="productGroup" sortable label="产出组" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="directorPersonName" sortable label="编导" :formatter="formatterProp"></el-table-column>						
							<el-table-column prop="photoPersonName" sortable label="摄像" :formatter="formatterProp"></el-table-column>						
							<el-table-column prop="commentName" sortable label="视频表现" :formatter="formatterProp"></el-table-column>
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
							<!--翻页：-->
						</div>
					</div>
					</el-card>
			</div>
		</div>`,
		components: {
			setVideo,viewVideo,setRelation,viewVideoDetail,prodr,pexport,batch1,batch2
		},
		data() {
			return {
			
				inputsearch01: '', //搜索
				dialogSetVideo: false,
				dialogViewVideo: false,
				dialogSetRelation:false,
				dialogexport: false, 
				dialogprodr: false, 
				dialogBatchAdd:false,
				dialogBatchUpdate:false,
				tableDataA: [],
			
				currentPage: 1, 
				currentPageSize:25,
				totalCount:0,

				multipleSelection: [], //多选数组
				dialogViewVideoDetail:false,
				searchField:"",
				editData:{},
				currentUser:{},
				show3: false, 
				statusOption:[{id:'0',name:'未完成'},{id:'1',name:'已完成'}],
				productGroupOption:[],
				productPersonOption:[],
				customerOption:[],
				commentOption:[],
				formInline: { 
					productGroup:'',
					productPerson:'',
					applyTime:'',
					publishTime:'',
					customerId:'',
					actComment:'',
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
			this.loadVideoList(1,25,'','');
			let roles=this.currentUser.roles;
			for(var i=0;i<roles.length;i++){
				if(roles[i]=='1'){
					this.selectDisabled=false;
				}
			}
		},
		methods: { //方法
			editButtonPermit(row){
				let roles=this.currentUser.roles;
				let flag=false;
				
				for(var i=0;i<roles.length;i++){
					if(roles[i]=='1'){
						flag=true;
					}
				}
				let createdate=row.createTime;
				let outdate=new Date(createdate).toDateString() === new Date().toDateString()	;
			//	return this.currentUser.menuPermits.video>2&&(flag||this.currentUser.name==row.productPersonName||this.currentUser.name==row.directorPersonName||this.currentUser.name==row.photoPersonName);
			return flag||(this.currentUser.menuPermits.video>2&&this.currentUser.name==row.productPersonName&&(row.statusName!='已完成'||(row.statusName=='已完成'&&outdate)));
			},
			deleteButtonPermit(row){
				let roles=this.currentUser.roles;
				let flag=false;
				for(var i=0;i<roles.length;i++){
					if(roles[i]=='1'){
						flag=true;
					}
				}
				return flag||(this.currentUser.menuPermits.video==4&&this.currentUser.name==row.productPersonName);
			},
			resetSelection(row){
				let roles=this.currentUser.roles;
				let flag=false;
				for(var i=0;i<roles.length;i++){
					if(roles[i]=='1'){
						flag=true;
					}
				}
				return flag||(this.currentUser.menuPermits.video>2&&this.currentUser.name==row.productPersonName&&row.statusName!='已完成');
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
				apiRequest("/user/group?classify=userinfo_classify_9&departId="+val,{method:'get'}).then(response=>{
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
					this.formInline.applyEnd="";
					this.formInline.applyStart="";
				}
				if(this.formInline.publishTime!=null&&this.formInline.publishTime!=''&&this.formInline.publishTime.length>0){
					this.formInline.publishStart=this.formInline.publishTime[0];
					this.formInline.publishEnd=this.formInline.publishTime[1];
				}else{
					this.formInline.publishEnd="";
					this.formInline.publishStart="";
				}
				this.loadVideoList(1,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			loadSelectItems(){
				apiRequest("/video/selectItems/search?company="+this.currentUser.company,{method:'get'}).then(response=>{
					if(response.status=='200'){
						let arr=this.currentUser.classifyIds!=null&&this.currentUser.classifyIds!=''?this.currentUser.classifyIds.split(","):[];
						if( $.inArray('userinfo_classify_9',arr)>=0){
							let departId='';
							if( (this.currentUser.videoPermits.indexOf(1)!=-1&&this.currentUser.videoPermits.indexOf(2)==-1)||(this.currentUser.videoPermits.indexOf(3)!=-1&&this.currentUser.videoPermits.indexOf(2)==-1)){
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
						this.productGroupOption=response.data.data.productGroupOption;
						this.customerOption=response.data.data.customerOption;
						this.commentOption=response.data.data.commentOption;
					}
				}).catch(error=>{
					console.log(error);
				})				
			},
			resetClass(row){
				if (row.column.property === 'statusName') {
					if (row.row.statusName =='已完成') {
						return 't_green'
					} else {
						return 't_red'
					}
				} else if(row.column.property=='commentName') {
					if (row.row.commentName =='表现好') {
						return 't_green';
					} else if(row.row.commentName=='表现差'){
						return 't_red';
					}else{
						return 't_gray';
					}
				}else{
					return '';
				}
			},
		
			formatter(row, column) { //排序
				return row.videoNum;
			},
			formatterProp(row,column){
				return row[column.property]==null||row[column.property]==''?"--":row[column.property];
			},
			search(){
				this.resetForm();
				this.loadVideoList(1,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			refresh(){
				this.inputsearch01="";
				this.resetForm();
				this.loadVideoList(this.currentPage,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			loadVideoList(pageIndex,pageSize,field,value){
				this.loading=true;
				this.emptyText="正在加载...";
				let opt={
					method:'post',
					data:JSON.stringify(this.formInline)
				};
				let departId='';
				let classify='';
				let arr=this.currentUser.classifyIds!=null&&this.currentUser.classifyIds!=''?this.currentUser.classifyIds.split(","):[];
				let videoPermitFlag=(this.currentUser.videoPermits.indexOf(1)!=-1&&this.currentUser.videoPermits.indexOf(2)==-1)||(this.currentUser.videoPermits.indexOf(3)!=-1&&this.currentUser.videoPermits.indexOf(2)==-1);
				if(videoPermitFlag){
					//具备video菜单权限
					if( $.inArray('userinfo_classify_9',arr)>=0||$.inArray('userinfo_classify_2',arr)){
						//制作、运营 查询制作人所在的分组
						departId=this.currentUser.department;
					}else if($.inArray('userinfo_classify_1',arr)>=0||$.inArray('userinfo_classify_3',arr)>=0){
						//销售、优化 查询需求提出人是本人的
						classify="userinfo_classify_1";
					}
				}
				
				apiRequest("/video/list?userId="+this.currentUser.id+"&classify="+classify+"&departId="+departId+"&pageIndex="+pageIndex+"&pageSize="+pageSize+"&field="+field+"&value="+value,opt).then(response=>{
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
				this.dialogBatchAdd = true;				
			},
			handleUpdate(){
				this.dialogBatchUpdate=true;
			},
			handleEdit(row) {
				this.dialogSetVideo=true;
				this.editData=row;
			},
			handleView(row){
				this.dialogViewVideo=true;
				this.editData=row;
			},
			handleRelation(index,row){
				this.dialogSetRelation=true;
			},
			previewPic(index,row){

			},
			resetForm(){
				let arr=this.currentUser.classifyIds!=null&&this.currentUser.classifyIds!=''?this.currentUser.classifyIds.split(","):[];
				if($.inArray('userinfo_classify_9',arr)>=0){
					let departId='';
					if( (this.currentUser.videoPermits.indexOf(1)!=-1&&this.currentUser.videoPermits.indexOf(2)==-1)||(this.currentUser.videoPermits.indexOf(3)!=-1&&this.currentUser.videoPermits.indexOf(2)==-1)){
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
				this.formInline.actComment="";
			},
			handleDelete(id){
				let opt={
					method:'delete',
				};
				apiRequest("/video/delete?id="+id,opt).then(response=>{
					if(response.status=='200'){
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'删除成功',
								postion:'bottom-right',
								type:'success',
								duration:2000
							})
							this.loadVideoList(1,this.currentPageSize,this.searchField,this.inputsearch01);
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
				if(excelData.length==0){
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
					apiRequest("/video/import",opt).then(response=>{	
						if(response.status=='200'){
							this.loadVideoList(1,this.currentPageSize,"","");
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
				if($.inArray('userinfo_classify_9',arr)>=0&& (this.currentUser.videoPermits.indexOf(1)!=-1&&this.currentUser.videoPermits.indexOf(2)==-1)||(this.currentUser.videoPermits.indexOf(3)!=-1&&this.currentUser.videoPermits.indexOf(2)==-1)){
					departId=this.currentUser.department;
				}else if($.inArray('userinfo_classify_1',arr)>=0||$.inArray('userinfo_classify_3',arr)>=0&&(this.currentUser.videoPermits.indexOf(1)!=-1&&this.currentUser.videoPermits.indexOf(2)==-1)||(this.currentUser.videoPermits.indexOf(3)!=-1&&this.currentUser.videoPermits.indexOf(2)==-1)){
					classify="userinfo_classify_1";
				}
				apiRequest("/video/export?userId="+this.currentUser.id+"&classify="+classify+"&departId="+departId,opt).then(response=>{	
					this.dialogexport = false;			
					let data=response.data;
					if(!data){
						return;
					}
					let blob = new Blob([data])
					let hrefLink = window.URL.createObjectURL(blob); //创建下载的链接
					if(window.navigator.msSaveBlob){
						try{
							window.navigator.msSaveBlob(blob,fileName);
						}catch(e){
							console.log(e);
						}
					}else{
						let de = document.createElement('a');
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
				apiRequest("/video/download",opt).then(response=>{
					let data=response.data;
					if(!data){
						return;
					}
					let blob = new Blob([data])
					let hrefLink = window.URL.createObjectURL(blob); //创建下载的链接
					if(window.navigator.msSaveBlob){
						try{
							window.navigator.msSaveBlob(blob,'视频导入模板.xlsx');
						}catch(e){
							console.log(e);
						}
					}else{
						let de = document.createElement('a');
						de.href = hrefLink ;
						de.download = '视频导入模板.xlsx'; //下载后文件名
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
				this.loadVideoList(1,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			handleCurrentChange(val) { //当前页:
				console.log(`当前页: ${val}`);
				this.currentPage=val;
				this.loadVideoList(this.currentPage,this.currentPageSize,this.searchField,this.inputsearch01);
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
			previewVideo(index,row){
				this.dialogViewVideoDetail=true;
			}
		}
	}

	return App
})
