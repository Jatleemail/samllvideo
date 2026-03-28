define(['js/src/customer/setCustomer.js','js/src/customer/editCustomer.js','js/src/plug/proDr.js', 'js/src/plug/proExport.js'],
 function(setCustomer,editCustomer,prodr,pexport) {
	var App = {
		props:['nowtime'],
		template: `<div class="qx_btvd_container" >
				<!--左侧模块-->
				<el-card class="box-card h100p" shadow="never">
				<div slot="header" class="clearfix">
					<ul class="qx_tablenav left">
						<li>
							<el-button class="qx_btn green fl" plain icon="el-icon-plus" size="mini" @click="handleAdd()" v-if="currentUser.menuPermits.customer>2">新增</el-button>
							<el-button class="qx_btn blue fl" plain icon="fa fa-mail-reply" size="mini" @click="dialogprodr = true"" v-if="currentUser.menuPermits.customer>2"> 导入</el-button>
							<el-button class="qx_btn blue fl" plain icon="fa fa-share-square-o" size="mini" @click="dialogexport= true" v-if="currentUser.menuPermits.customer>0"> 导出</el-button>
							<el-button class="qx_btn blue fl" plain icon="el-icon-download" size="mini" @click="downloadTemplate" v-if="currentUser.menuPermits.customer>2"> 下载模板</el-button>
						</li>
					</ul>
					<div class="fr">
						<el-input class="fl w200 mr10" v-model.trim="inputsearch01" size="mini" placeholder="请输入简称/全称搜索" clearable></el-input>
						<el-button class="fl" type="primary" icon="el-icon-zoom-in" @click="search"size="mini">查询</el-button>
					</div>
					<prodr :dialogprodr="dialogprodr" @dialogprodrFun="dialogprodrFun" @dialogprodrClose="dialogprodr = false" :module="module" :company="currentUser.company"></prodr>
					<pexport :dialogexport="dialogexport" @dialogexportFun="dialogexportFun"  @dialogexportClose="dialogexport = false" :moduleName="'客户列表'"></pexport>
					<setCustomer :dialogSetCustomer="dialogSetCustomer" @dialogSetCustomerFun="dialogSetCustomer = false" @refresh="refresh"></setCustomer>
					<editCustomer :dialogEditCustomer="dialogEditCustomer" @dialogEditCustomerFun="dialogEditCustomer = false" @refresh="refresh" :editData="editData" :saleGroupOption="saleGroupOption" ></editCustomer>
				</div>

					<div class="qx_table_box">
						<el-table :data="tableDataA" 
						v-loading="loading" :emptyText="emptyText" element-loading-spinner="el-icon-loading"
						border stripe height="100%" width="100%" tooltip-effect="dark" :default-sort="{prop: 'simpleName'}" @selection-change="handleSelectionChange" >
							<el-table-column label="操作"  fixed="left" :resizable="false" width="100px">
								<template slot-scope="scope">
									<el-tooltip effect="dark" content="编辑" placement="top-start" v-if="currentUser.menuPermits.customer>2">
										<el-button size="mini" type="warning" @click="handleEdit(scope.row)" icon="el-icon-edit"></el-button>
									</el-tooltip>
									<el-tooltip effect="dark" content="删除" placement="top-start" v-if="currentUser.menuPermits.customer==4">
										<el-popconfirm title="确定要删除所选内容吗？" @onConfirm="handleDelete(scope.row.id)">
											<el-button slot="reference" type="danger" size="mini" icon="el-icon-delete"></el-button>
										</el-popconfirm>
									</el-tooltip>
								</template>			
							</el-table-column>
							<el-table-column prop="code" sortable label="客户唯一编码" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="ownerPropName" sortable label="客户属性" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="secondName" sortable label="二代简称" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>		
							<el-table-column prop="simpleNameName" sortable label="客户简称" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="wholeNameName" sortable label="客户全称" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="subjectName" sortable label="推广主体" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="typeName" sortable label="收款主体" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="saleGroupName" sortable label="所属销售组" :show-overflow-tooltip="true" :formatter="formatterProp" ></el-table-column>
						</el-table-column>
						</el-table>
						<div class="qx_page_box">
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
			setCustomer,editCustomer,prodr,pexport
		},
		data() {
			return {
				inputsearch01: '', //搜索
				dialogexport: false, 
				dialogprodr: false, 
				dialogSetCustomer: false,
				dialogEditCustomer:false,
				tableDataA: [],
				currentPage: 1, //翻页:当前页
				currentPageSize: 25,
				totalCount:0,
				multipleSelection: [], //多选数组
				editData:[],
				module:'customer',
				currentUser:{},
				loading:false,
				emptyText:'正在加载...',
				saleGroupOption:[],
				// salePersonOption:[],
				// userOption:[],
			}
		},
		mounted() {
			this.columnDrop()
		},
		created(){
			this.currentUser=getCurrentUserInfo();
			this.loadCustomerList(1,25,"");
		},
		methods: { 
			loadSelectItems(saleGroupId){
				let opt={
					method:'get',
				};
				apiRequest("/customer/selectItems?company="+this.currentUser.company,opt).then(response=>{
					if(response.status=='200'){
						this.saleGroupOption=response.data.data.saleGroupOption;
						// this.userOption=response.data.data.userOption;
						// this.salePersonOption=this.userOption[saleGroupId];
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			changePersonProp(row,column){
				return row.salePersonName=='[]'?'--':row.salePersonName;
			},
			formatterProp(row,column){
				return row[column.property]==null||row[column.property]==''?"--":row[column.property];
			},
			search(){
				this.loadCustomerList(1,this.currentPageSize,this.inputsearch01);
			},
			refresh(){
				this.inputsearch01="";
				this.currentPage=1;
				this.loadCustomerList(this.currentPage,this.currentPageSize,this.inputsearch01);
			},
			loadCustomerList(pageIndex,pageSize,condition){
				this.loading=true;
				this.emptyText="正在加载...";
				let opt={
					method:'get',
					params:{
						"pageIndex":pageIndex,
						"pageSize":pageSize,
						"condition":condition,
						"departId": this.currentUser.customerPermits.indexOf(1)!=-1&&this.currentUser.customerPermits.indexOf(2)==-1? this.currentUser.department:""
					}
				};
				apiRequest("/customer/list",opt).then(response=>{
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
			handleDelete(id){
				let opt={
					method:'delete',
				};
				apiRequest("/customer/delete?id="+id,opt).then(response=>{
					if(response.status=='200'){
						if(response.data.msg=='exist'){
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'当前客户已被关联，请先删除关联数据再进行此操作！',
								postion:'bottom-right',
								type:'warning',
								duration:2000
							})
						}else{
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'删除成功',
								postion:'bottom-right',
								type:'success',
								duration:2000
							})
							this.loadCustomerList(1,this.currentPageSize,this.inputsearch01);
						}
						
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
			handleAdd(){
				this.dialogSetCustomer = true;
			},
			handleEdit(row) {
				this.dialogEditCustomer=true;
				this.editData=row;
				this.loadSelectItems(row.saleGroupId);
			},
			handleSelectionChange(val) { //多选
				this.multipleSelection = val;
			},
			formatter(row, column) { //排序
				return row.simpleName;
			},
			handleSizeChange(val) { //翻页:每页XX条
				this.currentPageSize=val;
				this.loadCustomerList(1,this.currentPageSize,this.inputsearch01);
			},
			handleCurrentChange(val) { //当前页:
				this.currentPage=val;
				this.loadCustomerList(val,this.currentPageSize,this.inputsearch01);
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
					apiRequest("/customer/import",opt).then(response=>{	
						if(response.status=='200'){
							this.inputsearch01="";
							this.loadCustomerList(1,this.currentPageSize,"");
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
				let param={'fileName':fileName,'fields':selectFields};
				let opt={
					method:'post',
					data: JSON.stringify(param),
					responseType:'blob',
					headers:{'Content-Type':'application/json'}
				};
				var departId= this.currentUser.menuPermits.customer==1? this.currentUser.department:""
				apiRequest("/customer/export?departId="+departId,opt).then(response=>{	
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
				apiRequest("/customer/download",opt).then(response=>{
					let data=response.data;
					if(!data){
						return;
					}
					let blob = new Blob([data])
					let de = document.createElement('a');
					let hrefLink = window.URL.createObjectURL(blob); //创建下载的链接
					if(window.navigator.msSaveBlob){
						try{
							window.navigator.msSaveBlob(blob,'客户导入模板.xlsx');
						}catch(e){
							console.log(e);
						}
					}else{
						de.href = hrefLink ;
						de.download = '客户导入模板.xlsx'; //下载后文件名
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
		}
	}

	return App
})
