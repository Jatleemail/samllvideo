define([], function() {
	const viewPic = {
		props: ["dialogViewPic"],
		template: `<el-dialog :visible.sync="dialogViewPic" :close-on-click-modal="false" :show-close="false" top="6vh" width="500px" center>
						<div slot="title" class="header-title">
						    <span v-show="name" class="qx_title_name">{{name}}</span>
						    <el-button class="qx_closedialg" @click="$emit('dialogViewPicFun')" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto " align="center">
							<img src="js/src/actor/idcard.jpg" />
						</div>	
						<span slot="footer" class="dialog-footer">
							<el-button @click="$emit('dialogViewPicFun')">关闭</el-button>
							
						</span>
					</el-dialog>`,
		data() {
			return {
				name: '图片详情',
			
	
			}
		},
		methods: {
			dialogViewPicFun() {
				this.$emit
			},
			
		},
	}
	return viewPic
})
