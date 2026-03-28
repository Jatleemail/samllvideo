define([], function () {
    const editStage = {
        props: ["dialogEditStage", "editData", "currentUser"],
        template: `<el-dialog :visible.sync="dialogEditStage" :close-on-click-modal="false" :show-close="false" top="6vh" width="900px" center>
						<div slot="title" class="header-title">
						    <span class="qx_title_name">编辑道具</span>
						    <el-button class="qx_closedialg" @click="cancel" size="mini" icon="el-icon-close"></el-button>
						</div>
						<div class="qx_form_box qx_left_form overauto">
							<el-form class="qx_preview clearfix" ref="groupforSet"  :rules="rules" :model="groupforSet" size="mini" >
								<div class="qx_form_section qx_inline">	
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="采购渠道" prop="source">
											<el-select v-model="groupforSet.source" placeholder="请选择" clearable  class="w220" >
												<el-option v-for="item in sourceOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="道具类型" prop="classify">
											<el-select v-model="groupforSet.classify" placeholder="请选择" clearable  filterable class="w220" @change="handleClassifyChange">
												<el-option v-for="item in classifyOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>		
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="名称" prop="nameId">
											<el-select v-model="groupforSet.nameId" placeholder="请选择" filterable clearable  class="w220" >
												<el-option v-for="item in nameOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>																		
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="采购价格" prop="price">
											<el-input  v-model="groupforSet.price"  class="w180 " clearable ></el-input> 元	
										</el-form-item>
									</div>	
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="需求发起人" prop="applyPerson">
											<el-select v-model="groupforSet.applyPerson" placeholder="请选择" filterable clearable  class="w220">
												<el-option v-for="item in applyPersonOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>									
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="入库时间" prop="inTime">
											<el-date-picker type="date" v-model="groupforSet.inTime" clearable placeholder="请选择" value-format="yyyy-MM-dd" ></el-date-picker>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="责任人" prop="confirmPerson">
											<el-select v-model="groupforSet.confirmPerson" placeholder="请选择"  filterable clearable  class="w220">
												<el-option v-for="item in confirmPersonOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>
									<div class="qx_cursor_move clearfix required">
										<el-form-item label="常住地址" prop="address">
											<el-select v-model="groupforSet.province" placeholder="请选择省份（直辖市）" class="w120" @change="renderCity" clearable>
												<el-option
												v-for="item in provinceListAll"
												:key="item.name"
												:value="item.name">
												</el-option>
											</el-select>
											<el-select v-model="groupforSet.city"  placeholder="请选择城市" class="w100"   clearable>
												<el-option
												v-for="item in cityListAll"
												:key="item.name"
												:value="item.name">
												</el-option>
											</el-select>
										</el-form-item>
									</div>										
									<div class="qx_cursor_move clearfix">											
										<el-form-item label="状态" prop="status">
											<el-select v-model="groupforSet.status" placeholder="请选择" clearable class="w220" >
												<el-option v-for="item in statusOption" :key="item.id" :label="item.name" :value="item.id"></el-option>
											</el-select>
										</el-form-item>
									</div>										
								</div>
								<div class="qx_cursor_move clearfix">
								<el-form-item label="备注" prop="demo">
									<el-input type="textarea" v-model.trim="groupforSet.demo" placeholder="请输入"  style="width:630px" clearable ></el-input>
								</el-form-item>
							</div>	
								<div class="qx_cursor_move clearfix">
									<el-form-item label="上传图片" prop="picUrl">
										<el-upload ref="upload" :action="uploadPicActionUrl" 
										:limit="photoLimit" :file-list="photoFileList" list-type="picture-card"
										:on-preview="handlePhotoPreview" :on-change="OnPhotoChange" 
										:on-remove="handlePhotoRemove" :on-exceed="handlePhotoExceed"
										:on-success="handleSuccess"
										accept="image/jpg,image/png,image/jpeg" :auto-upload="true" name="file">
										<i class="el-icon-plus" ></i>
											<div class="el-upload__tip" slot="tip">只能上传jpg/png文件，最多上传1张且单张图片不超过30M</div>
										</el-upload>
										<el-dialog :visible.sync="dialogPhotoVisible" append-to-body>
											<img width="100%" :src="dialogPhotoUrl" alt="">
										</el-dialog>										
									</el-form-item>
								</div>								
							</el-form> 
						</div>		
						<span slot="footer" class="dialog-footer">
							<el-button @click="cancel">取 消</el-button>
							<el-button type="primary" @click="submit" :disabled="buttonDisabled">提交</el-button>
						</span>
					</el-dialog>`,
        data() {
            var validateAddress = (rule, value, callback) => {
                value = this.groupforSet.province;
                if (value == null || value == '' || value == undefined) {
                    callback(new Error('请选择所在地！'));
                }
                callback();
            };
            return {
                groupforSet: {
                    source: '',
                    classify: '',
                    nameId: '',
                    price: '',
                    applyPerson: '',
                    applyTime: '',
                    inTime: '',
                    confirmPerson: "",
                    status: '',
                    batchFlag: "no",
                    count: '',
                    picUrl: '',
                    demo: '',
                    fileIds: [],
                    province: "",
                    city: "",
                    address: ""
                },
                applyPersonOption: [],
                confirmPersonOption: [],
                sourceOption: [],
                classifyOption: [],
                nameOption: [],
                statusOption: [],
                batchFlagOption: [{id: 'yes', name: '是'}, {id: 'no', name: '否'}],
                buttonDisabled: false,
                photoLimit: 1,
                dialogPhotoVisible: false,
                dialogPhotoUrl: '',
                uploadPicActionUrl: baseUrl + '/file/upload?module=stage',
                photoFileList: [],
                photoList: [],
                provinceListAll: [],
                cityListAll: [],
                rules: {
                    address: [{validator: validateAddress, trigger: ['blur', 'change']}],
                    source: [{required: true, message: '请选择采购渠道', trigger: 'blur'}],
                    classify: [{required: true, message: '请选择道具分类', trigger: 'blur'}],
                    nameId: [{required: true, message: '请选择道具名称', trigger: 'blur'}],
                    price: [
                        {required: true, message: '请输入价格', trigger: 'blur'},
                        {
                            pattern: /^(([1-9]{1}\d*)|(0{1}))(\.\d{1,2})?$/,
                            message: "请输入合法的金额数字，最多两位小数",
                            trigger: "change"
                        }
                    ],
                },
                currentUser: {}
            }
        },
        watch: {
            dialogEditStage: function (newVal, oldVal) {
                if (newVal) {
                    this.currentUser = getCurrentUserInfo();
                    this.buttonDisabled = false;
                    this.photoFileList = [];
                    this.photoList = [];
                    this.resetForm();
                    this.loadSelectItems();
                    this.loadCity();
                    this.groupforSet.id = this.editData.id;
                    this.groupforSet.source = this.editData.source;
                    this.groupforSet.classify = this.editData.classify;
                    this.groupforSet.nameId = this.editData.nameId;
                    this.groupforSet.price = this.editData.price;
                    this.groupforSet.applyPerson = this.editData.applyPerson;
                    this.groupforSet.inTime = this.editData.inTime;
                    this.groupforSet.imageList = this.editData.fileIds;
                    this.groupforSet.confirmPerson = this.editData.confirmPerson;
                    this.groupforSet.status = this.editData.status;
                    this.groupforSet.fileIds = this.editData.fileIds;
                    this.groupforSet.demo = this.editData.demo;
                    this.groupforSet.address = this.editData.address;
                    this.initNameOption(this.groupforSet.classify);
                    this.photoFileList = [];
                    if (this.groupforSet.fileIds && this.groupforSet.fileIds.length > 0) {
                        for (var i = 0; i < this.groupforSet.fileIds.length; i++) {
                            var obj = {};
                            obj.url = this.groupforSet.fileIds[i].path;
                            obj.id = this.groupforSet.fileIds[i].id;
                            obj.name = this.groupforSet.fileIds[i].name;
                            this.photoFileList.push(obj);
                        }
                    }
                    if (this.groupforSet.address != null && this.groupforSet.address != '') {
                        let arr = this.groupforSet.address.split(";");
                        this.groupforSet.province = arr[0];
                        if (arr.length == 2) {
                            this.groupforSet.city = arr[1];
                        }
                    }

                }
            }
        },
        methods: {
            loadCity() {
                getJsonData("json/city.json").then(response => {
                    this.provinceListAll = response.data;
                })
            },
            renderCity() {
                this.groupforSet.city = '';
                if (this.groupforSet.province.length > 0) {
                    this.cityListAll = this.provinceListAll.filter(item => item.name == this.groupforSet.province)[0].city;
                    this.citySelectAble = true;
                } else if (!this.groupforSet.province) {
                    this.citySelectAble = false;
                }
            },
            cancel() {
                this.resetForm();
                this.$emit('dialogEditStageFun');
            },
            loadSelectItems() {
                apiRequest("/stage/selectItems?company=" + this.currentUser.company, {method: 'get'}).then(response => {
                    if (response.status == '200') {
                        this.applyPersonOption = response.data.data.applyOption;
                        this.confirmPersonOption = response.data.data.confirmOption;
                        this.statusOption = response.data.data.statusOption;
                        this.sourceOption = response.data.data.sourceOption;
                        this.classifyOption = response.data.data.classifyOption;
                    }
                }).catch(error => {
                    console.log(error);
                })
            },
            initNameOption(val) {
                synchroRequest("/dict/find/children?parentId=" + val, {method: 'get'}).then(response => {
                    if (response.status == '200') {
                        this.nameOption = response.data.data;
                    }
                }).catch(error => {
                    console.log(error);
                })
            },

            handleClassifyChange(val) {
                this.groupforSet.nameId = "";
                if (val != '') {
                    apiRequest("/dict/find/children?parentId=" + val, {method: 'get'}).then(response => {
                        if (response.status == '200') {
                            this.nameOption = response.data.data;
                        }
                    }).catch(error => {
                        console.log(error);
                    })
                } else {
                    this.nameOption = [];
                }
            },
            resetForm() {
                if (this.$refs['groupforSet'] !== undefined) {
                    this.$nextTick(function () {
                        this.$refs['groupforSet'].clearValidate();
                    })
                }
            },
            submit() {
                this.$refs['groupforSet'].validate((valid) => {
                    if (valid) {
                        this.groupforSet.fileIds = this.photoList;
                        if (this.groupforSet.province != '') {
                            this.groupforSet.address = this.groupforSet.province;
                            if (this.groupforSet.city != '') {
                                this.groupforSet.address = this.groupforSet.address + ";" + this.groupforSet.city;
                            }
                        } else {
                            this.groupforSet.address = '';
                        }
                        this.buttonDisabled = true;
                        let opt = {
                            method: 'post',
                            data: JSON.stringify(this.groupforSet),
                        };
                        apiRequest("/stage/update", opt).then(response => {
                            if (response.status == '200') {
                                this.buttonDisabled = false;
                                this.cancel();
                                this.$emit('refresh');
                                this.$notify({
                                    title: '提示',
                                    dangerouslyUseHTMLString: true,
                                    message: '保存成功!',
                                    postion: 'bottom-right',
                                    type: 'success',
                                    duration: 2000
                                })
                            } else {
                                this.$notify({
                                    title: '提示',
                                    dangerouslyUseHTMLString: true,
                                    message: '保存失败!',
                                    postion: 'bottom-right',
                                    type: 'warning',
                                    duration: 2000
                                })
                            }
                        }).catch(error => {
                            console.log(error);
                        })
                    }
                })

            },
            dateToString: function (date) {
                var year = date.getFullYear();
                var month = (date.getMonth() + 1).toString();
                var day = (date.getDate()).toString();
                if (month.length == 1) {
                    month = "0" + month;
                }
                if (day.length == 1) {
                    day = "0" + day;
                }
                var dateTime = year + "-" + month + "-" + day;
                return dateTime;
            },
            handlePhotoPreview(file) {
                this.dialogPhotoUrl = file.url;
                this.dialogPhotoVisible = true;
            },
            OnPhotoChange(file, fileList) {
                let isType = file.type === 'image/jpeg' || 'image/png' || 'image/jpg'
                let isLt5M = file.size / 1024 / 1024 < 30
                if (!isType) {
                    this.$message.error('上传图片只能是 JPG 格式!');
                    fileList.pop()
                }
                if (!isLt5M) {
                    this.$message.error('上传图片大小不能超过 30MB!');
                    fileList.pop()
                }
                this.photoFileList = fileList;
            },
            handleSuccess(res, file) {
                this.photoList.push(res.data);
            },
            handlePhotoRemove(file, fileList) {
                var id = file.id;
                if (file.response && file.response.data) {
                    id = file.response.data.id;
                }
                if (id) {
                    apiRequest("/file/delete?module=stage&id=" + id, {method: 'delete'}).then(response => {
                        if (response.status == '200') {
                            this.groupforSet.fileIds.remove(response.data);
                        }
                    }).catch(error => {
                        console.log(error);
                    })
                }
                this.photoFileList = fileList;
            },
            handlePhotoExceed(files, fileList) {
                this.$message.warning(`当前限制选择 1 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`);
            },

        }
    }
    return editStage
})
