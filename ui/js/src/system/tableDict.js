define(['js/src/system/setDict.js','js/src/system/editDict.js'], 
function(setDict,editDict) {
	var App = {
		template: `<div class="qx_btvd_container" >
				<!--左侧模块-->
				<el-card class="box-card h100p" shadow="never">
					<div slot="header" class="clearfix">
						<ul class="qx_tablenav left">
							<li><el-button class="qx_btn green fl" plain icon="el-icon-plus" size="mini" @click="handleAdd()" v-if="currentUser.menuPermits.system>2">新增字典</el-button>	</li>
						</ul>
						<div class="fr">
							<div class="selectClass fl">
								<el-select v-model="searchField" clearable @change="handleSelectChange">
									<el-option value="dictType" label="字典类型" key="dictType"></el-option>
									<el-option value="dictVal" label="字典值" key="dictVal"></el-option>
								</el-select>
							</div>
							<el-input class="fl w200 mr10" v-model.trim="inputsearch01" size="mini" placeholder="请输入搜索内容" clearable></el-input>
							<el-button class="fl" type="primary" icon="el-icon-zoom-in" @click="search" size="mini">查询</el-button>
						</div>

					</div>

					<div class="qx_table_box">
						<el-table :data="tableDataA" 
						v-loading="loading" :emptyText="emptyText" element-loading-spinner="el-icon-loading"
						border stripe height="100%" width="100%" tooltip-effect="dark" :default-sort="{prop: 'date'}" @selection-change="handleSelectionChange" >
							<el-table-column label="操作"  width="100px" >
									<template slot-scope="scope">
										<el-tooltip effect="dark" content="编辑" placement="top-start" v-if="currentUser.menuPermits.system>2">
											<el-button size="mini" type="warning" @click="handleEdit(scope.$index,scope.row)" icon="el-icon-edit"></el-button>
										</el-tooltip>
										<el-tooltip effect="dark" content="删除" placement="top-start" v-if="currentUser.menuPermits.system==4">
											<el-popconfirm title="确定要删除所选内容吗？" @onConfirm="handleDelete(scope.row.id)" >
												<el-button slot="reference" type="danger" size="mini" icon="el-icon-delete"></el-button>
											</el-popconfirm>
										</el-tooltip>
									</template>								
							</el-table-column>
							<el-table-column prop="type" sortable label="字典类型" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="name" sortable label="字典值" :formatter="formatterProp" ></el-table-column>			
							<el-table-column prop="description" sortable label="描述" :formatter="formatterProp"></el-table-column>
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
					<setDict :dialogSetDict="dialogSetDict" @dialogSetDictFun="dialogSetDict = false"  @refresh="refresh" ></setDict>
					<editDict :dialogEditDict="dialogEditDict" @dialogEditDictFun="dialogEditDict = false"  @refresh="refresh" :editData="editData"></editDict>	
				
				</el-card>
			</div>
		</div>`,
		components: {
			setDict,editDict
		},
		data() {
			return {				
				dialogSetDict: false,
				dialogEditDict:false,
				tableDataA: [],		
				multipleSelection: [], //多选数组
				currentPage: 1, //翻页:当前页
				totalCount:0,
				currentPageSize:25,
				editData:{},
				currentUser:{},
				loading:false,
				emptyText:'正在加载...',
				inputsearch01:"",
				searchField:"",
			}
		},
		mounted() {
			this.columnDrop()
		},
		created(){
			this.currentUser=getCurrentUserInfo();
			this.loadDictList(this.currentPage,this.currentPageSize);
		},
		methods: { 
			handleSelectChange(){
			
			},
			refresh(){
				this.currentPage=1;
				this.loadDictList(this.currentPage,25);
			},
			search(){
				if(this.searchField!=''){
					this.loadDictList(1,this.currentPageSize);
				}
			
			},
			loadDictList(pageIndex,pageSize){
				this.loading=true;
				this.emptyText="正在加载...";
				let opt={
					method:'get',
					params:{
						"pageIndex":pageIndex,
						"pageSize":pageSize,
						"field":this.searchField,
						"value":this.inputsearch01
					}
				};
				apiRequest("/dict/list",opt).then(response=>{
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
				this.dialogSetDict = true;
			},
			handleEdit(index, row) {
				console.log(index, row)
				this.dialogEditDict=true;
				this.editData=row;
			},
			handleDelete(id){
				let opt={
					method:'delete',
				};
				apiRequest("/dict/delete?id="+id,opt).then(response=>{
					if(response.status=='200'){
						if(response.data.msg=='exist'){
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'当前值已被使用，请先删除关联数据再进行此操作！',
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
							this.loadDictList(page,this.currentPageSize);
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
			handleSelectionChange(val) { //多选
				this.multipleSelection = val;
			},
			formatter(row, column) { //排序
				return row.address;
			},
			formatterProp(row,column){
				return row[column.property]==null||row[column.property]==''?"--":row[column.property];
			},	
			handleSizeChange(val) { //翻页:每页XX条
				console.log(`每页 ${val} 条`);
				this.currentPageSize=val;
				this.loadDictList(1,val);
			},
			handleCurrentChange(val) { //当前页:
				console.log(`当前页: ${val}`);
				this.currentPage=val;
				this.loadDictList(val,this.currentPageSize);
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
