define([], function() {
	const Chart = {
		template: `<div>
			<div class="w50p fl">
				<div class="qx_addbox_in">
					<h3 class="qx_addbox_tit w50">设置</h3>
					<div>
						<!--输入框-->
						<el-input placeholder="请输入缺省值" v-model="input03" size="mini">
							<template slot="prepend">缺省值</template>
						</el-input>
					</div>
				</div>
			</div>
			<div class="qx_addbox clearfix">
				<div class="qx_addbox_in">
					<h3 class="qx_addbox_tit w50">预览</h3>
					<el-form ref="formpreview" :model="formpreview" label-width="100px" size="mini">
						<el-form-item label="字段名称" prop="input01">
							<!--输入框-->
							<el-input v-model="formpreview.input01" readonly placeholder="缺省值" class="w290"></el-input>
						</el-form-item>
					</el-form>
					<div class="edit_container">
					  <quill-editor 
					   v-model="content"
					   ref="myQuillEditor"
					   :options="editorOption"
					   @blur="onEditorBlur($event)" @focus="onEditorFocus($event)"
					   @change="onEditorChange($event)">
					  </quill-editor>
					 </div> 
					<el-alert :closable="false" title="预览说明" type="info" description="文字说明文字说明文字说明文字说明文字说明文字说明" show-icon>
					</el-alert>
				</div>
			</div>
			<div class="qx_addbox"></div>
		</div>`,
		data(){
			return {
				content: `<p>hello world</p>`,
				editorOption: {
					theme:'snow'
				},
				//设置
				input01: '',
				input02: '',
				input03: '',
				input04: '',
				input05: '',
				checked01: false,
				checked02: '',
				checked03: '',
				checked04: '',
				radio01: '',
				region02: '1',
				region03: '1',
				formpreview: { //预览
					input01: '缺省值',
					radio01: '',
					check01: '',
					region01: '',
					date1: '',
					date2: '',
				},
				rules: {
					ZD01: [{
						required: true,
						message: '请输入字段名称',
						trigger: 'blur'
					}],
					ZD02: [{
						required: true,
						message: '请选择字段类型',
						trigger: 'change'
					}]
				}
			}
		}
	}
	return Chart
})
