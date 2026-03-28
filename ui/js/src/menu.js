define(['js/src/system/tableUser.js', 'js/src/system/tableRole.js',
    'js/src/customer/tableCustomer.js',
    'js/src/actor/tableActor.js', 'js/src/actor/tablePay.js', 'js/src/picture/tablePicture.js',
    'js/src/video/tableVideo.js', 'js/src/channel/tableChannel.js', 'js/src/system/tableDict.js',
    'js/src/system/tableOrg.js', 'js/src/welcomePage.js',
    'js/src/stage/tableStageManage.js',
    'js/src/stage/tableStage.js',
    'js/src/system/tableReport.js'

], function (tableUser, tableRole, tableCustomer, tableActor, tablePay, tablePicture,
             tableVideo, tableChannel, tableDict, tableOrg, welcomePage, tableStageManage, tableStage, tableReport) {
    var App = {
        template: `<div id="app" class="qx_main" @click="clickValidate" @mouseover="checkOverTime">
			<el-container class="qx_btvd_container">
				<el-header>
					<div class="qx_header_top">
						<div class="qx_logo" >
						<!--	<img src="images/logo.png">-->
							<div class="fl" style="margin-top:10px">
								<h3 >小视频统筹管理系统</h3>							
							</div>
						</div>
						<div class="qx_right" style="margin-top:10px">
							<ul class="qx_topnav clearfix">
								<li>	
								</li>
								<li>
									<el-dropdown trigger="hover" class="cpoin">
										<el-tooltip class="item" effect="dark" content="用户信息" placement="bottom">
											<span class="el-dropdown-link">
												<i class="fa fa-user"></i> {{currentUser.name}}
											</span>
										</el-tooltip>
										<el-dropdown-menu slot="dropdown" class="qx_dropdown">
											<el-dropdown-item icon="el-icon-key"><el-button class="qx_topbtn" @click="modifyPwd">个人设置</el-button></el-dropdown-item>	
											<el-dropdown-item icon="el-icon-right"><el-button class="qx_topbtn" @click="logout">退出登陆</el-button></el-dropdown-item>								
										</el-dropdown-menu>
									</el-dropdown>
								</li>
							</ul>
							<el-dialog title="个人设置" :visible.sync="dialogVisible" :close-on-click-modal="false" width="30%" center>
								<el-form :model="changepasswordForm" :rules="rules" ref="changepasswordForm" label-width="100px" size="small" class="plr30">
									<el-form-item label="用户名" prop="username">
									    <el-input v-model="changepasswordForm.username"  placeholder="用户名"></el-input>
									</el-form-item>
									<!--<el-form-item label="原密码" prop="originalPassword">
									    <el-input type="password" v-model="changepasswordForm.originalPassword"  placeholder="原密码"></el-input>
									</el-form-item>-->
									<el-form-item label="新密码" prop="newPassword">
									    <el-input type="password" v-model="changepasswordForm.newPassword"  placeholder="新密码"></el-input>
									</el-form-item>
									<el-form-item label="确认新密码" prop="newPasswordConfirm">
									    <el-input type="password" v-model="changepasswordForm.newPasswordConfirm"  placeholder="确认新密码"></el-input>
									</el-form-item>
									<el-form-item label="Email" prop="email">
										<el-input v-model="changepasswordForm.email"  placeholder="请输入邮箱"></el-input>
									</el-form-item>
									<el-form-item label="手机号" prop="phone">
										<el-input v-model="changepasswordForm.phone"  placeholder="请输入手机号"></el-input>
									</el-form-item>
								</el-form>
								<span slot="footer" class="dialog-footer">
									<el-button @click="cancelPwd">取 消</el-button>
									<el-button type="primary" @click="submitPassword">确 定</el-button>
								</span>
							</el-dialog>
						</div>
					</div>
					<div class="qx_header_bottom">
					</div>	
				</el-header>
				<el-container class="pr">
					<el-radio-group v-model="isCollapse" @change="toggleName" class="pabottom">
						<el-radio-button v-if="display" :label="true">{{open}}</el-radio-button>
						<el-radio-button v-else :label="false">{{close}}</el-radio-button>
					</el-radio-group>
					<div class="qx_bg_color" @contextmenu.prevent>
						<!--el-scrollbar-->
						<div class="qx_overx_hidden">
							<!--element ui滚动条-->
							<el-menu default-active="welcomePage" class="el-menu-vertical-demo" unique-opened="true" @open="handleOpen" @close="handleClose" :collapse="isCollapse"
							 background-color="#27334f" text-color="#fff" active-text-color="#409efe">
							 	<el-menu-item index="welcomePage">
									<div data-value="welcomePage" @click="addTab" @click.right="selectFun">
										<i data-value="welcomePage" class="fa fa-home fa-fw" :class="{t_orange:isFirst==='welcomePage'}"></i>
										<span data-value="welcomePage" slot="title">首页</span>
									</div>
								</el-menu-item> 
								<el-menu-item index="tableChannel" v-if="currentUser.username=='admin'||(currentUser.menuPermits.channel&&currentUser.menuPermits.channel>0)">
									<div data-value="tableChannel" @click="addTab" @click.right="selectFun">
										<i data-value="tableChannel" class="fa fa-suitcase" :class="{t_orange:isFirst==='tableChannel'}"></i>
										<span data-value="tableChannel" slot="title">渠道管理</span>
									</div>
								</el-menu-item>							 
								<!--菜单属性、可以添加样式：-->
								<el-menu-item index="tableCustomer" v-if="currentUser.username=='admin'||(currentUser.menuPermits.customer&&currentUser.menuPermits.customer>0)">
									<div data-value="tableCustomer" @click="addTab" @click.right="selectFun">
										<i data-value="tableCustomer" class="fa fa-users" :class="{t_orange:isFirst==='tableCustomer'}"></i>
										<span data-value="tableCustomer" slot="title">客户管理</span>
									</div>
								</el-menu-item>
								<el-submenu index="1" v-if="currentUser.username=='admin'||(currentUser.menuPermits.actor&&currentUser.menuPermits.actor>0)">
									<template slot="title">
										<i class="fa fa-film"></i>
										<span slot="title">演员管理</span>
									</template>
									<el-menu-item-group>
											<el-menu-item index="tableActor"  v-if="currentUser.username=='admin'||(currentUser.menuPermits.actor&&currentUser.menuPermits.actor>0)"><div data-value="tableActor" @click="addTab" @click.right="selectFun"><i class="fa fa-circle-thin qx_icontwo" :class="{t_orange:isFirst==='tableActor'}"></i> 演员查看</div></el-menu-item>
											<el-menu-item index="tablePay"    v-if="currentUser.username=='admin'||(currentUser.menuPermits.actor&&currentUser.menuPermits.actor>2)"><div data-value="tablePay" @click="addTab" @click.right="selectFun"><i class="fa fa-circle-thin qx_icontwo" :class="{t_orange:isFirst==='tablePay'}"></i> 演员增加</div></el-menu-item>
									</el-menu-item-group>
								</el-submenu>							

								<el-menu-item index="tablePicture" v-if="currentUser.username=='admin'||(currentUser.menuPermits.picture&&currentUser.menuPermits.picture>0)">
								<div data-value="tablePicture" @click="addTab" @click.right="selectFun">
									<i data-value="tablePicture" class="fa fa-photo" :class="{t_orange:isFirst==='tablePicture'}"></i>
									<span data-value="tablePicture" slot="title">图片管理</span>
								</div>
							</el-menu-item>
							<el-menu-item index="tableVideo" v-if="currentUser.username=='admin'||(currentUser.menuPermits.video&&currentUser.menuPermits.video>0)">
								<div data-value="tableVideo" @click="addTab" @click.right="selectFun">
									<i data-value="tableVideo" class="fa fa-video-camera" :class="{t_orange:isFirst==='tableVideo'}"></i>
									<span data-value="tableVideo" slot="title">视频管理</span>
								</div>
							</el-menu-item>
							<el-submenu index="3" v-if="currentUser.username=='admin'||(currentUser.menuPermits.stage&&currentUser.menuPermits.stage>0)">
								<template slot="title">
									<i class="fa fa-shopping-bag"></i>
									<span slot="title">道具管理</span>
								</template>
								<el-menu-item-group>
										<el-menu-item index="tableStage"  v-if="currentUser.username=='admin'||(currentUser.menuPermits.stage&&currentUser.menuPermits.stage>0)"><div data-value="tableStage" @click="addTab" @click.right="selectFun"><i class="fa fa-circle-thin qx_icontwo" :class="{t_orange:isFirst==='tableStage'}"></i> 道具查看</div></el-menu-item>
										<el-menu-item index="tableStageManage"    v-if="currentUser.username=='admin'||(currentUser.menuPermits.stage&&currentUser.menuPermits.stage>2)"><div data-value="tableStageManage" @click="addTab" @click.right="selectFun"><i class="fa fa-circle-thin qx_icontwo" :class="{t_orange:isFirst==='tableStageManage'}"></i> 道具增加</div></el-menu-item>
								</el-menu-item-group>
							</el-submenu>		
							<el-submenu index="2" v-if="currentUser.username=='admin'||(currentUser.menuPermits.system&&currentUser.menuPermits.system>0)">
									<template slot="title">
										<i class="fa fa-pencil-square"></i>
										<span slot="title">系统管理</span>
									</template>
									<el-menu-item-group>
											<el-menu-item index="tableUser"><div data-value="tableUser" @click="addTab" @click.right="selectFun"><i class="fa fa-circle-thin qx_icontwo" :class="{t_orange:isFirst==='tableUser'}"></i> 用户管理</div></el-menu-item>
											<el-menu-item index="tableRole"><div data-value="tableRole" @click="addTab" @click.right="selectFun"><i class="fa fa-circle-thin qx_icontwo" :class="{t_orange:isFirst==='tableRole'}"></i> 角色管理</div></el-menu-item>
											<el-menu-item index="tableOrg"><div data-value="tableOrg" @click="addTab" @click.right="selectFun"><i class="fa fa-circle-thin qx_icontwo" :class="{t_orange:isFirst==='tableOrg'}"></i> 分组管理</div></el-menu-item>
											<el-menu-item index="tableDict"><div data-value="tableDict" @click="addTab" @click.right="selectFun"><i class="fa fa-circle-thin qx_icontwo" :class="{t_orange:isFirst==='tableDict'}"></i> 字典管理</div></el-menu-item>
											<el-menu-item index="tableReport"><div data-value="tableReport" @click="addTab" @click.right="selectFun"><i class="fa fa-circle-thin qx_icontwo" :class="{t_orange:isFirst==='tableReport'}"></i> 数据统计</div></el-menu-item>
									</el-menu-item-group>
							</el-submenu>
							</el-menu>
						</div>
					</div>	
					<el-main class="qx_main_outbox">
						<!--主体区域-->
						<el-tabs class="qx_tabtop" v-model="activeName"  type="card" closable @tab-remove="removeTab" @tab-click="clickTab">
						  <el-tab-pane v-for="(item,index) in pageArrays" :key="item.name" :title="item.title" :name="item.name">
							<span slot="label"><i @contextmenu.prevent @click.right="rightClick" :data-value="item.name" >{{item.title}}</i></span>
						  </el-tab-pane>
						</el-tabs>
						<div class="qx_main_tab">
							<component :is="sectionHeaderHtml" @addChildTabs=addChildTabs @closeTabs=closeTabs ></component>
						</div>	
					</el-main>
				</el-container>
			</el-container>
			
			<div id="menu" v-show="initMenu">
				<el-button size="mini" @click="firstPageFun">设置为默认首页</el-button>
			</div>
			
			<div id="menuTab" class="rightTab" v-show="rightTabs">
				<el-button size="mini" @click="clearTabs">关闭所有页面</el-button>
				<el-button size="mini" @click="clearOtherTabs">关闭其他页面</el-button>
			</div>
		</div>`,
        components: {
            tableUser, //用户管理列表
            tableRole, //角色管理列表
            tableCustomer, //客户管理
            tableActor,
            tablePay,
            tablePicture,
            tableVideo,
            tableChannel,
            tableDict,
            tableOrg,
            welcomePage,
            tableStageManage,
            tableStage,
            tableReport
        },
        mounted() {
            this.activeName = this.firstPage
            this.sectionHeaderHtml = this.firstPage
        },
        data: function () { //数据
            var validatePass = (rule, value, callback) => {
                this.$refs['changepasswordForm'].clearValidate();
                if (value === '') {
                    callback(new Error('请输入密码'));
                } else {
                    if (this.changepasswordForm.newPasswordConfirm !== '') {
                        this.$refs.changepasswordForm.validateField('newPasswordConfirm');
                    }
                    callback();
                }
            };
            var validatePass2 = (rule, value, callback) => {
                this.$refs['changepasswordForm'].clearValidate();
                if (value === '') {
                    callback(new Error('请再次输入密码'));
                } else if (value !== this.changepasswordForm.newPassword) {
                    callback(new Error('两次输入密码不一致!'));
                } else {
                    callback();
                }
            };
            var validateOriginalPassword = (rule, value, callback) => {
                if (value != '') {
                    this.$refs['changepasswordForm'].clearValidate();
                    apiRequest('/user/validate/password?username=' + this.changepasswordForm.username + "&password=" + this.changepasswordForm.originalPassword, {method: 'get'}).then(res => {
                        if (res.status == '200' && res.data.data == 0) {
                            callback(new Error('原始密码不正确!'));
                        } else {
                            callback();
                        }
                    });
                }
            };
            validateEmailRepeat = (rule, value, callback) => {
                this.$refs['changepasswordForm'].clearValidate("email");
                if (value != null && value != '') {
                    apiRequest('/user/find/email?id=' + this.currentUser.id + '&email=' + value.trim(), {method: 'get'}).then(res => {
                        if (res.status == '200' && res.data.data > 0) {
                            callback(new Error("邮箱已存在"));
                        } else {
                            callback();
                        }

                    });
                } else {
                    callback();
                }
            };
            return {
                currentTime: new Date().getTime(),
                sectionHeaderHtml: "",
                //竖行导航菜单
                isCollapse: false, //导航菜单初始时是状态
                visible: false,
                display: true,
                open: "<",
                close: ">",
                dialogVisible: false, //修改密码弹窗
                visibleTz: false, //通知
                visibleGg: false, //公告
                visibleLs: false, //访问历史
                inputsearch: '', //模糊查询
                changepasswordForm: {
                    username: '',
                    originalPassword: '',
                    newPassword: '',
                    newPasswordConfirm: '',
                    email: '',
                    phone: ''
                },
                activeIndex: '',
                rules: {
                    //	originalPassword: [{required: true,message: '请输入原始密码',trigger: 'blur'},{validator:validateOriginalPassword,trigger:'blur'}],
                    newPassword: [{
                        required: true,
                        validator: validatePass,
                        trigger: 'blur'
                    }, {pattern: /^[0-9a-zA-Z_]{1,30}$/, message: '必须为字母、数字或者下划线', trigger: 'blur'}],
                    newPasswordConfirm: [{required: true, validator: validatePass2, trigger: 'blur'}],
                    email: [{
                        type: 'email',
                        message: '请输入正确的邮箱地址',
                        trigger: ['blur', 'change']
                    }, {validator: validateEmailRepeat, trigger: 'blur'}],
                    phone: [{pattern: /^\d{11,11}$/, message: '必须为长度11的数字值', trigger: 'blur'}]//手机号验证
                },
                //右键弹窗
                initMenu: false,
                //右键选择的准备赋值默认页面数据
                isSelec: "",
                //默认首页
                isFirst: "first",

                //tabs
                activeName: "welcomePage",
                firstPage: "welcomePage", //代表设置为首页的页面
                pageArrays: [{
                    title: "首页",
                    name: "welcomePage"
                }],
                rightTabs: false,
                isRemoveSelctTab: "",
                currIndex: -1,
                currentUser: {},
                timer: null,
                timeOut: 60 * 60 * 1000,
            }
        },
        created() {
            this.currentUser = getCurrentUserInfo();
            this.timer = setInterval(this.checkLogout, 1000);
        },
        beforeDestroy() {
            clearInterval(this.timer);
            this.timer = null;
        },
        methods: { //方法
            checkOverTime() {
                let currentTime = this.currentTime;
                let lastTime = new Date().getTime();

                if (lastTime - currentTime > this.timeOut) {
                    // 未操作页面，跳转登录页面
                    this.currentTime = new Date().getTime();
                    this.logout();
                } else {
                    this.currentTime = new Date().getTime();
                }
            },
            checkLogout() {
                let currentTime = this.currentTime;
                let lastTime = new Date().getTime();
                if (lastTime - currentTime > this.timeOut) {
                    // 未操作页面，跳转登录页面
                    this.currentTime = new Date().getTime();
                    this.logout();
                }
            },
            clickValidate() {
                this.initMenu = false;
                this.rightTabs = false
                apiRequest("/checkLogin?username=" + this.currentUser.username + "&token=" + this.currentUser.token, {method: 'get'}).then(response => {
                    if (response.data.status != '200') {
                        this.$notify({
                            title: '提示',
                            dangerouslyUseHTMLString: true,
                            message: response.data.msg,
                            postion: 'bottom-right',
                            type: 'success',
                            duration: 2000
                        })
                        this.logout();
                    }
                })
            },
            modifyPwd() {
                this.dialogVisible = true;
                this.changepasswordForm.username = this.currentUser.username;
                apiRequest("/user/info?id=" + this.currentUser.id, {method: 'get'}).then(response => {
                    if (response.data.status == '200') {
                        this.changepasswordForm.email = response.data.data.email;
                        this.changepasswordForm.phone = response.data.data.phone;
                        this.changepasswordForm.originalPassword = response.data.data.password;
                    }
                })
            },
            submitPassword() {
                this.$refs['changepasswordForm'].validate((valid) => {
                    if (valid) {
                        let user = {
                            id: this.currentUser.id,
                            password: this.changepasswordForm.newPasswordConfirm,
                            email: this.changepasswordForm.email,
                            phone: this.changepasswordForm.phone
                        };
                        let opt = {
                            method: 'post',
                            data: JSON.stringify(user)
                        };
                        apiRequest("/user/update/password", opt).then(response => {
                            if (response.status == '200') {
                                this.cancelPwd();
                                this.$notify({
                                    title: '提示',
                                    dangerouslyUseHTMLString: true,
                                    message: '修改成功!',
                                    postion: 'bottom-right',
                                    type: 'success',
                                    duration: 2000
                                })
                                this.logout();

                            } else {
                                this.$notify({
                                    title: '提示',
                                    dangerouslyUseHTMLString: true,
                                    message: '修改失败!',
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
            cancelPwd() {
                if (this.$refs['changepasswordForm'] !== undefined) {
                    this.$refs['changepasswordForm'].resetFields();
                    this.$nextTick(function () {
                        this.$refs['changepasswordForm'].clearValidate();
                    })
                }
                this.dialogVisible = false;
            },
            handleOpen(key, keyPath) { //展开指定的 sub-menu
                console.log(key, keyPath);
            },
            handleClose(key, keyPath) { //收起指定的 sub-menu
                console.log(key, keyPath);
            },
            toggleName: function () { //点击切换展开，收缩按钮
                if (this.display === true) {
                    this.display = false;
                } else {
                    this.display = true;
                }
            },
            handleSelect(key, keyPath) {
                console.log(key, keyPath);
            },
            selectFun(e) {
                e.preventDefault();
                console.log($(e.target).data("value"))
                this.initMenu = true
                $('#menu').css({
                    'top': e.y - 20,
                    'left': e.x
                });
                this.isSelec = $(e.target).data("value")
            },

            firstPageFun() {
                console.log(this.isFirst)
                this.initMenu = false
                this.isFirst = this.isSelec
                this.firstPage = this.isSelec
                this.pageArrays = this.pageArrays.filter(item => item.name != this.firstPage)
                this.activeName = this.firstPage
                this.sectionHeaderHtml = this.firstPage
            },

            //tabs
            rightClick(even) {
                console.log("right:", $(even.target).data("value"))
                this.isRemoveSelctTab = $(even.target).data("value")
                this.rightTabs = true
                $('#menuTab').css({
                    'top': even.y - 0,
                    'left': even.x
                });
            },
            removeTab(even) {
                console.log("removeTab:", even)
                if (even === this.firstPage) {
                    this.$message({
                        showClose: true,
                        message: '首页不能删除',
                        type: 'warning'
                    });

                    return
                }
                this.pageArrays = this.pageArrays.filter((item, index) => {
                    if (item.name != even) {
                        //console.log("index:",index)
                        return true
                    } else {
                        this.currIndex = index - 1;
                        //console.log("this.currIndex:",this.currIndex)
                        return false
                    }

                })

                if (even === this.sectionHeaderHtml) {

                    if (this.currIndex != -1) {
                        this.activeName = this.pageArrays[this.currIndex].name
                        this.sectionHeaderHtml = this.pageArrays[this.currIndex].name
                    } else {
                        this.activeName = this.firstPage
                        this.sectionHeaderHtml = this.firstPage
                    }

                }

            },
            addTab(even) {
                let val = $(even.target).closest("div")
                let data = val.data("value")
                let text = val[0].textContent

                this.addChildTabs(data, text);
            },

            addChildTabs(data, text) {
                if (data === this.firstPage) {
                    this.activeName = this.firstPage
                    this.sectionHeaderHtml = data

                    return
                }

                let testArray = this.pageArrays.filter(item => item.name === data)
                if (testArray.length > 0) {
                    this.activeName = data
                    this.sectionHeaderHtml = data
                    return;
                }
                this.pageArrays.push({
                    title: text,
                    name: data
                })
                this.activeName = data;
                this.sectionHeaderHtml = data;
            },
            clickTab(event) {
                this.activeName = event.name;
                this.sectionHeaderHtml = event.name;
            },
            clearTabs() {
                this.pageArrays.length = 0;
                this.rightTabs = false;
                this.activeName = this.firstPage;
                this.sectionHeaderHtml = this.firstPage;
            },
            clearOtherTabs() {
                console.log("clearOtherTabs:", this.isRemoveSelctTab)
                this.pageArrays = this.pageArrays.filter(item => item.name === this.isRemoveSelctTab)
                this.rightTabs = false
                this.activeName = this.isRemoveSelctTab;
                this.sectionHeaderHtml = this.isRemoveSelctTab;
            },
            closeTabs(page, tabPage) {
                if (page == this.firstPage) {
                    this.$message({
                        showClose: true,
                        message: '首页不能删除',
                        type: 'warning'
                    })
                }
                this.pageArrays = this.pageArrays.filter((item, index) => {
                    if (item.name != page) {
                        //console.log("index:",index)
                        return true
                    } else {
                        this.currIndex = index - 1;
                        //console.log("this.currIndex:",this.currIndex)
                        return false
                    }
                })

                let arr = this.pageArrays.filter(item => item.name === tabPage)
                if (arr.length > 0) {
                    this.activeName = tabPage
                    this.sectionHeaderHtml = tabPage
                } else if (this.firstPage === tabPage) {
                    this.activeName = this.firstPage
                    this.sectionHeaderHtml = this.firstPage
                } else {
                    if (this.currIndex != -1) {
                        this.activeName = this.pageArrays[this.currIndex].name
                        this.sectionHeaderHtml = this.pageArrays[this.currIndex].name
                    } else {
                        this.activeName = this.firstPage
                        this.sectionHeaderHtml = this.firstPage
                    }
                }
            },
            logout() {
                // apiRequest("/logout?username=" + this.currentUser.username, {method: 'get'}).then(response => {
                //     if (response.status == '200') {
                //
                //     }
                // })
                window.sessionStorage.clear();
                var href = window.location.href;
                var logout = href.substring(0, href.lastIndexOf("/")) + "/login";
                window.location.href = logout;
            }
        }
    }

    return App
})
