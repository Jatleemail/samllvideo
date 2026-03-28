define([], function(Menu) {
	var App = {
		template: `<div id="app" class="sh_main">
			<el-container class="sh_btsm_login">
				<div class="sh_login_box">
					<p class="title">小视频统筹管理系统</p>
					<el-form ref="form" :rules="rules" :model="form" label-width="0px" style="margin-top:40px;">
						<el-form-item label="" prop="username">
							<el-input placeholder="请输入用户名" prefix-icon="el-icon-user" v-model="form.username" clearable></el-input>
						</el-form-item>
						<el-form-item label="" prop="password">
							<el-input placeholder="请输入密码" prefix-icon="el-icon-unlock" v-model="form.password" 
							@keyup.enter.native="submitForm"
							show-password clearable></el-input>
						</el-form-item>
						<el-form-item>
							<el-button type="primary"  class="btn_submit" @click="submitForm" style="width:100%">登录</el-button>
						</el-form-item>
					</el-form>
					<el-button type="text" class="sh_forget_pwd fr" @click="openfpassword">忘记密码?</el-button>
				</div>
				<div class="sh_login_footer">
					
				</div>
			</el-container>
		</div>
		`,
		data() {
			return {
				form: {
					username: '',
					password: '',
				},
				rules: {
					username: [{required: true,message: '请输入用户名',trigger: 'blur'}],
					password: [{required: true,message: '请输入密码',trigger: 'blur'}]
				}
			}
		},
		methods: { 
			submitForm() {
				let _this = this;
				this.$refs['form'].validate((valid) => {
					if (valid) {
						let opt={
							method:'post',
							data: JSON.stringify(this.form)
						};
						apiRequest("/login",opt).then(response=>{
							if(response.status=='200'){
								if(response.data.msg!="succ"){
									this.$alert(response.data.msg, "提示", {
										confirmButtonText: "确定",
										type: "warning",
										dangerouslyUseHTMLString:true
									});
								}else{
									sessionStorage.setItem("userinfo",JSON.stringify(response.data.data));
									sessionStorage.setItem("token",response.data.data.token);
									this.$router.push('/home');
								}
							}
						})
					} else {
						this.$alert("登录异常！", "提示", {
							confirmButtonText: "确定",
							type: "warning",
							dangerouslyUseHTMLString:true
						});
						
					}
				});
			},
			openfpassword() {
				apiRequest("/user/admin",{method:'get'}).then(response=>{
					if(response.status=='200'){
						var phone=response.data.data.phone;
						var email=response.data.data.email;
						phone=phone!=null?phone:'';
						email=email!=null?email:'';
						var msg="<p>请联系系统管理员进行密码处理,<p> <p> 联系电话："+phone+",</p><p>邮  箱："+email+"</p>";
						this.$alert(msg, "提示", {
							confirmButtonText: "确定",
							type: "warning",
							dangerouslyUseHTMLString:true
						});
					}

				})
			}

		}
	}

	return App
})
