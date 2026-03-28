define([], function() {
	const reportview = {
		props: ["dialogReportview","editData"],
		template: `<el-dialog :visible.sync="dialogReportview" :close-on-click-modal="false" :show-close="false" top="6vh" width="1380px" center>
						<div slot="title" >
						    <span  class="qx_title_name">{{groupforSet.type}}--{{groupforSet.name}}</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<h4 style="text-align:right;margin-top:-8px">统计周期:{{groupforSet.timerange}}</h4>
						<div class="qx_table_box" style="min-height:200px;height:550px;margin-bottom:30px">
							<el-table :data="tableDataA" v-loading="loading" :emptyText="emptyText" element-loading-spinner="el-icon-loading"
							border stripe height="100%" width="100%" tooltip-effect="dark"  >					
							
								<el-table-column prop="customer.simpleNameName" fixed width="160px" :show-overflow-tooltip="true" sortable label="客户简称" ></el-table-column>
								<el-table-column prop="customer.code"  width="130px" :show-overflow-tooltip="true" sortable label="客户唯一编码" ></el-table-column>	
								<el-table-column prop="customer.wholeNameName" width="180px" :show-overflow-tooltip="true" sortable label="客户全称" ></el-table-column>
								<el-table-column prop="customer.ownerPropName"  :show-overflow-tooltip="true" sortable label="客户属性" ></el-table-column>
								<el-table-column prop="customer.typeName" width="180px" :show-overflow-tooltip="true" sortable label="收款主体" ></el-table-column>
								<el-table-column prop="customer.saleGroupName" :show-overflow-tooltip="true" sortable label="销售组" ></el-table-column>
								<el-table-column prop="customer.subjectName" :show-overflow-tooltip="true" sortable label="推广主体" ></el-table-column>
								// <el-table-column prop="channel.mediaName" width="180px" :show-overflow-tooltip="true" sortable label="媒体简称" ></el-table-column>
								<el-table-column prop="channel.lineName" width="180px" :show-overflow-tooltip="true" sortable label="媒体采购产品" ></el-table-column>
								<el-table-column prop="userName" sortable :show-overflow-tooltip="true" label="制作人"></el-table-column>	
								<el-table-column prop="picCount" sortable label="图片" :show-overflow-tooltip="true"  ></el-table-column>	
								<el-table-column prop="videoCount" sortable label="视频" :show-overflow-tooltip="true" ></el-table-column>							
								<el-table-column prop="totalCount" sortable label="总计" :show-overflow-tooltip="true" "></el-table-column>
								<el-table-column prop="ctotal" sortable label="客户总量" :show-overflow-tooltip="true" ></el-table-column>	
								<el-table-column prop="ptotal" sortable label="个人总量" :show-overflow-tooltip="true" ></el-table-column>							
								<el-table-column prop="crate" width="150px" sortable label="个人-客户工作占比" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
								<el-table-column prop="prate" width="150px" fixed="right" sortable label="个人-总工作占比" :show-overflow-tooltip="true" :formatter="formatterProp"></el-table-column>
							</el-table>
						</div>
						<div style="display:inline;">
							<div id="pieReport" style="width: 550px;height: 400px;float:left;margin-left:50px"></div>
							<div id="pieReport1" style="width: 550px;height: 400px;float:left;margin-left:80px"></div>
						</div>
					</el-dialog>`,
		data() {
			return {
				groupforSet:{
					name:'',
					id:'',
					createTime:'',
					timerange:''
				},
				tableDataA:[],
				loading:false,
				emptyText:'正在加载...',
				charts: "",
				clist: [],
				ctitle:[],
				ulist:[],
				utitle:[]
			}
		},
		watch:{
			dialogReportview:function(newVal,oldVal){
				if(newVal){		
					this.groupforSet.name=this.editData.name;
					this.groupforSet.id=this.editData.id;
					this.groupforSet.createTime=this.editData.createTime;
					this.groupforSet.timerange=this.editData.timerange;
					this.groupforSet.type=this.editData.type;
					this.loadReport();
				
				}
			}
		},
		methods: {
			cancel(){			
				this.$emit('dialogReportviewFun');
			},
			loadReport(){
				let opt={
					method:'get',
				};
				apiRequest("/report/view?id="+this.groupforSet.id,opt).then(response=>{
					if(response.status=='200'){
						this.loading=false;
						this.tableDataA=response.data.data.list;
						if(this.tableDataA.length==0){
							this.emptyText='暂无数据';
						}
						this.clist=response.data.data.clist;
						this.ctitle=response.data.data.ctitle;
						this.ulist=response.data.data.ulist;
						this.utitle=response.data.data.utitle;
						this.drawPie("pieReport","客户总工作量Top10");
						this.drawPie1("pieReport1","个人总工作量");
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
				return row[column.property]==null||row[column.property]==''?"--":row[column.property]+"%";
			},
			drawPie(id,title) {
				this.charts = echarts.init(document.getElementById(id));
				this.charts.setOption({
					 //标题
				  title : {
					show:true,
					text: title,//主标题文本
				  },
				  tooltip: {
					trigger: "item",
					formatter: "{a}<br/>{b}:{c} ({d}%)"
				  },
				  toolbox:{
					show:true,
					feature:{
						saveAsImage:{
							show:true
						}
					}
				},				  
				  legend: {
					bottom: 10,
					left: "center",
					data: this.ctitle
				  },
				  series: [
					{
					  name: "工作量",
					  type: "pie",
					  radius: "65%",
					  center: ["50%", "50%"],
					  avoidLabelOverlap: false,
					  itemStyle: {
						emphasis: {
						  shadowBlur: 10,
						  shadowOffsetX: 0,
						  shadowColor: "rgba(0, 0, 0, 0.5)"
						},
						color: function(params) {
						  //自定义颜色
						  var colorList =  ['#45C2E0', '#C1EBDD', '#FFC851','#5A5476','#1869A0','#FF9393',"#1ab394", "#79d2c0",'#00FFFF', '#00FF00'];
						  return colorList[params.dataIndex];
						}
					  },
					  data: this.clist
					}
				  ]
				});
			  },
			  drawPie1(id,title) {
				this.charts = echarts.init(document.getElementById(id));
				this.charts.setOption({
				//标题
				title : {
					show:true,
					text: title,//主标题文本
				 },
				 tooltip:{},
				 toolbox:{
					show:true,
					feature:{
						saveAsImage:{
							show:true
						}
					}
				},
				 xAxis:{
					data:this.utitle
				},
				yAxis:{
				},
				  series: [
					{
					  type: "line",
					  data: this.ulist,
					  areaStyle: {}
					}
				  ]
				});
			  },		
		},
	}
	return reportview
})
