define(['js/src/actor/setActor.js','js/src/actor/viewActor.js',"js/src/video/viewVideoDetail.js"], 
function(setActor,viewActor,viewVideoDetail) {
	var App = {
		template: `<div class="qx_btvd_container" >
				<!--左侧模块-->
				<el-card class="box-card h100p" shadow="never">
				<div slot="header" class="clearfix">
					<ul class="qx_tablenav left"></ul>
					
					<div class="fr">
						<div class="selectClass fl">
							<el-select v-model="searchField" clearable @change="resetClickCount">
								<el-option value="actorName" label="姓名" key="actorName"></el-option>
								<el-option value="cardNum" label="证件号码" key="cardNum" v-if="showFlag"></el-option>
								<el-option value="ageLevel" label="年龄段" key="ageLevel"></el-option>
								<el-option value="hangye" label="擅长行业" key="hangye"></el-option>
								<el-option value="address" label="常住地" key="address"></el-option>
							</el-select>				
						</div>
						<el-input class="fl w200 mr10" v-model.trim="inputsearch01" size="mini" placeholder="请输入搜索内容" clearable @input="resetClickCount"></el-input>
						<el-button class="fl" type="primary" icon="el-icon-zoom-in" @click="searchList"size="mini">查询</el-button>
						<el-button class="search_btn" @click="toggleClass" size="mini">高级搜索栏 <i :class="toggelStyle"></i></el-button>
					</div>
					<viewActor :dialogViewActor="dialogViewActor" @dialogViewActorFun="dialogViewActor = false" :editData="editData" :importantFlag="importantFlag"></viewActor>
					<viewVideoDetail :dialogViewVideoDetail="dialogViewVideoDetail" @dialogViewVideoDetailFun="dialogViewVideoDetail = false" ></viewVideoDetail>
				</div>
				<div>
					<el-collapse-transition>
					<div v-show="show3" class="search_box">
						<el-form :inline="true" :model="formInline" class="demo-form-inline" label-width="100px">
							<el-form-item label="姓名" prop="actorName">
								<el-input v-model.trim="formInline.actorName" placeholder="请输入演员姓名" class="w180" clearable ></el-input>
							</el-form-item>
							<el-form-item label="证件号码" prop="cardNum" id="cardNum" v-if="showFlag">
								<el-input v-model.trim="formInline.cardNum" placeholder="请输入证件号码" class="w180" clearable @input="resetClickCount"></el-input>
							</el-form-item>
							<el-form-item label="年龄段" prop="ageLevel">
								<el-select v-model="formInline.ageLevel" placeholder="请选择"  class="w200" clearable>
									<el-option v-for="item in ageOption" :key="item.id" :label="item.name" :value="item.name"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item label="擅长行业">
								<el-select v-model="formInline.hangye" placeholder="请选择"  class="w200" clearable>
									<el-option v-for="item in hangyeOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
								</el-select>
							</el-form-item>
							<el-form-item label="常住地" prop="address"  >
								<el-input v-model.trim="formInline.address" placeholder="请输入" class="w180" clearable @input="resetClickCount"></el-input>
							</el-form-item>
							<el-form-item>
								<el-button type="primary" @click="onSubmit" icon="el-icon-search" size="mini">搜索</el-button>
							</el-form-item>
						</el-form>
					</div>
				</el-collapse-transition>
				</div>
					<div class="qx_table_search" :class="{h_search:show3}" >
						<el-table :data="tableDataA" 
						v-loading="loading" :emptyText="emptyText" element-loading-spinner="el-icon-loading"
						 border stripe height="100%" width="100%" tooltip-effect="dark" :default-sort="{prop: 'date'}" @selection-change="handleSelectionChange" :row-style="hightlightClass">
							<el-table-column label="操作"  width="60" fixed="left" :resizable="false">
									<template slot-scope="scope">
										<el-tooltip effect="dark" content="详情" placement="top-start">
											<el-button size="mini" type="warning" @click="handleView(scope.$index,scope.row)" icon="el-icon-view"></el-button>
										</el-tooltip>
									</template>
								
							</el-table-column>
							<el-table-column prop="actorName" sortable label="姓名" :formatter="formatterProp">
								<template slot-scope="scope">
									<el-popover
										placement="right"
										title=""
										trigger="hover" v-if="scope.row.photoFiles&&scope.row.photoFiles.length>0">
										<img :src="scope.row.photoFiles[0].path" style="max-width:500px;max-height:500px"/>
										<img slot="reference" style="width:10px;height:10px" :src="scope.row.photoFiles[0].path" :alt="scope.row.actorName" >
									</el-popover>
								<span>{{scope.row.actorName}}</span>
							</template>
							</el-table-column>
							<el-table-column prop="actorSexName" sortable label="性别" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="displayName" sortable label="艺名" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="cardNum" sortable label="证件号码" :show-overflow-tooltip="true" :formatter="formatterProp" v-if="showFlag"></el-table-column>
							<el-table-column prop="ageLevelName" sortable label="年龄段" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="price" width="90" sortable label="当前价位" :formatter="formatterProp" v-if="showFlag"></el-table-column>
							<!--<el-table-column prop="address" sortable label="演员常住地" :formatter="formatterProp"></el-table-column>-->
							<el-table-column prop="hangyeName" sortable label="擅长行业" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="leixingName" sortable label="擅长类型" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="jueseName" sortable label="擅长角色" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="address" sortable label="常住地" :show-overflow-tooltip="true" :formatter="formatterAddress"></el-table-column>		
							<el-table-column prop="comment" sortable label="使用评价" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>	
							<el-table-column prop="createTime" sortable label="录入时间" :formatter="formatterProp"></el-table-column>													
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
			</div>
		</div>`,
		components: {
			setActor,viewActor,viewVideoDetail
		},
		data() {
			return {	
				inputsearch01: '', //搜索
				dialogSetActor: false,
				dialogViewActor: false,
				dialogViewVideoDetail:false,
				tableDataA: [],				
				currentPage: 1, //翻页:当前页
				currentPageSize:25,
				totalCount:0,
				multipleSelection: [], //多选数组
				searchField:[],
				editData:{},
				clickCount:0,
				currentUser:{},
				importantFlag:"no",
				showFlag:false,
				show3: false, 
				ageOption:[],
				hangyeOption:[],
				formInline: { 
					actorName:'',
					cardNum:'',
					ageLevel:'',
					hangye:'',
					address:''
				},
				loading:false,
				emptyText:'正在加载...',
				toggelStyle:'fa fa-angle-down',
			}
		},
		mounted() {
			this.columnDrop()
		},
		created(){
			this.currentUser=getCurrentUserInfo();
			this.importantFlag=this.currentUser.menuPermits.actor>1?'yes':'no';
			this.showFlag=this.currentUser.menuPermits.actor>1;
			this.loadActorList(1,25,"","");
			this.loadSelectItems();
		},
		methods: {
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
				if(this.formInline.cardNum!=''){
					this.clickCount=1;
				}
				this.loadActorList(1,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			loadSelectItems(){
				apiRequest("/actor/selectItems/search",{method:'get'}).then(response=>{
					if(response.status=='200'){
						this.ageOption=response.data.data.ageOption;
						this.hangyeOption=response.data.data.hangyeOption;
					}
				}).catch(error=>{
					console.log(error);
				})				
			},
			resetForm(){
				this.formInline.actorName="";
				this.formInline.cardNum="";
				this.formInline.ageLevel="";
				this.formInline.hangye="";
				this.formInline.address="";
			},					
			resetClickCount(){
				this.clickCount=0;
			},
			hightlightClass({row,rowIndex}){
				if(((this.searchField=='cardNum'&&this.inputsearch01!=''&&this.inputsearch01.length==18)||(this.formInline.cardNum!=''&&this.formInline.cardNum.length==18))&&this.clickCount==1&&rowIndex==0){
					return {"background-color":"#00CC99"};
				}
			},
			refresh(){
				this.inputsearch01="";
				this.resetForm();
				this.currentPage=1;
				this.loadActorList(this.currentPage,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			searchList(){
				this.clickCount=1;
				this.resetForm();
				this.loadActorList(1,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			loadActorList(pageIndex,pageSize,field,value){
				this.loading=true;
				this.emptyText="正在加载...";
				let opt={
					method:'post',
					data:JSON.stringify(this.formInline)
				};
				apiRequest("/actor/list?pageIndex="+pageIndex+"&pageSize="+pageSize+"&field="+field+"&value="+value,opt).then(response=>{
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
			formatterAddress(row,column){
				return row[column.property]==null||row[column.property]==''?"--":row[column.property].replaceAll(";"," ");
			},
			handleSelectionChange(val) { //多选
				this.multipleSelection = val;
			},
			formatter(row, column) { //排序
				return row.actorName;
			},
			handleSizeChange(val) { //翻页:每页XX条
				this.currentPageSize=val;
				this.loadActorList(this.currentPage,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			handleCurrentChange(val) { //当前页:
				this.currentPage=val;
				this.loadActorList(this.currentPage,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			handleView(index,row){
				console.log(index, row)
				this.dialogViewActor=true;
				this.editData=row;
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
