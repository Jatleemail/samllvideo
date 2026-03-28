define([], function() {
	const viewPicture = {
		props: ["dialogViewPicture"],
		template: `<el-dialog :visible.sync="dialogViewPicture" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span v-show="name" class="qx_title_name">{{name}}</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogViewPictureFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto " align="center">
							<img src="js/src/picture/demo001.png" />
						</div>	
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogViewPictureFun')">关闭</el-button>
							
						</span>
					</el-dialog>`,
		data() {
			return {
				name: '图片预览',
			
	
			}
		},
		methods: {
			dialogViewPictureFun() {
				this.$emit
			},
			
		},
	}
	return viewPicture
})
