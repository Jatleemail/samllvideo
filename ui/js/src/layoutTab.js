const root = document.createElement('div')
document.body.appendChild(root)

require(['js/src/login.js'], function(Login) {
	var Main = {
		template: `<router-view ref='viewChild'></router-view>`,
	}
	
	const router = new VueRouter({
	  routes: [
	    // 动态路径参数 以冒号开头
		{ path: '/', redirect: '/login'},//默认跳转
	    { path: '/home', component: tabApp },//admin用户登录后列表
	    { path: '/login', component: Login },//登录页面
	  ]
	})
	
	
	router.beforeEach((to, from, next) => {
	  if (to.path === '/login') {
	    next();
	  } else {
	    let token = sessionStorage.getItem('token');
		console.log(token);
	    if (!token) {
	      next('/login');
	    } else {
	      next();
	    }
	  }
	});
	
	new Vue({
		router,
		render: (h) => h(Main)
	}).$mount(root);
})