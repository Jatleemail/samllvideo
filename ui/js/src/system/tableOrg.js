define(['js/src/system/setOrg.js','js/src/system/editOrg.js'], function(setorg,editorg) {
	var App = {
		name:'分组管理',
		template: `<div class="qx_btvd_container" :class="{ qx_shrink: sh1}">
			<div class="qx_equipment">
			<!--左侧模块-->
			<el-card class="box-card h100p pr" shadow="never">
				<div class="qx_from_btn mt3">
					<ul class="qx_topnav clearfix">
						<li>
							<el-tooltip effect="dark" content="树形" placement="bottom">
								<el-button size="small" @click="open()"><i class="fa fa-angle-double-up" v-show="!opshow"></i><i class="fa fa-angle-double-down" v-show="opshow"></i></el-button>
							</el-tooltip>
						</li>
						<li>
							<el-tooltip effect="dark" content="刷新" placement="bottom">
								<el-button size="small"><i class="fa fa-refresh"></i></el-button>
							</el-tooltip>
						</li>
					</ul>
				</div>
				<div class="qx_left_nav">
					<div class="qx_searchform" suffix-icon="el-icon-search"></div>
					<div class="qx_tree_out">
					<el-tree v-if="openOrNot" :data="treeData" :props="defaultProps" node-key="label" ref="tree" 
					:default-expand-all="defaultExpand" default-expand-level="1"  :expand-on-click-node="false" :highlight-current='true' @node-click="handleNodeClick">
					   <span slot-scope="{ node, data }">
						   <i :class="data.icon"></i>
						   <span style="padding-left: 4px;">{{node.label}}</span>
					   </span>
				   </el-tree>
					</div>
				</div>
			</el-card>
			</div>
			<div class="qx_aram_block">
				<!--右侧列表内容-->
				<el-card class="box-card h100p" shadow="never">
					<div slot="header" class="clearfix pr">
						<el-tooltip effect="dark" content="左侧栏" placement="bottom">
							<el-button size="small" class="qx_shrink_btn" @click="qiehuan"> <i class="fa fa-angle-double-left" v-show="!tvshow"></i> <i class="fa fa-angle-double-right" v-show="tvshow"></i></el-button>
							<!--左右箭头切换-->
						</el-tooltip>
						<ul class="qx_tablenav left">
							<li>
								<el-button class="qx_btn green fl" plain icon="el-icon-plus" size="mini" @click="dialogSetmechanism = true" v-if="currentUser.menuPermits.system>2">新增</el-button>
								<el-popconfirm :title="'确定删除选中的['+ multipleSelection.length + ']条数据吗？'" @onConfirm="batchDelete" v-if="currentUser.menuPermits.system==4">
									<el-button slot="reference" class="qx_btn red fl" plain icon="el-icon-delete" :disabled='multipleSelection.length == 0' size="mini">删除</el-button>
								</el-popconfirm>
							</li>
						</ul>
						<setorg :dialogSetmechanism="dialogSetmechanism"  @dialogSetmechanismFun="dialogSetmechanism = false" @refresh="refresh"></setorg>
						<editorg :dialogEditmechanism="dialogEditmechanism"  @dialogEditmechanismFun="dialogEditmechanism = false" @refresh="refresh" :editData="editData"></editorg>
					</div>
					<div class="qx_table_box">
						<el-table :data="tableDataA" ref="departmentTable" :row-class-name="rowClassReset"
						v-loading="loading" :emptyText="emptyText" element-loading-spinner="el-icon-loading"
						border stripe height="100%" width="100%" tooltip-effect="dark" @selection-change="handleSelectionChange">
							<el-table-column type="selection" fixed="left" width="39" ></el-table-column>
							<el-table-column label="操作" width="120" fixed="left" :resizable="false">	
									<template slot-scope="scope">
										<el-tooltip effect="dark" content="编辑" placement="top-start" v-if="currentUser.menuPermits.system>2">
											<el-button size="mini" type="warning" @click="handleEdit(scope.row)" icon="el-icon-edit"></el-button>
										</el-tooltip>
										<el-tooltip effect="dark" content="删除" placement="top-start" v-if="currentUser.menuPermits.system==4">
											<el-popconfirm title="确定要删除所选内容吗？" @onConfirm="handleDelete(scope.row.id)">
												<el-button slot="reference" type="danger" size="mini" icon="el-icon-delete"></el-button>
											</el-popconfirm>
										</el-tooltip>
										<i class="el-icon-bottom icon_class"@click="moveDown(scope.$index,scope.row)"/>
										<i class="el-icon-top icon_class" @click="moveUp(scope.$index,scope.row)"/>
									</template>
							</el-table-column>
							<el-table-column type="index" :index="indexMethod" fixed="left" width="50" label="序号"></el-table-column>
							<el-table-column prop="name" sortable label="分组名称"  :formatter="formatterProp"></el-table-column>
							<el-table-column prop="companyName" sortable label="所属公司"  :formatter="formatterProp"></el-table-column>
						</el-table>
						<div class="qx_page_box">
							<el-tooltip effect="dark" content="刷新" placement="top-start">
								<el-button class="qx_Refresh" icon="el-icon-refresh" size="mini" @click='refresh'></el-button>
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
			setorg,editorg
		},
		data() {
			return {
				dialogSetmechanism: false, //新增
				dialogEditmechanism:false,
				dialogprodr: false, //导入
				dialogexport: false, //导出
				tableDataA: [],
				currentPage: 1, //翻页:当前页
				currentPageSize:25,
				totalCount:0,
				multipleSelection: [], //多选数组
				treeData: [],
				defaultProps: {
					id: 'id',
					children: 'children',
					label: 'name',
				},
				defaultExpand: true,
				openOrNot: true,
				sh1: false,
				tvshow: false,
				opshow: false,
				selectNode:{},
				editData:{},
				currentUser:{},
				loading:false,
				emptyText:'正在加载...',
			}
		},
		computed: {
			
		},
		created(){
			this.currentUser=getCurrentUserInfo();
			this.loadTree();
			this.loadOrgList(1,this.currentPageSize,"",0);	
		},
		watch: {
		},
		mounted() {
			this.columnDrop();
		},
		methods: { 
			// 上移
			moveUp(index, row) {
				var that = this
				// console.log('上移', index, row)
				if (index > 0) {
				  const upDate = that.tableDataA[index - 1]
				  that.tableDataA.splice(index - 1, 1)
				  that.tableDataA.splice(index, 0, upDate);
				  console.log("上移");
				  that.saveSort(that.tableDataA,index-1);
				} else {
				  alert('已经是第一条，不可上移')
				}
				
			},
			  // 下移
			moveDown(index, row) {
				var that = this
				// console.log('下移', index, row)
				if ((index + 1) === that.tableDataA.length) {
				  alert('已经是最后一条，不可下移')
				} else {
				  const downDate = that.tableDataA[index + 1]
				  that.tableDataA.splice(index + 1, 1)
				  that.tableDataA.splice(index, 0, downDate)
				  console.log("下移");
				  that.saveSort(that.tableDataA,index);
				}
			},
			saveSort(tableDataA,index){
				console.log(tableDataA,index);
				let opt={
					method:'get',
				};	
				apiRequest("/department/update/sort?id1="+tableDataA[index].id+"&sort1="+tableDataA[index+1].orderIndex+"&id2="+tableDataA[index+1].id+"&sort2="+tableDataA[index].orderIndex,opt).then(response=>{	

				}).catch(error=>{
					console.log(error);
				})
			},
			 //获取当前的行数
			 rowClassReset({row, rowIndex}) {
				//把每一行的索引放进row
				row.orderIndex = rowIndex;
			 },	
			formatterProp(row,column){
				return row[column.property]==null||row[column.property]==''?"--":row[column.property];
			},	
			refresh(){
				this.loadTree();
				this.currentPage=1;
				this.loadOrgList(1,this.currentPageSize,'',0);
			},
			loadTree(){
				let opt={
					method:'get',
				};				
				apiRequest("/department/tree/foruser",opt).then(response=>{	
					if(response.status=='200'){
						this.treeData=response.data.data;
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			loadOrgList(pageIndex,pageSize,id,level){
				this.loading=true;
				this.emptyText="正在加载...";
				let opt={
					method:'get',
				};	
				apiRequest("/department/list?id="+id+"&level="+level+"&pageIndex="+pageIndex+"&pageSize="+pageSize,opt).then(response=>{	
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
			handleEdit(row) {
				this.dialogEditmechanism=true;
				this.editData=row;
			},
			handleDelete(id){
				let opt={
					method:'delete',
				};
				apiRequest("/department/delete?id="+id,opt).then(response=>{
					if(response.status=='200'){
						if(response.data.msg=='exist'){
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'当前分组已被使用，请先删除关联数据再进行此操作！',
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
							this.loadTree();
							this.loadOrgList(1,this.currentPageSize,'',0);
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
			batchDelete(){
				let opt={
					method:'delete',
					data: JSON.stringify(this.multipleSelection),
					headers:{'Content-Type':'application/json'}
				};
				apiRequest("/department/batch/delete",opt).then(response=>{
					if(response.status=='200'){
						this.$notify({
							title:'提示',
							dangerouslyUseHTMLString:true,
							message: response.data.msg,
							postion:'bottom-right',
							type:'success',
							duration:2000
						})
						this.loadOrgList(1,this.currentPageSize,'',0);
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
				console.log(`每页 ${val} 条`);
				this.currentPageSize=val;
				if(this.selectNode&&this.selectNode.id){
					this.loadOrgList(this.currentPage,this.currentPageSize,this.selectNode.id,this.selectNode.level);
				}else{
					this.loadOrgList(this.currentPage,this.currentPageSize,"",0);
				}
			},
			handleCurrentChange(val) { //当前页:
				console.log(`当前页: ${val}`);
				this.currentPage=val;
				if(this.selectNode&&this.selectNode.id){
					this.loadOrgList(this.currentPage,this.currentPageSize,this.selectNode.id,this.selectNode.level);
				}else{
					this.loadOrgList(this.currentPage,this.currentPageSize,"",0);
				}
			},
			//行拖拽
			rowDrop(that) {
				 // 此时找到的元素是要拖拽元素的父容器
				 const tbody = document.querySelector('.el-table__body-wrapper tbody');
				 const _this = this;
				 const newList=[];
				 Sortable.create(tbody, {
					 // 指定父元素下可被拖拽的子元素
					 draggable: ".el-table__row",
					 onEnd({ newIndex, oldIndex }) {
						 const currRow = _this.tableDataA.splice(oldIndex, 1)[0];
						 _this.tableDataA.splice(newIndex, 0, currRow);
						 // 调用后台拖拽排序接口
						_this.getOrderList(that,oldIndex,newIndex, _this.tableDataA);
					
					 }
				 });

			},
			 // 拖拽排序接口
			async getOrderList(that,oldIndex, newIndex, oldList) {
				// 新数据集合
				const newList = []
				// 第一种情况 oldIndex < newIndex 1->3
				if (oldIndex < newIndex) {
				  for (let i = 0; i < oldList.length; i++) {
					// 超过移动下标范围的 数据(小于第一个下标或者大于最后一个下标) 直接赋值
					if (i < oldIndex || i > newIndex) {
					  newList[i] = oldList[i]
					} else {
					  // 当前下标 小于 最后一个下标时
					  if (i < newIndex) {
						// 取下标向后偏移1的数据
						newList[i] = oldList[i + 1]
						// 当前下标 等于 最后一个下标时
					  } else {
						// 取第一个下标的数据
						newList[i] = oldList[oldIndex]
					  }
					}
				  }
				  // 第二种情况 oldIndex > newIndex  3->1
				} else if (oldIndex > newIndex) {
				  for (let i = 0; i < oldList.length; i++) {
					// 超过移动下标范围的 数据(大于第一个下标或者小于最后一个下标) 直接赋值
					if (i > oldIndex || i < newIndex) {
					  newList[i] = oldList[i]
					} else {
					  // 当前下标 等于 最后一个下标时
					  if (i === newIndex) {
						// 取第一个下标的数据
						newList[i] = oldList[oldIndex]
						// 当前下标 大于 最后一个下标时
					  } else if (i > newIndex) {
						// 取下标向前偏移1的数据
						newList[i] = oldList[i - 1]
					  }
					}
				  }
				// 第三种情况    oldIndex = newIndex  1->1
				} else {
				  for (let i = 0; i < oldList.length; i++) {
					// 直接赋值
					newList[i] = oldList[i]
				  }
				}
				console.log(newList);
				return newList;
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
			handleNodeClick(data) { //树形控件方法
				console.log(data);
				this.selectNode=data;
				this.currentPage=1;
				this.loadOrgList(this.currentPage,this.currentPageSize,data.id,data.level);
			},
			qiehuan() { //隐藏树形
				this.sh1 = !this.sh1;
				console.log(this.tvshow);
				if (this.tvshow) {
					this.tvshow = false;
				} else {
					this.tvshow = true;
				}
			},
			open() {
				console.log(this.opshow);
				if (this.opshow) {
					this.opshow = false;
				} else {
					this.opshow = true;
				}
				this.defaultExpand = !this.defaultExpand
				this.openOrNot = false;
				setTimeout(() => {
					this.openOrNot = true;
				}, 10);
			},
			convertOption(arr){
				if (arr.length) {
					for (let i in arr) {
					  arr[i].label=arr[i].name;		
					  if (arr[i].children&&arr[i].children!=null&&arr[i].children.length>0) {
						this.convertOption(arr[i].children)
					  } else {
						delete arr[i].children;
					  }
					}
				}
			},
			indexMethod(index){
				return (this.currentPage - 1) * this.currentPageSize + index + 1;
			}
		}
	}

	return App
})
