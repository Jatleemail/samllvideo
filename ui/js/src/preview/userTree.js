define([], function() {
	const UserTree = {
		name:"下拉用户树",
		props:["options","itemLabel", "region", "mult"],
		template: `<el-form-item :label="itemLabel" prop="region01"><!--lable值也是动态的-->
						<treeselect :flat="true" :multiple="mult" :options="options" :value="region" placeholder="请选择..." />
					</el-form-item>`,
		data() {
			return {
				
			}
		},
		methods: {
			
		},
	}
	return UserTree
})
