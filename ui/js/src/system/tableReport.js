define(['js/src/system/reportset.js','js/src/system/reportparam.js','js/src/system/reportview.js'], 
function(reportset,reportparam,reportview) {
	var App = {
		template: `<div class="qx_btvd_container" >
				<!--左侧模块-->
				<el-card class="box-card h100p" shadow="never">
					<div slot="header" class="clearfix">
						<ul class="qx_tablenav left">
							<li><el-button class="qx_btn green fl" plain icon="el-icon-plus" size="mini" @click="handleSetting">系数设置</el-button></li>
							<li><el-button class="qx_btn green fl" plain icon="fa fa-mail-reply" size="mini" @click="handleReport">统计</el-button>	</li>
						</ul>
					</div>

					<div class="qx_table_box" >
					<el-table :data="tableDataA"  v-loading="loading" :emptyText="emptyText" element-loading-spinner="el-icon-loading"
					 border stripe height="100%" width="100%" tooltip-effect="dark" :default-sort="{prop: 'date'}" @selection-change="handleSelectionChange" >
						<el-table-column label="操作"  width="120" fixed="left" :resizable="false">
							<template slot-scope="scope">
								<el-tooltip effect="dark" content="查看" placement="top-start" >
									<el-button size="mini" type="success" @click="handleView(scope.row)" icon="el-icon-document"></el-button>
								</el-tooltip>
								<el-tooltip effect="dark" content="下载" placement="top-start" >
									<el-button  type="warning" size="mini" icon="el-icon-download" @click="handleDownload(scope.row)"></el-button>
								</el-tooltip>
								<el-tooltip effect="dark" content="删除" placement="top-start" >
									<el-popconfirm title="确定要删除所选内容吗？" @onConfirm="handleDelete(scope.row.id)" >
										<el-button slot="reference" type="danger" size="mini" icon="el-icon-delete"></el-button>
									</el-popconfirm>
								</el-tooltip>
							</template>
						</el-table-column>
						<el-table-column prop="name" sortable label="报表名称" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
						<el-table-column prop="type"  sortable label="报表类型" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
						<el-table-column prop="timerange" sortable label="时间段" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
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
					<reportset :dialogReportset="dialogReportset" @dialogReportsetFun="dialogReportset = false"  ></reportset>
					<reportparam :dialogReportparam="dialogReportparam" @dialogReportparamFun="dialogReportparam=false" @refresh="refresh"></reportparam>
					<reportview :dialogReportview="dialogReportview" @dialogReportviewFun="dialogReportview = false" :editData="editData" ></reportview>
				</el-card>
			</div>
		</div>`,
		components: {
			reportset,reportparam,reportview
		},
		data() {
			return {				
				dialogReportset:false,
				dialogReportparam:false,
				dialogReportview :false,
				tableDataA: [],
				currentPage: 1,
				currentPageSize:25,
				totalCount:0,
				loading:false,
				emptyText:'正在加载...',
				editData:{}
			}
		},
		created(){
			this.loadHistory(1,this.currentPageSize);
		},
		methods: { 
			loadHistory(pageIndex,pageSize){
				let opt={
					method:'get',
				};
				apiRequest("/report/list?pageIndex="+pageIndex+"&pageSize="+pageSize,opt).then(response=>{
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
			handleSetting(){
				this.dialogReportset=true;
			},
			handleDownload(row){
				let opt={
					method:'post',
					responseType:'blob'
				};
				apiRequest("/report/download?id="+row.id,opt).then(response=>{
					let data=response.data;
					if(!data){
						return;
					}
					let blob = new Blob([data])
					let de = document.createElement('a');
					let hrefLink = window.URL.createObjectURL(blob); //创建下载的链接
					if(window.navigator.msSaveBlob){
						try{
							window.navigator.msSaveBlob(blob,row.name+'.xlsx');
						}catch(e){
							console.log(e);
						}
					}else{
						de.href = hrefLink ;
						de.download = row.name+'.xlsx'; //下载后文件名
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
						message: '下载报表文件失败！',
						position: 'bottom-right',
						type: 'error',
						duration: 2000
					});	
				})
			},
			handleView(row){
				this.dialogReportview=true;
				this.editData=row;
			},
			handleReport(){
				this.dialogReportparam=true;
			},
			handleDelete(id){
				let opt={
					method:'delete',
				};
				apiRequest("/report/delete?id="+id,opt).then(response=>{
					if(response.status=='200'){				
						this.$notify({
							title:'提示',
							dangerouslyUseHTMLString:true,
							message:'删除成功',
							postion:'bottom-right',
							type:'success',
							duration:2000
						})
						this.loadHistory(1,this.currentPageSize);
						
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
			formatterProp(row,column){
				return row[column.property]==null||row[column.property]==''?"--":row[column.property];
			},
			refresh(){
				this.loadHistory(this.currentPage,this.currentPageSize);
			},
			handleSelectionChange(val) { //多选
				this.multipleSelection = val;
			},
			handleSizeChange(val) { //翻页:每页XX条
				console.log(`每页 ${val} 条`);
				this.currentPageSize=val;
				this.loadHistory(1,this.currentPageSize);
			},
			handleCurrentChange(val) { //当前页:
				console.log(`当前页: ${val}`);
				this.currentPage=val;
				this.loadHistory(this.currentPage,this.currentPageSize);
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
