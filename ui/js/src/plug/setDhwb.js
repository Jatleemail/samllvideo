define([], function () {
    const Setdhwb = {
        name: "多行编辑框",
        props: ["item", "itemName", "itemChild", "itemId", "inputOption"],
        template: `<div class="qx_cursor_move clearfix qx_edit_box">
						<!--被拖入的字段,需要编辑删除的状态加上类名qx_edit_box-->
							<div class="qx_edit_boxin">
								<el-tooltip effect="dark" content="编辑" placement="bottom">
									<el-button size="small" @click="dialogSetdhwb = true"><i class="el-icon-edit"></i></el-button>
								</el-tooltip>
								<el-tooltip effect="dark" content="删除" placement="bottom">
									<el-button size="small" @click="delFun(item,itemChild,itemId)"><i class="el-icon-delete"></i></el-button>
								</el-tooltip>
							</div>
							<el-form-item class="qx_rules" :label="inputOption.name.length>0?inputOption.name:'多行编辑框'" prop="input">
								<el-input class="w80p" type="textarea" v-model="inputOption.val" :autosize="{ minRows: 5, maxRows: 15}" maxlength="4096" show-word-limit :placeholder="inputOption.val?inputOption.val:'请输入缺省值'" size="mini"></el-input>
								<el-input type="text" v-model="inputOption.unit" readonly placeholder="" class="w18p" ></el-input>
							</el-form-item>
							<span class="t_red qx_pa">字段不能为空</span>
							<el-dialog :visible.sync="dialogSetdhwb" :close-on-click-modal="false" center>
								<div slot="title" class="header-title">
								    <span class="qx_title_name">{{title}}</span>
								</div>
								<el-form ref="field" :model="field" label-width="25%" size="mini">
								 <el-form-item label="字段名">
								   <el-input v-model="field.name" maxlength="10" show-word-limit placeholder="请输入字段名"></el-input>
								 </el-form-item>
								 <el-form-item label="字段类型">
								   <el-select class="w100p" v-model="fieldtype" placeholder="请选择" disabled="true">
								       <el-option v-for="item in optionsLx" :key="item.value" :label="item.label" :value="item.value">
								       </el-option>
								     </el-select>
								 </el-form-item>
								  <el-form-item label="缺省值">
								    <el-input type="textarea" :autosize="{ minRows: 8, maxRows: 8}" maxlength="4096" show-word-limit placeholder="请输入缺省值" v-model="field.val" size="mini"></el-input>
								  </el-form-item>
								  <el-form-item label="单位">
								    <el-input type="text"  placeholder="请输入单位" v-model="field.unit" size="mini"></el-input>
								  </el-form-item>
								  <el-form-item label="">
								    <el-checkbox-group v-model="addcheck">
								        <el-checkbox label="添加到共享字段" name="addcheck"></el-checkbox>
								  	</el-checkbox-group>	  
								  </el-form-item>
								</el-form> 
								<span slot="footer" class="dialog-footer">
									<el-button @click="dialogSetdhwb = false">取 消</el-button>
									<el-button type="primary" @click="sub">确定</el-button>
								</span>
							</el-dialog>
					</div>
									`,
        data() {
            return {
                title: '编辑字段',
                dialogSetdhwb: false,
                field: {name: "", val: "", unit: ""},
                addcheck: [],
                fieldtype: '8',
                optionsLx: [{
                    value: '1',
                    label: '文本框'
                }, {
                    value: '2',
                    label: '单行输入框'
                }, {
                    value: '3',
                    label: '整数编辑框'
                }, {
                    value: '4',
                    label: '小数编辑框'
                }, {
                    value: '5',
                    label: '复选框'
                }, {
                    value: '6',
                    label: '下拉框'
                }, {
                    value: '7',
                    label: '时间日期'
                }, {
                    value: '8',
                    label: '多行编辑框'
                }],
            }
        },
        // mounted(){
        // 	if(!this.itemId){
        // 		this.dialogSetdhwb = true
        // 	}
        // },
        methods: {
            sub() {
                $.extend(this.inputOption, this.field)
                this.dialogSetdhwb = false
                this.$emit('subFildFun', this.item, this.itemName, this.inputOption)
            },
            delFun(valA, valB, valC) {
                this.$emit('delFildFun', valA, valB, valC)
            }

        },
    }
    return Setdhwb
})
