define(['js/src/actor/setDetail.js','js/src/actor/viewDetail.js','js/src/plug/proDr.js', 'js/src/plug/proExport.js'], 
function(setDetail,viewDetail,prodr,pexport) {
	var App = {
		template: `<div class="qx_btvd_container" >
				<!--左侧模块-->
				<el-card class="box-card h100p" shadow="never">
				<div slot="header" class="clearfix">
					<ul class="qx_tablenav left">
						<li>
							<el-button class="qx_btn green fl" plain icon="el-icon-plus" size="mini" @click="handleAdd()">新增</el-button>
							<el-button class="qx_btn blue fl" plain icon="fa fa-mail-reply" size="mini" @click="dialogprodr = true""> 导入</el-button>
							<el-button class="qx_btn blue fl" plain icon="fa fa-share-square-o" size="mini" @click="dialogexport= true""> 导出</el-button>
						</li>
					</ul>
					
					<div class="fr">
						<el-input class="fl w200 mr10" v-model="inputsearch01" size="mini" placeholder="请输入搜索内容"></el-input>
						<el-button class="fl" type="primary" icon="el-icon-zoom-in" @click=""size="mini">查询</el-button>
					</div>
					<prodr :dialogprodr="dialogprodr" @dialogprodrFun="dialogprodrFun" @dialogprodrClose="dialogprodr = false"></prodr>
					<pexport :dialogexport="dialogexport" @dialogexportFun="dialogexportFun"  @dialogexportClose="dialogexport = false"></pexport>
					<setDetail :dialogSetActor="dialogSetActor" @dialogSetActorFun="dialogSetActor = false" :dialogName="dialogName"></setDetail>
					<viewDetail :dialogViewActor="dialogViewActor" @dialogViewActorFun="dialogViewActor = false" ></viewDetail>
			
				</div>

					<div class="qx_table_box">
						<el-table :data="tableDataA" border stripe height="100%" width="100%" tooltip-effect="dark" :default-sort="{prop: 'date'}" @selection-change="handleSelectionChange" >
							<el-table-column label="操作"  width="120" fixed="left" :resizable="false">
									<template slot-scope="scope">
										<el-tooltip effect="dark" content="编辑" placement="top-start">
											<el-button size="mini" type="warning" @click="handleEdit(scope.$index,scope.row)" icon="el-icon-edit"></el-button>
										</el-tooltip>
										<el-tooltip effect="dark" content="删除" placement="top-start">
											<el-popconfirm title="确定要删除所选内容吗？" >
												<el-button slot="reference" type="danger" size="mini" icon="el-icon-delete"></el-button>
											</el-popconfirm>
										</el-tooltip>
										<el-tooltip effect="dark" content="详情" placement="top-start">
											<el-button size="mini" type="warning" @click="handleView(scope.$index,scope.row)" icon="el-icon-view"></el-button>
										</el-tooltip>
									</template>
								
							</el-table-column>
							<el-table-column prop="actorName" sortable label="演员名称" >
								
							</el-table-column>
							<el-table-column prop="payNum" sortable label="企业付款金额" >
							
							</el-table-column>
							<el-table-column prop="realNum" sortable label="演员实收金额" >
								
							</el-table-column>
							<el-table-column prop="payTime" sortable label="费用发生时间" min-width="130">
								
							</el-table-column>
							<el-table-column prop="needTime" sortable label="应付款时间" min-width="130"> 
								
							</el-table-column>
							<el-table-column prop="applicant" sortable label="费用申请人" >
								
							</el-table-column>
							<el-table-column prop="customers" sortable label="客户简称" min-width="200">
								
							</el-table-column>	
						</el-table>
						<div class="qx_page_box">
							<el-tooltip effect="dark" content="刷新" placement="top-start">
								<el-button class="qx_Refresh" icon="el-icon-refresh" size="mini"></el-button>
							</el-tooltip>
							<el-pagination class="fr" @size-change="handleSizeChange" @current-change="handleCurrentChange" background
							 :current-page="currentPage1" :page-sizes="[25,50,100]" :page-size="25" layout="total, sizes, prev, pager, next, jumper"
							 :total="100">
							</el-pagination>
							<!--翻页：-->
						</div>
					</div>
					</el-card>
			</div>
		</div>`,
		components: {
			setDetail,viewDetail,prodr,pexport
		},
		data() {
			return {	
				inputsearch01: '', //搜索
				dialogexport: false, 
				dialogprodr: false, 
				dialogSetActor: false,
				dialogViewActor: false,
				dialogViewPic: false,
				tableDataA: [{ 
					actorName: '姓名1',
					payNum:"855555",
					realNum:"555855",
					payTime:"2020-01-05 12:30:52",
					needTime:"2021-02-01 12:22:15",
					applicant:"张三",
					customers:"客户001，客户002，客户003",
				}, { 
					actorName: '姓名1',
					payNum:"855555",
					realNum:"555855",
					payTime:"2020-01-05 12:30:52",
					needTime:"2021-02-01 12:22:15",
					applicant:"张三",
					customers:"客户001，客户002，客户003",
				}, { 
					actorName: '姓名1',
					payNum:"855555",
					realNum:"555855",
					payTime:"2020-01-05 12:30:52",
					needTime:"2021-02-01 12:22:15",
					applicant:"张三",
					customers:"客户001，客户002，客户003",
				}, { 
					actorName: '姓名1',
					payNum:"855555",
					realNum:"555855",
					payTime:"2020-01-05 12:30:52",
					needTime:"2021-02-01 12:22:15",
					applicant:"张三",
					customers:"客户001，客户002，客户003",								
				}, { 
					actorName: '姓名1',
					payNum:"855555",
					realNum:"555855",
					payTime:"2020-01-05 12:30:52",
					needTime:"2021-02-01 12:22:15",
					applicant:"张三",
					customers:"客户001，客户002，客户003",			

				}],				
				currentPage1: 1, //翻页:当前页
				multipleSelection: [], //多选数组
				dialogName:"新增演员"
			}
		},
		mounted() {
			this.columnDrop()
		},
		methods: { //方法
			delete(){
				
			},
			handleAdd(){
				this.dialogSetActor = true;
				this.dialogName="新增费用";
			},
			handleEdit(index, row) {
				console.log(index, row)
				this.dialogSetActor=true;
				this.dialogName="编辑费用";

			},
			handleView(index,row){
				console.log(index, row)
				this.dialogViewActor=true;
				this.dialogName="查看详情";
			},
			viewPic(index,row){
				this.dialogViewPic=true;
			},
			handleSelectionChange(val) { //多选
				this.multipleSelection = val;
			},
			formatter(row, column) { //排序
				return row.address;
			},
			handleSizeChange(val) { //翻页:每页XX条
				console.log(`每页 ${val} 条`);
			},
			handleCurrentChange(val) { //当前页:
				console.log(`当前页: ${val}`);
			},
			dialogprodrFun() {
				this.dialogprodr = false
				this.$notify({
					title: '提示',
					dangerouslyUseHTMLString: true,
					message: '[成功]数据导入成功。 <span class="t_red">[失败]数据导入失败,请查看错误日志。</span>',
					position: 'bottom-right',
					type: 'success',
					duration: 2000
				});
			},
			dialogexportFun() {
				this.dialogexport = false
				this.$notify({
					title: '提示',
					dangerouslyUseHTMLString: true,
					message: '[成功]数据导出成功。 <span class="t_red">[失败]数据导出失败,请查看错误日志。</span>',
					position: 'bottom-right',
					type: 'success',
					duration: 2000
				});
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
