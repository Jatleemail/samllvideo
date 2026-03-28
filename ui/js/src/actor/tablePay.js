define(['js/src/actor/setActor.js','js/src/actor/editActor.js','js/src/actor/viewActor.js','js/src/plug/proDr.js', 'js/src/plug/proExport.js','js/src/actor/viewPic.js',"js/src/video/viewVideoDetail.js"], 
function(setActor,editActor,viewActor,prodr,pexport,viewPic,viewVideoDetail) {
	var App = {
		template: `<div class="qx_btvd_container" >
				<!--左侧模块-->
				<el-card class="box-card h100p" shadow="never">
				<div slot="header" class="clearfix">
					<ul class="qx_tablenav left">
						<li>
							<el-button class="qx_btn green fl" plain icon="el-icon-plus" size="mini" @click="handleAdd()" v-if="currentUser.menuPermits.actor>2">新增</el-button>
							<el-button class="qx_btn blue fl" plain icon="fa fa-mail-reply" size="mini" @click="dialogprodr = true" v-if="currentUser.menuPermits.actor>2"> 导入</el-button>
							<el-button class="qx_btn blue fl" plain icon="fa fa-share-square-o" size="mini" @click="dialogexport= true" v-if="currentUser.menuPermits.actor>1"> 导出</el-button>
							<el-button class="qx_btn blue fl" plain icon="el-icon-download" size="mini" @click="downloadTemplate" v-if="currentUser.menuPermits.actor>2"> 下载模板</el-button>
						</li>
					</ul>
					
					<div class="fr">
						<div class="selectClass fl">
							<el-select v-model="searchField" clearable @change="resetClickCount"> 
								<el-option value="actorName" label="姓名" key="actorName"></el-option>
								<el-option value="cardNum" label="证件号码" key="cardNum"></el-option>
								<el-option value="ageLevel" label="年龄段" key="ageLevel"></el-option>
								<el-option value="hangye" label="擅长行业" key="hangye"></el-option>
								<el-option value="address" label="常住地" key="address"></el-option>
							</el-select>
						</div>
						<el-input class="fl w200 mr10" v-model.trim="inputsearch01" size="mini" placeholder="请输入搜索内容" @input="resetClickCount" clearable></el-input>
						<el-button class="fl" type="primary" icon="el-icon-zoom-in" @click="searchList" size="mini">查询</el-button>
						<el-button class="search_btn" @click="toggleClass" size="mini">高级搜索栏 <i :class="toggelStyle"></i></el-button>
					</div>
					<prodr :dialogprodr="dialogprodr" @dialogprodrFun="dialogprodrFun" @dialogprodrClose="dialogprodr = false" :module="module"></prodr>
					<pexport :dialogexport="dialogexport" @dialogexportFun="dialogexportFun"  @dialogexportClose="dialogexport = false" :moduleName="'演员列表'">></pexport>
					<setActor :dialogSetActor="dialogSetActor" @dialogSetActorFun="dialogSetActor = false" @refresh="refresh"></setActor>
					<editActor :dialogEditActor="dialogEditActor" @dialogEditActorFun="dialogEditActor = false" @refresh="refresh" :editData="editData"></editActor>
					<viewActor :dialogViewActor="dialogViewActor" @dialogViewActorFun="dialogViewActor = false" :editData="editData" :importantFlag="'yes'"></viewActor>
					<viewPic :dialogViewPic="dialogViewPic" @dialogViewPicFun="dialogViewPic = false" ></viewPic>
					<viewVideoDetail :dialogViewVideoDetail="dialogViewVideoDetail" @dialogViewVideoDetailFun="dialogViewVideoDetail = false" ></viewVideoDetail>
				</div>
				<div>
					<el-collapse-transition>
					<div v-show="show3" class="search_box">
						<el-form :inline="true" :model="formInline" class="demo-form-inline" label-width="100px">
							<el-form-item label="姓名" prop="actorName">
								<el-input v-model.trim="formInline.actorName" placeholder="请输入演员姓名" class="w180" clearable ></el-input>
							</el-form-item>
							<el-form-item label="证件号码" prop="cardNum" id="cardNum">
								<el-input v-model.trim="formInline.cardNum" placeholder="请输入证件号码" class="w180" clearable  @input="resetClickCount"></el-input>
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
							<el-table-column label="操作"  width="120" fixed="left" :resizable="false">
									<template slot-scope="scope">
										<el-tooltip effect="dark" content="编辑" placement="top-start" v-if="currentUser.menuPermits.actor>2">
											<el-button size="mini" type="warning" @click="handleEdit(scope.$index,scope.row)" icon="el-icon-edit"></el-button>
										</el-tooltip>
										<el-tooltip effect="dark" content="删除" placement="top-start" v-if="currentUser.menuPermits.actor==4">
											<el-popconfirm title="确定要删除所选内容吗？" @onConfirm="handleDelete(scope.row.id)">
												<el-button slot="reference" type="danger" size="mini" icon="el-icon-delete"></el-button>
											</el-popconfirm>
										</el-tooltip>
										<el-tooltip effect="dark" content="详情" placement="top-start" v-if="currentUser.menuPermits.actor>0">
											<el-button size="mini" type="warning" @click="handleView(scope.$index,scope.row)" icon="el-icon-view"></el-button>
										</el-tooltip>
										<!--<el-tooltip effect="dark" content="预览视频" placement="top-start">
											<el-button size="mini" type="warning" @click="previewVideo(scope.$index,scope.row)" icon="el-icon-video-camera"></el-button>
										</el-tooltip>-->
									</template>
								
							</el-table-column>
							<el-table-column prop="actorName" sortable label="姓名" :formatter="formatterProp">
								<template slot-scope="scope">
								<el-popover
								placement="right"
								title=""
								trigger="hover" v-if="scope.row.photoFiles&&scope.row.photoFiles.length>0">
								<img :src="scope.row.photoFiles[0].path" style="max-width:500px;max-height:500px" />
								<img slot="reference" style="width:10px;height:10px" :src="scope.row.photoFiles[0].path" :alt="scope.row.actorName" >
							</el-popover>
								<span>{{scope.row.actorName}}</span>
							</template>
							</el-table-column>
							<el-table-column prop="actorSexName" width="50" sortable label="性别" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="displayName" width="100" sortable label="艺名" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="cardNum" width="160" sortable label="证件号码" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="ageLevelName" width="90" sortable label="年龄段" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="price" width="90" sortable label="当前价位"  :formatter="formatterProp"></el-table-column>
							<el-table-column prop="hangyeName" sortable label="擅长行业" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="leixingName" sortable label="擅长类型" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="jueseName" sortable label="擅长角色" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							<el-table-column prop="address" sortable label="常住地" :show-overflow-tooltip="true" :formatter="formatterAddress"></el-table-column>		
							<el-table-column prop="comment" sortable label="使用评价" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>		
							<el-table-column prop="createTime" sortable label="录入时间"  :formatter="formatterProp"></el-table-column>		
							<el-table-column prop="creator" sortable label="录入人员"  :formatter="formatterProp"></el-table-column>																																		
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
			setActor,editActor,viewActor,prodr,pexport,viewPic,viewVideoDetail
		},
		data() {
			return {	
				inputsearch01: '', //搜索
				dialogexport: false, 
				dialogprodr: false, 
				dialogSetActor: false,
				dialogEditActor:false,
				dialogViewActor: false,
				dialogViewPic: false,
				dialogViewVideoDetail:false,
				tableDataA: [],				
				currentPage: 1, 
				currentPageSize:25,
				totalCount:0,
				multipleSelection: [], //多选数组
				searchField:'',
				editData:{},
				module:'actor',
				currentUser:{},
				clickCount:0,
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
			this.loadActorList(1,25,'','');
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
				this.formInline.actorName=this.formInline.actorName.trim();
				this.formInline.cardNum=this.formInline.cardNum.trim();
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
				this.loadActorList(this.currentPage,this.currentPageSize,"","");
			},
			searchList(){
				this.clickCount=1;
				this.resetForm();
				this.inputsearch01=this.inputsearch01!=''?this.inputsearch01.trim():"";
				this.loadActorList(1,this.currentPageSize,this.searchField,this.inputsearch01);
			},
			loadActorList(pageIndex,pageSize,field,value){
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
			handleAdd(){
				this.dialogSetActor = true;
			},
			handleEdit(index, row) {
				console.log(index, row)
				this.dialogEditActor=true;
				this.editData=row;
			},
			handleView(index,row){
				console.log(index, row)
				this.dialogViewActor=true;
				this.editData=row;
			},
			handleDelete(id){
				let opt={
					method:'delete',
				};
				apiRequest("/actor/delete?id="+id,opt).then(response=>{
					if(response.status=='200'){
							this.$notify({
								title:'提示',
								dangerouslyUseHTMLString:true,
								message:'删除成功',
								postion:'bottom-right',
								type:'success',
								duration:2000
							})
							this.clickCount=0;
							let page=this.currentPage;
							if(this.totalCount-1==(page-1)*this.currentPageSize){
								page=page-1;
							}
							page=page==0?1:page;
							this.loadActorList(page,this.currentPageSize,"","");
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
			viewPic(index,row){
				this.dialogViewPic=true;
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
					apiRequest("/actor/import",opt).then(response=>{	
						if(response.status=='200'){
							this.searchField="";
							this.inputsearch01="";
							this.loadActorList(1,this.currentPageSize,"","");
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
				let param={'fileName':fileName,'actor':this.formInline,'param':{field:this.searchField,value:this.inputsearch01}};
				let opt={
					method:'post',
					data: JSON.stringify(param),
					responseType:'blob',
					headers:{'Content-Type':'application/json'}
				};
				apiRequest("/actor/export",opt).then(response=>{	
					this.dialogexport = false;			
					let data=response.data;
					if(!data){
						return;
					}
					let blob = new Blob([data]);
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
			downloadTemplate(){
				let opt={
					method:'post',
					responseType:'blob'
				};
				apiRequest("/actor/download",opt).then(response=>{
					let data=response.data;
					if(!data){
						return;
					}
					let blob = new Blob([data])
					let hrefLink = window.URL.createObjectURL(blob); //创建下载的链接
					if(window.navigator.msSaveBlob){
						try{
							window.navigator.msSaveBlob(blob,'演员导入模板.xlsx');
						}catch(e){
							console.log(e);
						}
					}else{					
						let de = document.createElement('a');
						de.href = hrefLink ;
						de.download = '演员导入模板.xlsx'; //下载后文件名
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
			previewVideo(index,row){
				this.dialogViewVideoDetail=true;
			}
		}
	}

	return App
})
