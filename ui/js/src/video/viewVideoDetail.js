define([], function() {
	const viewVideoDetail = {
		name: "视频预览",
		props: ["dialogViewVideoDetail"],
		template: `<el-dialog :visible.sync="dialogViewVideoDetail" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span v-show="name" class="qx_title_name">视频预览</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogViewVideoDetailFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<div style="margin: 0px auto;">
								<iframe src="js/src/video/movie.mp4" frameborder=0 allowfullscreen></iframe>
							</div>		
						</div>	
						
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogViewVideoDetailFun')">关闭</el-button>
							
						</span>
					</el-dialog>`,
		data() {
			return {
				name: '视频预览',
			
			}
		},
		methods: {
			dialogViewVideoDetailFun() {
				this.$emit
			},
			
	
		},
	}
	return viewVideoDetail
})
