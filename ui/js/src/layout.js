define([], function () {
  "use strict";

  function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

  const root = document.createElement('div');
  document.body.appendChild(root);
  var Main = {
    template: `<router-view ref='viewChild' :key="key" ></router-view>`,

    data() {
      return {
        
      };
    },

    computed: {
      key() {
        return this.$route.path;
      }
    }, 
  };
  const router = new VueRouter({
    routes: [// 动态路径参数 以冒号开头
    {
      path: '/',
      redirect: '/login'
    } //登录页面
    //{ path: '/puser', component: PortalUser }//一般用户登录后列表	
    ]
  });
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
    render: h => h(Main)
  }).$mount(root);
});