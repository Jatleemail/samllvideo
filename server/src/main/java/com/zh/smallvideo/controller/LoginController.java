package com.zh.smallvideo.controller;


import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.UserInfo;
import com.zh.smallvideo.service.UserInfoService;
import com.zh.smallvideo.util.Base64Util;
import com.zh.smallvideo.util.IpUtil;
import com.zh.smallvideo.util.JwtHelper;
import org.junit.platform.commons.util.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;

@RestController
public class LoginController {

    private static final Logger logger = LoggerFactory.getLogger(LoginController.class);

    @Autowired
    private UserInfoService userInfoService;


    @PostMapping(value = "/login")
    @ResponseBody
    public RespBean validateLogin(HttpServletRequest request, @RequestBody UserInfo userInfo) {
        try {
            UserInfo u = userInfoService.findUserDetailByUsername(userInfo.getUsername());
            if (u == null) {
                return RespBean.succ("用户名不存在！", null);
            }
            String pwd = userInfo.getPassword();
            String base64Pwd = Base64Util.decryptBASE64(u.getPassword());
            if (!base64Pwd.equals(pwd)) {
                return RespBean.succ("密码错误！", null);
            } else {
                String ip = IpUtil.getIpAddr(request);
                String token = JwtHelper.createJWT(u);
                u.setToken(token);
                logger.error("用户:{}，在{}登录,token:{}", u.getUsername(), ip, token);
                userInfoService.updateUserLoginIpAndToken(u.getUsername(), ip, token);
                return RespBean.succ("succ", u);
            }
        } catch (Exception e) {
            logger.error("校验密码错误{}", e);
            return RespBean.error(e.getMessage());
        }

    }


    @GetMapping({"/logout"})
    public RespBean logout(@RequestParam String username) {
        try {
            userInfoService.updateUserLoginIpAndToken(username, "", "");
            return RespBean.succ("succ");
        } catch (Exception e) {
            logger.error("用户登出异常{}", e);
            return RespBean.error(e.getMessage());
        }
    }

    @GetMapping("/checkLogin")
    public RespBean checkLogin(HttpServletRequest request) {
        String username = request.getParameter("username");
        UserInfo userInfo = userInfoService.findUserByUsername(username);
        if (userInfo != null) {
            String ip = userInfo.getIp();
            String currentIp = IpUtil.getIpAddr(request);
            if (StringUtils.isNotBlank(ip) && !ip.equals(currentIp)) {
                logger.error("请注意：当前请求ip:{}与登录的ip:{}不一致", currentIp, ip);
            }
            String token = request.getParameter("token");
            if (!token.equals(userInfo.getToken())) {
                return RespBean.error("登录已过期，请重新登录！", null);
            }
        } else {
            return RespBean.error("当前用户已被禁用或删除，请联系管理员！", null);
        }
        return RespBean.succ(null);
    }

}
