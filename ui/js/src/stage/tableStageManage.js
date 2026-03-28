define(['js/src/stage/setStage.js','js/src/stage/editStage.js','js/src/stage/viewStage.js','js/src/plug/proDr.js', 'js/src/plug/proExport.js'], 
function(setStage,editStage,viewStage,prodr,pexport) {
	var App = {
		template: `<div class="qx_btvd_container" >
				<!--左侧模块-->
				<el-card class="box-card h100p" shadow="never">
					<div slot="header" class="clearfix">
						<ul class="qx_tablenav left">
							<li>
								<el-button class="qx_btn green fl" plain icon="el-icon-plus" size="mini" @click="handleAdd()" v-if="currentUser.menuPermits.stage>2">新增</el-button>
								<el-button class="qx_btn blue fl" plain icon="fa fa-mail-reply" size="mini" @click="dialogprodr = true" v-if="currentUser.menuPermits.stage>2"> 导入</el-button>
								<el-button class="qx_btn blue fl" plain icon="fa fa-share-square-o" size="mini" @click="dialogexport= true" v-if="currentUser.menuPermits.stage>1"> 导出</el-button>
								<el-button class="qx_btn blue fl" plain icon="el-icon-download" size="mini" @click="downloadTemplate" v-if="currentUser.menuPermits.stage>2"> 下载模板</el-button>
							</li>
						</ul>
						
						<div class="fr">
							<div class="selectClass fl">
								<el-select v-model="searchField" clearable>
									<el-option value="source" label="采购渠道" key="source" v-if="showFlag"></el-option>
									<el-option value="classify" label="道具类型" key="classify"></el-option>
									<el-option value="name" label="名称" key="name"></el-option>
									<el-option value="status" label="状态" key="status" v-if="showFlag"></el-option>
								</el-select>
							</div>
							<el-input class="fl w200 mr10" v-model.trim="inputsearch01" size="mini" placeholder="请输入搜索内容"  clearable></el-input>
							<el-button class="fl" type="primary" icon="el-icon-zoom-in" @click="searchList" size="mini">查询</el-button>
							<el-button class="search_btn" @click="toggleClass" size="mini">高级搜索栏 <i :class="toggelStyle"></i></el-button>
						</div>
						<prodr :dialogprodr="dialogprodr" @dialogprodrFun="dialogprodrFun" @dialogprodrClose="dialogprodr = false" :module="module" :company="currentUser.company"></prodr>
						<pexport :dialogexport="dialogexport" @dialogexportFun="dialogexportFun"  @dialogexportClose="dialogexport = false" :moduleName="'道具列表'">></pexport>
						<setStage :dialogSetStage="dialogSetStage" @dialogSetStageFun="dialogSetStage = false" @refresh="refresh"></setStage>
						<editStage :dialogEditStage="dialogEditStage" @dialogEditStageFun="dialogEditStage = false" @refresh="refresh" :editData="editData"></editStage>
						<viewStage :dialogViewStage="dialogViewStage" @dialogViewStageFun="dialogViewStage = false" :editData="editData" :importantFlag="importantFlag"></viewStage>
						
					</div>
					<div>
						<el-collapse-transition>
							<div v-show="show3" class="search_box">
								<el-form :inline="true" :model="formInline" class="demo-form-inline" label-width="100px">
								<el-form-item label="采购渠道" prop="source" v-if="showFlag">
									<el-select v-model="formInline.source" placeholder="请选择"  class="w220" clearable>
										<el-option v-for="item in sourceOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
									</el-select>
								</el-form-item>
								<el-form-item label="道具类型" prop="classify">
									<el-select v-model="formInline.classify" placeholder="请选择" class="w220" clearable @change="handleClassifyChange">
										<el-option v-for="item in classifyOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
									</el-select>
								</el-form-item>
								<el-form-item label="名称" prop="name">
									<el-select v-model="formInline.name" placeholder="请选择" class="w220" clearable>
										<el-option v-for="item in nameOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
									</el-select>
								</el-form-item>
								<el-form-item label="状态" v-if="showFlag">
									<el-select v-model="formInline.status" placeholder="请选择"  class="w220" clearable>
										<el-option v-for="item in statusOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
									</el-select>
								</el-form-item>
								<el-form-item>
									<el-button type="primary" @click="onSubmit" icon="el-icon-search" size="mini">搜索</el-button>
								</el-form-item>
								</el-form>
							</div>
						</el-collapse-transition>
					</div>
					<div class="qx_table_search" :class="{h_search02:show3}">
						<el-table :data="tableDataA" 
							v-loading="loading" :emptyText="emptyText" element-loading-spinner="el-icon-loading"
							border stripe height="100%" width="100%" tooltip-effect="dark"  @selection-change="handleSelectionChange" :cell-class-name="resetClass">
							<el-table-column label="操作"  width="120"   >
									<template slot-scope="scope">
										<el-tooltip effect="dark" content="编辑" placement="top-start" v-if="currentUser.menuPermits.stage>2">
											<el-button size="mini" type="warning" @click="handleEdit(scope.$index,scope.row)" icon="el-icon-edit"></el-button>
										</el-tooltip>
										<el-tooltip effect="dark" content="删除" placement="top-start" v-if="currentUser.menuPermits.stage==4">
											<el-popconfirm title="确定要删除所选内容吗？" @onConfirm="handleDelete(scope.row.id)">
												<el-button slot="reference" type="danger" size="mini" icon="el-icon-delete"></el-button>
											</el-popconfirm>
										</el-tooltip>
										<el-tooltip effect="dark" content="详情" placement="top-start" v-if="currentUser.menuPermits.stage>0">
											<el-button size="mini" type="warning" @click="handleView(scope.$index,scope.row)" icon="el-icon-view"></el-button>
										</el-tooltip>								
									</template>								
							</el-table-column>
							<el-table-column prop="sourceName" width="100" sortable label="采购渠道" :formatter="formatterProp" v-if="showFlag"></el-table-column>
							<el-table-column prop="classifyName"  sortable label="道具类型" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="name" sortable label="名称" :formatter="formatterProp">
								<template slot-scope="scope">
									<el-popover
									placement="right"
									title=""
									trigger="hover" v-if="scope.row.fileIds&&scope.row.fileIds.length>0">
									<img :src="scope.row.fileIds[0].path" style="width:500px;height:500px"/>
									<img slot="reference" style="width:10px;height:10px" :src="scope.row.fileIds[0].path" :alt="scope.row.name" >
									</el-popover>
									<span>{{scope.row.name}}</span>
								</template>
							</el-table-column>
							
							<el-table-column prop="price" width="130" sortable label="采购价格"  v-if="showFlag"></el-table-column>
							<el-table-column prop="applyPersonName"  sortable label="需求发起人" :formatter="formatterProp" v-if="showFlag"></el-table-column>
							<el-table-column prop="confirmPersonName" width="110" sortable label="责任人" :formatter="formatterProp" v-if="showFlag"></el-table-column>
							<el-table-column prop="inTime" sortable label="入库时间" :formatter="formatterProp" v-if="showFlag"></el-table-column>
							<el-table-column prop="address" sortable label="所在地" :formatter="formatterProp" v-if="showFlag"></el-table-column>
							<el-table-column prop="statusName" sortable label="状态" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="demo" sortable label="备注" :formatter="formatterProp" :show-overflow-tooltip="true"></el-table-column>							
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
		</div>`,
		components: {
			setStage,editStage,viewStage,prodr,pexport
		},
		data() {
			return {	
				inputsearch01: '', //搜索
				dialogexport: false, 
				dialogprodr: false, 
				dialogSetStage: false,
				dialogEditStage:false,
				dialogViewStage: false,
				tableDataA: [],				
				currentPage: 1, 
				currentPageSize:25,
				totalCount:0,
				multipleSelection: [], //多选数组
				searchField:'',
				editData:{},
				module:'stage',
				currentUser:{},
				show3: false, 
				formInline: { 
					source:'',
					classify:'',
					name:'',
					status:'',
				},
				loading:false,
				emptyText:'正在加载...',
				toggelStyle:'fa fa-angle-down',
				sourceOption:[],
				classifyOption:[],
				statusOption:[],
				nameOption:[],
				showFlag:false,
				importantFlag:"no",
			}
		},
		mounted() {
			this.columnDrop()
		},
		created(){
			this.currentUser=getCurrentUserInfo();
			this.showFlag=this.currentUser.menuPermits.stage>1;
			this.loadStageList(1,25,'','');
			this.loadSelectItems();
			this.importantFlag=this.currentUser.menuPermits.stage>1?'yes':'no';
		},
		methods: { 
			handleClassifyChange(val){
				this.formInline.name="";
				apiRequest("/dict/find/children?parentId="+val,{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.nameOption=response.data.data;
					}
				}).catch(error=>{
					console.log(error);
				})			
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
			onSubmit(){
				this.inputsearch01="";
				this.searchField="";
				this.loadStageList(1,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			loadSelectItems(){
				apiRequest("/stage/selectItems?company="+this.currentUser.company,{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.statusOption=response.data.data.statusOption;
						this.sourceOption=response.data.data.sourceOption;
						this.classifyOption=response.data.data.classifyOption;
					}
				}).catch(error=>{
					console.log(error);
				})				
			},
			resetForm(){
				this.formInline.name="";
				this.formInline.source="";
				this.formInline.classify="";
				if(this.showFlag){
					this.formInline.status="";
				}else{
					this.formInline.status="stage_status_1";
				}
				
			},	
			refresh(){
				this.inputsearch01="";
				this.resetForm();
				this.currentPage=1;
				this.loadStageList(this.currentPage,this.currentPageSize,"","");
			},
			searchList(){
				this.resetForm();
				this.loadStageList(1,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			loadStageList(pageIndex,pageSize,field,value){
				let opt={
					method:'post',
					data:JSON.stringify(this.formInline)
				};
				apiRequest("/stage/list?all="+this.showFlag+"&pageIndex="+pageIndex+"&pageSize="+pageSize+"&field="+field+"&value="+value,opt).then(response=>{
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
			formatterProp(row,column){
				return row[column.property]==null||row[column.property]==''?"--":row[column.property];
			},
			handleAdd(){
				this.dialogSetStage = true;
			},
			handleEdit(index, row) {
				console.log(index, row)
				this.dialogEditStage=true;
				this.editData=row;
			},
			handleView(index,row){
				this.dialogViewStage=true;
				this.editData=row;
			},
			handleDelete(id){
				let opt={
					method:'delete',
				};
				apiRequest("/stage/delete?id="+id,opt).then(response=>{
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
							this.loadStageList(page,this.currentPageSize,"","");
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
			handleSelectionChange(val) { //多选
				this.multipleSelection = val;
			},
			formatter(row, column) { //排序
				return row.name;
			},
			handleSizeChange(val) { //翻页:每页XX条
				this.currentPageSize=val;
				this.loadStageList(this.currentPage,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			handleCurrentChange(val) { //当前页:
				this.currentPage=val;
				this.loadStageList(this.currentPage,this.currentPageSize,this.searchField,this.inputsearch01);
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
					apiRequest("/stage/import",opt).then(response=>{	
						if(response.status=='200'){
							this.searchField="";
							this.inputsearch01="";
							this.loadStageList(1,this.currentPageSize,"","");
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
				let param={'fileName':fileName,'stage':this.formInline,'param':{field:this.searchField,value:this.inputsearch01}};
				let opt={
					method:'post',
					data: JSON.stringify(param),
					responseType:'blob',
					headers:{'Content-Type':'application/json'}
				};
				apiRequest("/stage/export",opt).then(response=>{	
					this.dialogexport = false;			
					let data=response.data;
					if(!data){
						return;
					}
					let blob = new Blob([data]);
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
				apiRequest("/stage/download",opt).then(response=>{
					let data=response.data;
					if(!data){
						return;
					}
					let blob = new Blob([data])
					let hrefLink = window.URL.createObjectURL(blob); //创建下载的链接
					if(window.navigator.msSaveBlob){
						try{
							window.navigator.msSaveBlob(blob,'道具导入模板.xlsx');
						}catch(e){
							console.log(e);
						}
					}else{					
						let de = document.createElement('a');
						de.href = hrefLink ;
						de.download = '道具导入模板.xlsx'; //下载后文件名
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
			resetClass(row){
				if (row.column.property === 'statusName') {
					if (row.row.statusName =='正常') {
						return 't_green'
					} else {
						return 't_red'
					}
				} else {
					return ''
				}
			},
		}
	}

	return App
})
