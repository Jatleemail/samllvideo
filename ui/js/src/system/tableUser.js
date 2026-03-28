define(['js/src/plug/proDr.js', 'js/src/plug/proExport.js', 'js/src/system/setUser.js', 'js/src/system/viewUser.js','js/src/system/editUser.js'], function(prodr, pexport, setuser, viewuser,edituser) {
	var App = {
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
						</ul>
					</div>
					<div class="qx_left_nav">
						<div class="qx_searchform" suffix-icon="el-icon-search"></div>
						<div class="qx_tree_out">
							<el-tree v-if="openOrNot" :data="treeData" :props="defaultProps"  node-key="label" ref="tree" 
							 :default-expand-all="defaultExpand"   :expand-on-click-node="false" :highlight-current='true' @node-click="handleNodeClick">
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
								<el-button class="qx_btn green fl" plain icon="el-icon-plus" size="mini" @click="handleAdd" v-if="currentUser.menuPermits.system>2">新增</el-button>
								<el-popconfirm :title="'确定删除选中的['+ multipleSelection.length + ']条数据吗？'" @onConfirm="batchDelete" v-if="currentUser.menuPermits.system==4">
									<el-button slot="reference" class="qx_btn red fl" plain icon="el-icon-delete" :disabled='multipleSelection.length == 0' size="mini">删除</el-button>
								</el-popconfirm>
							</li>
							<li>
								<el-popconfirm :title="'确定启动选中的['+ multipleSelection.length + ']条数据内容吗？'" @onConfirm="batchUpdate(1)" v-if="currentUser.menuPermits.system>2">
									<el-button slot="reference" class="qx_btn green fl" plain icon="el-icon-video-play" size="mini" :disabled='multipleSelection.length == 0'>启动</el-button>
								</el-popconfirm>
								<el-popconfirm :title="'确定禁用选中的['+ multipleSelection.length + ']条数据内容吗？'" @onConfirm="batchUpdate(0)" v-if="currentUser.menuPermits.system>2">
									<el-button slot="reference" class="qx_btn red fl" plain icon="el-icon-video-pause" size="mini" :disabled='multipleSelection.length == 0'>禁用</el-button>
								</el-popconfirm>
							</li>							
							<li>
								<el-button class="qx_btn blue fl" plain icon="fa fa-mail-reply" size="mini" @click="dialogprodr = true" v-if="currentUser.menuPermits.system>2"> 导入</el-button>
								<el-button class="qx_btn blue fl" plain icon="fa fa-share-square-o" size="mini" @click="dialogexport= true" v-if="currentUser.menuPermits.system>1"> 导出</el-button>
								<el-button class="qx_btn blue fl" plain icon="el-icon-download" size="mini" @click="downloadTemplate" v-if="currentUser.menuPermits.system>2"> 下载模板</el-button>
							</li>
						</ul>
						<div class="fr">
							<el-input class="fl w220 mr10" v-model.trim="inputsearch01" size="mini" placeholder="按姓名、登录名模糊搜索" clearable></el-input>
							<el-button class="fl" type="primary" icon="el-icon-zoom-in" @click="searchOperate"size="mini">查询</el-button>
						</div>
					</div>
					<setuser :dialogSetuser="dialogSetuser" @dialogSetuserFun="dialogSetuser = false"  @refresh="refresh" :treeOption="treeOption" :selectNode="selectNode"></setuser>
					<viewuser :dialogViewUser="dialogViewUser" @dialogViewUserFun="dialogViewUser = false" :editData="editData"></viewuser>
					<edituser :dialogEdituser="dialogEdituser" @dialogEdituserFun="dialogEdituser = false"  @refresh="refresh" :treeOption="treeOption" :editData="editData"></edituser>
					<prodr :dialogprodr="dialogprodr" @dialogprodrFun="dialogprodrFun" @dialogprodrClose="dialogprodr = false" :module="module"></prodr>
					<pexport :dialogexport="dialogexport" @dialogexportFun="dialogexportFun"  @dialogexportClose="dialogexport = false" :moduleName="'用户列表'"></pexport>
										
					<div class="qx_table_box">
						<el-table :data="tableDataA" 
						v-loading="loading" :emptyText="emptyText" element-loading-spinner="el-icon-loading"
						border stripe height="100%" width="100%" tooltip-effect="dark" :default-sort="{prop: 'username'}" @selection-change="handleSelectionChange" :cell-class-name="restartChange">
							<el-table-column type="selection" fixed="left" width="39" :selectable="resetClass"></el-table-column>
							<el-table-column label="操作" width="148" fixed="left" :resizable="false">			
									<template slot-scope="scope">
										<el-tooltip effect="dark" content="编辑" placement="top-start" v-if="currentUser.menuPermits.system>2">
											<el-button size="mini" type="warning" @click="handleEdit(scope.row)" icon="el-icon-edit"></el-button>
										</el-tooltip>
										<el-tooltip effect="dark" content="删除" placement="top-start" v-if="currentUser.menuPermits.system==4" >
											<el-popconfirm title="确定要删除所选内容吗？" @onConfirm="handleDelete(scope.row.id)">
												<el-button slot="reference" type="danger" size="mini" icon="el-icon-delete"></el-button>
											</el-popconfirm>
										</el-tooltip>
										<el-tooltip effect="dark" content="查看" placement="top-start" v-if="currentUser.menuPermits.system>1">
											<el-button size="mini" type="success" @click="handleView(scope.row)" icon="el-icon-document"></el-button>
										</el-tooltip>
										<el-tooltip class="item" effect="dark" content="禁用" placement="top-start" v-if="currentUser.menuPermits.system>2">
											<el-button size="mini" type="danger" v-show="scope.row.status === 1" @click='restart(scope.row.id,0)'
											 icon="el-icon-video-play"></el-button>
										</el-tooltip>
										<el-tooltip class="item" effect="dark" content="启用" placement="top-start" v-if="currentUser.menuPermits.system>2">
											<el-button size="mini" type="success" v-show="scope.row.status == 0" @click='restart(scope.row.id,1)'
											 icon="el-icon-video-pause"></el-button>
										</el-tooltip>
									</template>
							</el-table-column>
							<el-table-column type="index" fixed="left" width="50" label="序号"></el-table-column>
							<el-table-column prop="username" sortable label="用戶名" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="name" sortable label="姓名" :formatter="formatterProp"></el-table-column>	
							<el-table-column prop="simpleName" sortable label="简称" :show-overflow-tooltip="true"  :formatter="formatterProp"></el-table-column>	
							<el-table-column prop="statusName" sortable label="状态" :formatter="formatterProp"></el-table-column>							
							<el-table-column prop="departmentName" sortable label="所属分组"  :formatter="formatterProp"></el-table-column>
							<el-table-column prop="classifyName" sortable label="职能"  :formatter="formatterProp"></el-table-column>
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
			prodr,
			pexport,
			setuser,
			viewuser,
			edituser
		},
		data() {
			return {
				dialogViewUser:false,//查看用户
				visibleDel: false, //批量删除
				dialogprodr: false, //导入
				dialogexport: false, //导出
				dialogSetuser:false,//新增
				dialogEdituser:false,
				tableDataA: [],
				currentPage: 1, //翻页:当前页
				currentPageSize:25,
				totalCount:0,
				editData:[],
				multipleSelection: [], //多选数组

				//新增
				treeData: [],
				treeOption:[],
				selectNode:{},
				defaultProps: {
					id: 'id',
					children: 'children',
					label: 'label',
				},
				defaultExpand: true,
				openOrNot: true,
				sh1: false,
				tvshow: false,
				opshow: false,
				module: 'user',
				currentUser:{},
				loading:false,
				emptyText:'正在加载...',
				inputsearch01:'',
			}
		},
		mounted() {
			//行拖拽放弃
			this.columnDrop()
		},
		created(){
			this.currentUser=getCurrentUserInfo();
			this.inputsearch01='';
			this.loadTree();
			this.loadUserList(1,this.currentPageSize,"",0);
		},
		methods: { //方法
			searchOperate(){
				this.selectNode.id='';
				this.selectNode.level=0;
				this.loadUserList(1,this.currentPageSize,"",0);
			},
			showFlag(row,column){
				if(row['username']=='admin'){
					return false;
				}else{
					return true;
				}
			},
			refresh(){
				this.loadTree();
				this.currentPage=1;
				if(this.selectNode.id&&this.selectNode.id!=''){
					this.loadUserList(1,this.currentPageSize,this.selectNode.id,this.selectNode.level);	
				}else{
					this.loadUserList(1,this.currentPageSize,"",0);	
				}
				
			},
			loadTree(){
				let opt={
					method:'get',
				};				
				apiRequest("/department/tree/foruser",opt).then(response=>{	
					if(response.status=='200'){
						this.treeData=response.data.data;
						this.treeOption=this.treeData;
						this.convertOption(this.treeOption);
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			formatterProp(row,column){
				return row[column.property]==null||row[column.property]==''?"--":row[column.property];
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
			loadUserList(pageIndex,pageSize,parentId,level){
				this.loading=true;
				this.emptyText="正在加载...";
				let opt={
					method:'get',
				};	
				apiRequest("/user/list?condition="+this.inputsearch01+"&parentId="+parentId+"&level="+level+"&pageIndex="+pageIndex+"&pageSize="+pageSize,opt).then(response=>{	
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
				this.dialogSetuser = true;
			},
			handleEdit(row) {
				this.dialogEdituser=true;
				this.editData=row;
			},
			handleView(row){
				this.dialogViewUser=true;
				this.editData=row;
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
				this.currentPage=1;
				if(this.selectNode&&this.selectNode.id){
					this.loadUserList(1,val,this.selectNode.id,this.selectNode.level);
				}else{
					this.loadUserList(1,val,"",0);
				}
				
			},
			handleCurrentChange(val) { //当前页:
				console.log(`当前页: ${val}`);
				this.currentPage=val;
				if(this.selectNode&&this.selectNode.id){
					this.loadUserList(val,this.currentPageSize,this.selectNode.id,this.selectNode.level);
				}else{
					this.loadUserList(val,this.currentPageSize,"",0);
				}
				
			},
			batchDelete(){
				let opt={
					method:'delete',
					data: JSON.stringify(this.multipleSelection),
					headers:{'Content-Type':'application/json'}
				};
				apiRequest("/user/batch/delete",opt).then(response=>{
					if(response.status=='200'){
						this.$notify({
							title:'提示',
							dangerouslyUseHTMLString:true,
							message: response.data.msg,
							postion:'bottom-right',
							type:'success',
							duration:2000
						})
						this.loadUserList(1,this.currentPageSize,"",0);
					}
				}).catch(error=>{
					console.log(error);
				})				
			},
			batchUpdate(status){
				let opt={
					method:'post',
					data: JSON.stringify(this.multipleSelection),
					headers:{'Content-Type':'application/json'}
				};
				apiRequest("/user/batch/update?status="+status,opt).then(response=>{
					if(response.status=='200'){
						this.$notify({
							title:'提示',
							dangerouslyUseHTMLString:true,
							message: "操作成功！",
							postion:'bottom-right',
							type:'success',
							duration:2000
						})
						if(this.selectNode.id){
							this.loadUserList(this.currentPage,this.currentPageSize,this.selectNode.id,this.selectNode.level);	
						}else{
							this.loadUserList(this.currentPage,this.currentPageSize,"",0);
						}
					}
				}).catch(error=>{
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
			handleNodeClick(data) { //树形控件方法
				this.selectNode=data;
				this.currentPage=1;
				this.loadUserList(this.currentPage,this.currentPageSize,this.selectNode.id,this.selectNode.level);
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
			restart(id, status) { //启用禁用按钮切换
				let opt={
					method:'post',
				};	
				apiRequest("/user/update/status?id="+id+"&status="+status,opt).then(response=>{	
					if(response.status=='200'){
						if(this.selectNode.id){
							this.loadUserList(this.currentPage,this.currentPageSize,this.selectNode.id,this.selectNode.level);	
						}else{
							this.loadUserList(this.currentPage,this.currentPageSize,"",0);
						}
						
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			restartChange(row) {
				if (row.column.property === 'statusName') {
					if (row.row.statusName =='启用') {
						return 't_green'
					} else {
						return 't_red'
					}
				} else {
					return ''
				}
			},
			resetClass(row){
				if(row.username=='admin'){
					return false;
				}else {
					return true;
				}
			},
			handleDelete(id) {
				let opt={
					method:'delete',
				};
				apiRequest("/user/delete?id="+id,opt).then(response=>{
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
							if(this.selectNode.id){
								this.loadUserList(this.currentPage,this.currentPageSize,this.selectNode.id,this.selectNode.level);	
							}else{
								this.loadUserList(this.currentPage,this.currentPageSize,"",0);
							}
						}
					}
				}).catch(error=>{
					console.log(error);
				})
			},
			downloadTemplate(){
				let opt={
					method:'post',
					responseType:'blob'
				};
				apiRequest("/user/download",opt).then(response=>{
					let data=response.data;
					if(!data){
						return;
					}
					let blob = new Blob([data])
					let de = document.createElement('a');
					let hrefLink = window.URL.createObjectURL(blob); //创建下载的链接
					if(window.navigator.msSaveBlob){
						try{
							window.navigator.msSaveBlob(blob,'用户导入模板.xlsx');
						}catch(e){
							console.log(e);
						}
					}else{
						de.href = hrefLink ;
						de.download = '用户导入模板.xlsx'; //下载后文件名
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
					apiRequest("/user/import",opt).then(response=>{	
						if(response.status=='200'){
							this.currentPage=1;
							this.loadUserList(this.currentPage,this.currentPageSize,"",0);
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
				this.dialogexport = false
				let param={'fileName':fileName,'fields':selectFields};
				let opt={
					method:'post',
					data: JSON.stringify(param),
					responseType:'blob',
					headers:{'Content-Type':'application/json'}
				};
				apiRequest("/user/export",opt).then(response=>{	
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
			}
		}
	}

	return App
})
