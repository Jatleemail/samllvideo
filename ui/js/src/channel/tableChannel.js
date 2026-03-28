define(['js/src/channel/setChannel.js','js/src/channel/editChannel.js','js/src/channel/viewChannel.js','js/src/plug/proDr.js', 'js/src/plug/proExport.js'], 
function(setChannel,editChannel,viewChannel,prodr,pexport) {
	var App = {
		template: `<div class="qx_btvd_container" >
				<!--左侧模块-->
				<el-card class="box-card h100p" shadow="never">
				<div slot="header" class="clearfix">
					<ul class="qx_tablenav left">
					<li>
						<el-button class="qx_btn green fl" plain icon="el-icon-plus" size="mini" @click="handleAdd()" v-if="currentUser.menuPermits.channel>2">新增</el-button>
						<el-button class="qx_btn blue fl" plain icon="fa fa-mail-reply" size="mini" @click="dialogprodr = true"" v-if="currentUser.menuPermits.channel>2"> 导入</el-button>
						<el-button class="qx_btn blue fl" plain icon="fa fa-share-square-o" size="mini" @click="dialogexport= true"" v-if="currentUser.menuPermits.channel>1"> 导出</el-button>
						<el-button class="qx_btn blue fl" plain icon="el-icon-download" size="mini" @click="downloadTemplate" v-if="currentUser.menuPermits.channel>2"> 下载模板</el-button>
					</li>
					</ul>
					<div class="fr">
						<el-input class="fl w200 mr10" v-model.trim="inputsearch01" size="mini" placeholder="根据媒体名称搜索" clearable></el-input>
						<el-button class="fl" type="primary" icon="el-icon-zoom-in" @click="searchOperate"size="mini">查询</el-button>
					</div>
				</div>

					<div class="qx_table_box">
						<el-table :data="tableDataA" 
						v-loading="loading" :emptyText="emptyText" element-loading-spinner="el-icon-loading"
						border stripe height="100%" width="100%" tooltip-effect="dark" :default-sort="{prop: 'date'}" @selection-change="handleSelectionChange" >
							<el-table-column label="操作"  width="120px" >
									<template slot-scope="scope">
										<el-tooltip effect="dark" content="编辑" placement="top-start" v-if="currentUser.menuPermits.channel>2">
											<el-button size="mini" type="warning" @click="handleEdit(scope.$index,scope.row)" icon="el-icon-edit"></el-button>
										</el-tooltip>
										<el-tooltip effect="dark" content="删除" placement="top-start" v-if="currentUser.menuPermits.channel==4">
											<el-popconfirm title="确定要删除所选内容吗？" @onConfirm="handleDelete(scope.row.id)" >
												<el-button slot="reference" type="danger" size="mini" icon="el-icon-delete"></el-button>
											</el-popconfirm>
										</el-tooltip>
										<el-tooltip effect="dark" content="详情" placement="top-start" v-if="currentUser.menuPermits.channel>1">
											<el-button size="mini" type="warning" @click="handleView(scope.$index,scope.row)" icon="el-icon-view"></el-button>
										</el-tooltip>
									</template>
								
							</el-table-column>
							<el-table-column prop="mediaName" sortable label="媒体简称" min-width="230" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="lineName" sortable label="媒体采购产品" min-width="230" :formatter="formatterProp"></el-table-column>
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
					<setChannel :dialogSetChannel="dialogSetChannel" @dialogSetChannelFun="dialogSetChannel = false" @refresh="refresh" ></setChannel>
					<editChannel :dialogEditChannel="dialogEditChannel" @dialogEditChannelFun="dialogEditChannel = false" @refresh="refresh" :editData="editData"></editChannel>
					<viewChannel :dialogViewChannel="dialogViewChannel" @dialogViewChannelFun="dialogViewChannel = false" :editData="editData"></viewChannel>
					<prodr :dialogprodr="dialogprodr" @dialogprodrFun="dialogprodrFun" @dialogprodrClose="dialogprodr = false" :module="module"></prodr>
					<pexport :dialogexport="dialogexport" @dialogexportFun="dialogexportFun"  @dialogexportClose="dialogexport = false" :moduleName="'渠道列表'"></pexport>
					
					</el-card>
			</div>
		</div>`,
		components: {
			setChannel,editChannel,viewChannel,prodr,pexport
		},
		data() {
			return {				
				inputsearch01: '', //搜索			
				dialogexport: false, 
				dialogprodr: false, 
				dialogSetChannel: false,
				dialogEditChannel:false,
				dialogViewChannel:false,
				tableDataA: [],
				totalCount:0,
				currentPageSize:25,
				currentPage: 1, //翻页:当前页
				multipleSelection: [], //多选数组
				editData:{},
				module:'channel',
				currentUser:{},
				loading:false,
				emptyText:'正在加载...',
			}
		},
		mounted() {
			this.columnDrop()
		},
		created(){
			this.currentUser=getCurrentUserInfo();
			this.inputsearch01='';
			this.loadChannelList(1,25);			
		},
		methods: { 
			formatterProp(row,column){
				return row[column.property]==null||row[column.property]==''?"--":row[column.property];
			},	
			refresh(){
				this.inputsearch01="";
				this.currentPage=1;
				this.loadChannelList(this.currentPage,this.currentPageSize);
			},
			searchOperate(){
				this.loadChannelList(1,this.currentPageSize);
			},
			loadChannelList(pageIndex,pageSize){
				this.loading=true;
				this.emptyText="正在加载...";
				let opt={
					method:'get',
					params:{
						"pageIndex":pageIndex,
						"pageSize":pageSize,
						"name":this.inputsearch01
					}
				};
				apiRequest("/channel/list",opt).then(response=>{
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
				apiRequest("/channel/delete?id="+id,opt).then(response=>{
					if(response.status=='200'){
						if(response.data.msg=='exist'){
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'当前渠道已被关联，请先删除关联数据再进行此操作！',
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
							let page=this.currentPage;
							if(this.totalCount-1==(page-1)*this.currentPageSize){
								page=page-1;
							}
							page=page==0?1:page;
							this.loadChannelList(page,this.currentPageSize);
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
				this.dialogSetChannel = true;				
			},
			handleEdit(index, row) {
				console.log(index, row)
				this.dialogEditChannel=true;
				this.editData=row;
			},
			handleView(index,row){
				console.log(index, row)
				this.dialogViewChannel=true;
				this.editData=row;
			},
			downloadTemplate(){
				let opt={
					method:'post',
					responseType:'blob'
				};
				apiRequest("/channel/download",opt).then(response=>{
					let data=response.data;
					if(!data){
						return;
					}
					let blob = new Blob([data])
					let hrefLink = window.URL.createObjectURL(blob); //创建下载的链接
					if(window.navigator.msSaveBlob){
						try{
							window.navigator.msSaveBlob(blob,'渠道导入模板.xlsx');
						}catch(e){
							console.log(e);
						}
					}else{
						let de = document.createElement('a');
						de.href = hrefLink ;
						de.download = '渠道导入模板.xlsx'; //下载后文件名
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
			formatter(row, column) { //排序
				return row.name;
			},
			handleSizeChange(val) { //翻页:每页XX条
				console.log(`每页 ${val} 条`);
				this.currentPageSize=val;
				this.loadChannelList(this.currentPage,this.currentPageSize);
			},
			handleCurrentChange(val) { //当前页:
				console.log(`当前页: ${val}`);
				this.currentPage=val;
				this.loadChannelList(this.currentPage,this.currentPageSize);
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
					apiRequest("/channel/import",opt).then(response=>{	
						if(response.status=='200'){
							this.inputsearch01="";
							this.loadChannelList(1,this.currentPageSize);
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
				apiRequest("/channel/export",opt).then(response=>{	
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
