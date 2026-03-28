define(['js/src/system/setRole.js', 'js/src/system/editRole.js','js/src/system/setRuser.js'], function(setRole,editRole, setRuser) {
	var App = {
		template: `<div class="qx_btvd_container">
			<el-card class="box-card h100p" shadow="never">
				<div slot="header" class="clearfix">
					<ul class="qx_tablenav left">
						<li>
							<el-button class="qx_btn green fl" plain icon="el-icon-plus" size="mini" @click="handleAdd" v-if="currentUser.menuPermits.system>2">新增</el-button>
							<el-popconfirm :title="'确定删除选中的['+ multipleSelection.length + ']条数据,确定要删除所选内容吗？'" @onConfirm="batchDelete" v-if="currentUser.menuPermits.system==4">
								<el-button slot="reference" class="qx_btn red fl" plain icon="el-icon-delete" :disabled='multipleSelection.length == 0' size="mini">删除</el-button>
							</el-popconfirm>
						</li>
					</ul>
				<!--	<div class="fr">
						<el-input class="fl w200 mr10" v-model="inputsearch01" size="mini" placeholder="请输入搜索内容"></el-input>
						<el-button class="fl" type="primary" icon="el-icon-zoom-in" size="mini">查询</el-button>
					</div>-->
					<setRole :dialogSetrole="dialogSetrole" @dialogSetroleFun="dialogSetrole = false" @refresh="refresh" ></setRole>
					<editRole :dialogEditrole="dialogEditrole" @dialogEditroleFun="dialogEditrole = false" :editData="editData" @refresh="refresh"></editRole>
				</div>
				<div class="qx_table_box">
					<el-table :data="tableDataA"
					v-loading="loading" :emptyText="emptyText" element-loading-spinner="el-icon-loading"
					border stripe height="100%" width="100%" tooltip-effect="dark" :default-sort="{prop: 'date'}" @selection-change="handleSelectionChange">
						<el-table-column type="selection" fixed="left" width="39" :selectable="resetClass"></el-table-column>
						<el-table-column label="操作" width="114" fixed="left" :resizable="false">
							
								<template slot-scope="scope">
									<el-tooltip effect="dark" content="编辑" placement="top-start" v-if="scope.row.id!='1'&&currentUser.menuPermits.system>2">
										<el-button size="mini" type="warning" @click="handleEdit(scope.row)" icon="el-icon-edit"></el-button>
									</el-tooltip>
									<el-tooltip effect="dark" content="删除" placement="top-start" v-if="scope.row.id!='1'&&currentUser.menuPermits.system==4">
										<el-popconfirm title="确定要删除所选内容吗？" @onConfirm="handleDelete(scope.row.id)">
											<el-button slot="reference" type="danger" size="mini" icon="el-icon-delete"></el-button>
										</el-popconfirm>
									</el-tooltip>
									<el-tooltip effect="dark" content="关联用户" placement="top-start" v-if="currentUser.menuPermits.system>2">
										<el-button size="mini" type="success" @click="handleRelation(scope.row)" icon="el-icon-user"></el-button>
									</el-tooltip>
								</template>
							
						</el-table-column>
						<el-table-column  prop="roleName" sortable label="角色名称" min-width="230" ></el-table-column>
						<el-table-column prop="remarks" sortable label="备注" min-width="230"></el-table-column>
						<el-table-column prop="userCount" sortable label="用户数" min-width="230"></el-table-column>	
					</el-table>
					<setRuser :dialogRelation="dialogRelation" @dialogRelationFun="dialogRelation = false" @refresh="refresh" :editData="editData"></setRuser>
					<div class="qx_page_box">
						<el-tooltip effect="dark" content="刷新" placement="top-start">
							<el-button class="qx_Refresh" icon="el-icon-refresh" size="mini" @click="refresh"></el-button>
						</el-tooltip>
						<el-pagination class="fr" @size-change="handleSizeChange" @current-change="handleCurrentChange" background
						 :current-page="currentPage" :page-sizes="[25,50,100,]" :page-size="currentPageSize" layout="total, sizes, prev, pager, next, jumper"
						 :total="totalCount">
						</el-pagination>
						<!--翻页：-->
					</div>
				</div>
			</el-card>
		</div>`,
		components: {
			setRole,
			editRole,
			setRuser
		},
		data() {
			return {			
				tableDataA: [],
				currentPage: 1, //翻页:当前页
				currentPageSize:25,
				totalCount:0,
				multipleSelection: [], //多选数组

				//新增
				dialogSetrole: false,
				dialogEditrole: false,
				editData:{},
				dialogRelation: false,
				currentUser:{},
				loading:false,
				emptyText:'正在加载...',
			}
		},
		created(){
			this.currentUser=getCurrentUserInfo();
			this.loadRoleList(1,25);
		},
	
		mounted() {
			this.columnDrop()
		},
		methods: { //方法
			resetClass(row){
				if(row.id=='1'){
					return false;
				}else {
					return true;
				}
			},
			refresh(){
				this.currentPage=1;
				this.loadRoleList(this.currentPage,this.currentPageSize);
			},
			loadRoleList(pageIndex,pageSize){
				this.loading=true;
				this.emptyText="正在加载...";
				let opt={
					method:'get',
				};	
				apiRequest("/role/list?pageIndex="+pageIndex+"&pageSize="+pageSize,opt).then(response=>{	
					if(response.status=='200'){
						this.loading=false;
						this.tableDataA=response.data.data.list;
						this.totalCount=response.data.data.totalCount;
						if(this.totalCount==0){
							this.emptyText='暂无数据';
						}
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			handleAdd(){
				this.dialogSetrole=true;			
			},
			handleEdit(row) {
				this.dialogEditrole=true;
				this.editData=row;
			},
			handleRelation(row){
				this.dialogRelation = true;
				this.editData=row;
			},
			handleDelete(id){
				let opt={
					method:'delete',
				};
				apiRequest("/role/delete?id="+id,opt).then(response=>{
					if(response.status=='200'){
						if(response.data.data=='exist'){
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'当前角色已被关联，请先删除关联用户再进行此操作！',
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
							this.loadRoleList(page,this.currentPageSize);
						}
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			batchDelete(){
				let opt={
					method:'delete',
					data: JSON.stringify(this.multipleSelection),
					headers:{'Content-Type':'application/json'}
				};
				apiRequest("/role/batch/delete",opt).then(response=>{
					if(response.status=='200'){
						if(response.data.msg=='exist'){
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'所选角色'+response.data.data+'已被用户关联，请先删除关联用户再进行此操作！',
								postion:'bottom-right',
								type:'warning',
								duration:2000
							})
						}else{						
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message: "删除成功",
								postion:'bottom-right',
								type:'success',
								duration:2000
							})
							this.loadRoleList(1,this.currentPageSize);
						}
					}
				}).catch(error=>{
					console.log(error);
				})	
			},
			handleSelectionChange(val) { //多选
				this.multipleSelection = val;
			},
			formatter(row, column) { //排序
				return row.roleName;
			},
			formatterProp(row,column){
				return row[column.property]==null||row[column.property]==''?"--":row[column.property];
			},	
			handleSizeChange(val) { //翻页:每页XX条
				console.log(`每页 ${val} 条`);
				this.currentPageSize=val;
				this.loadRoleList(1,this.currentPageSize);
			},
			handleCurrentChange(val) { //当前页:
				console.log(`当前页: ${val}`);
				this.currentPage=val;
				this.loadRoleList(this.currentPage,this.currentPageSize);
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
			}
		}
	}

	return App
})
