define(['js/src/plug/barSJ.js'], function(barSJ) {
	var App = {
		name: "操作审计",
		template: `<div class="qx_btvd_container" :class="{qx_search: sh1}">
			<el-card class="box-card h100p" shadow="never">
				<div slot="header" class="clearfix">
					<ul class="qx_tablenav left">
						<li>
						</li>
					</ul>
					<div class="fr">
						<el-input class="fl w200 mr10" v-model="inputsearch01" size="mini" placeholder="请输入搜索内容"></el-input>
						<el-button class="fl" type="primary" icon="el-icon-zoom-in" @click=""size="mini">查询</el-button>
					</div>
				</div>
				<div class="qx_search_box"><!--搜索栏-->
					<el-form :inline="true" :model="formsearch" size="mini"  label-width="68px">
						<el-form-item label="操作人员">
							<el-input type="text" class="w150"  placeholder="请输入" v-model="formsearch.inputs01" size="mini"></el-input>
						</el-form-item>
						<el-form-item label="操作内容">
							<el-input type="text" class="w150"  placeholder="请输入" v-model="formsearch.inputs02" size="mini"></el-input>
						</el-form-item>
						<el-form-item label="时间">
							<el-date-picker v-model="formsearch.value1" type="datetimerange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期">
							</el-date-picker>
						</el-form-item>
						<el-form-item label="操作事项">
							<el-cascader class="w150" :options="options" :props="props" collapse-tags :show-all-levels="false" clearable></el-cascader>
						</el-form-item>
						<el-form-item>
							<el-button type="primary" icon="el-icon-zoom-in" size="mini">查询</el-button>
						</el-form-item>
					</el-form>
				</div>
				<div class="qx_auditbox">
					<div class="qx_auditbox_left">
						<div class="qx_table_box">
							<el-table :data="tableDataA" border stripe height="100%" width="100%" tooltip-effect="dark" :default-sort="{prop: 'date'}">
								<el-table-column type="index" fixed="left" width="50" label="序号"></el-table-column>
								<el-table-column  prop="name" sortable label="操作人员" min-width="230">
										<template slot="header" slot-scope="scope">		
										</template>
								</el-table-column>
								<el-table-column  prop="ip" sortable label="IP" min-width="230">
										<template slot="header" slot-scope="scope">		
										</template>
								</el-table-column>
								<el-table-column  prop="action" sortable label="操作事项" min-width="230">
										<template slot="header" slot-scope="scope">		
										</template>
								</el-table-column>
								<el-table-column  prop="time" sortable label="操作时间" min-width="230">
								<template slot="header" slot-scope="scope">		
								</template>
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
					</div>
					<div class="qx_auditbox_right">
						<barSJ></barSJ>
					</div>
				</div>
			</el-card>
		</div>`,
		components: {
			barSJ
		},
		data() {
			return {
				inputsearch01: '', //搜索
				drawer: false, //帮助
				tvshow: false,//搜索栏
				sh1: false,
			
				tableDataA: [{ //table
					name:"admin",
					ip:"10.10.2.1",
					time:"2021-01-05 12:30:15",
					action:"新增演员[yanyuan001]"
				}, { //table
					name:"admin",
					ip:"10.10.2.1",
					time:"2021-01-05 12:30:15",
					action:"新增演员[yanyuan001]"
				}, { //table
					name:"admin",
					ip:"10.10.2.1",
					time:"2021-01-05 12:30:15",
					action:"新增演员[yanyuan001]"
				}, { //table
					name:"admin",
					ip:"10.10.2.1",
					time:"2021-01-05 12:30:15",
					action:"新增演员[yanyuan001]"
				}, { //table
					name:"admin",
					ip:"10.10.2.1",
					time:"2021-01-05 12:30:15",
					action:"新增演员[yanyuan001]"
				}, { //table
					name:"admin",
					ip:"10.10.2.1",
					time:"2021-01-05 12:30:15",
					action:"新增演员[yanyuan001]"
				}, { //table
					name:"admin",
					ip:"10.10.2.1",
					time:"2021-01-05 12:30:15",
					action:"新增演员[yanyuan001]"
				}],
				searchinput01: '',
				searchselect01: '1',
				searchinput02: '',
				searchselect02: '1',
				searchinput03: '',
				searchselect03: '1',
				currentPage1: 2, //翻页:当前页
				formsearch:{
					region01:'1',
					inputs01:'',
					inputs02:'',
					value1: [new Date(), new Date()],
					value2: []
				},
				optionsMK:[{ value: '1', label: '全部'}, {value: '2', label: '登录管理'}, {value: '3', label: '菜单管理'}],//
				props: { multiple: true },
				options: [{
				          value: 1,
				          label: '全部',
				          children: [{
				            value: 2,
				            label: '注销',
							},{
				            value: 3,
				            label: '启用',
							},{
				            value: 4,
				            label: '新增',
							},{
				            value: 5,
				            label: '停用',
							},{
				            value: 6,
				            label: '清除',
							},{
				            value: 7,
				            label: '拓扑添加',
							},{
				            value: 8,
				            label: '删除',
							},{
				            value: 9,
				            label: '禁用',
							},{
				            value: 10,
				            label: '执行',
							},{
				            value: 11,
				            label: '修改',
							},{
				            value: 12,
				            label: '登录',
							},{
				            value: 13,
				            label: '未知',
							},{
				            value: 14,
				            label: '同步',
							},{
				            value: 15,
				            label: '确认',
							}
				        ]
				 }]
			}
		},
		computed: {
			
		},
		mounted() {
			this.columnDrop()
		},
		methods: {
			qiehuan() { //隐藏树形
				this.sh1 = !this.sh1;
				console.log(this.tvshow);
				if (this.tvshow) {
					this.tvshow = false;
				} else {
					this.tvshow = true;
				}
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
