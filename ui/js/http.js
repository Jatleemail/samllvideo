const router = new VueRouter();
const refreshTime = 300000;
const baseUrl = (window.localStorage.getItem("baseUrl") || "http://localhost:8081/smallvideo").replace(/\/+$/, '');
axios.defaults.timeout = 100000;
axios.defaults.baseUrl = baseUrl;
Vue.prototype.$axios = axios;

function apiRequest(url, options) {
    let opt = options;
    return new Promise((resolve, reject) => {
        axios({
            method: opt.method || 'get',
            url: baseUrl + url,
            params: opt.params || {},
            data: opt.data || {},
            responseType: opt.responseType || 'json',
            headers: opt.headers || opt.method === 'post' ? {'Content-Type': 'application/json'} : {}
        }).then(response => {
            resolve(response);
        }).catch(function (error) {
            console.log(error);
            reject(error);
        });
    })

}

function synchroRequest(url, options) {
    let opt = options;
    return new Promise((resolve, reject) => {
        axios({
            method: opt.method || 'get',
            url: baseUrl + url,
            params: opt.params || {},
            data: opt.data || {},
            async: false,
            responseType: opt.responseType || 'json',
            headers: opt.headers || opt.method === 'post' ? {'Content-Type': 'application/json'} : {}
        }).then(response => {
            resolve(response);
        }).catch(function (error) {
            console.log(error);
            reject(error);
        });
    })
}

function getJsonData(url) {
    return new Promise((resolve, reject) => {
        axios({
            method: 'get',
            url: url,
            dataType: 'json',
            crossDomain: true,
            cache: false,
            headers: {'Content-Type': 'application/json'}
        }).then(response => {
            resolve(response);
        }).catch(function (error) {
            console.log(error);
            reject(error);
        });
    })
}

function getCurrentUserInfo() {
    let user = window.sessionStorage.getItem("userinfo");
    if (user) {
        let userInfo = JSON.parse(user);
        return userInfo;
    } else {
        return null;
    }
}