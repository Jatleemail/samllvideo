define([], function () {
    var App = {
        name: "个人设置",
        template: `<div class="qx_btvd_container">
			<el-form :model="passwordForm" :rules="rules" ref="passwordForm" label-width="100px" size="small" class="qx_w400_auto">
				<el-form-item label="旧密码" prop="oldpass">
				    <el-input type="password" v-model="passwordForm.oldpass" autocomplete="off" clearable></el-input>
				</el-form-item>
				<el-form-item label="新密码" prop="pass">
				    <el-input type="password" v-model="passwordForm.pass" autocomplete="off" clearable></el-input>
				</el-form-item>
				<el-form-item label="确认密码" prop="checkPass">
				    <el-input type="password" v-model="passwordForm.checkPass" autocomplete="off" clearable></el-input>
				</el-form-item>
				<el-form-item>
				    <el-button type="primary" @click="submitForm01('passwordForm')">保存</el-button>
				</el-form-item>
			</el-form>
		</div>`,
        components: {},
        data() {
            var validatePass = (rule, value, callback) => {
                if (value === '') {
                    callback(new Error('请输入新密码'));
                } else {
                    if (this.passwordForm.checkPass !== '') {
                        this.$refs.passwordForm.validateField('checkPass');
                    }
                    callback();
                }
            };
            var validatePass2 = (rule, value, callback) => {
                if (value === '') {
                    callback(new Error('请再次输入新密码'));
                } else if (value !== this.passwordForm.pass) {
                    callback(new Error('两次输入密码不一致!'));
                } else {
                    callback();
                }
            };
            return {
                userForm: {
                    username: 'admin0001',
                    username01: '',
                    phone: '',
                    email: '',
                    textarea: '',
                },
                passwordForm: {
                    oldpass: '',
                    pass: '',
                    checkPass: '',
                },
                rules: {
                    oldpass: [{
                        required: true,
                        message: '请输入旧密码',
                        trigger: 'blur',
                    }],
                    pass: [{
                        required: true,
                        validator: validatePass,
                        trigger: 'blur',
                    }],
                    checkPass: [{
                        required: true,
                        validator: validatePass2,
                        trigger: 'blur',
                    }],
                    email: [{type: 'email', message: '请输入正确的邮箱地址', trigger: ['blur', 'change']}],
                    code: [{pattern: /^\d{0,7}$/, message: '必须为数字值', trigger: 'blur'}],//邮政编码验证
                    phone: [//手机号验证
                        {pattern: /^\d{11,11}$/, message: '必须为长度11的数字值', trigger: 'blur'},
                    ],
                },
            }
        },
        methods: {
            submitForm(formName) {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        alert('submit!');
                    } else {
                        console.log('error submit!!');
                        return false;
                    }
                });
            },
            submitForm01(formName) {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        alert('submit!');
                    } else {
                        console.log('error submit!!');
                        return false;
                    }
                });
            },

        }
    }

    return App
})
