package com.zh.smallvideo.controller;


import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.UserInfo;
import com.zh.smallvideo.service.UserInfoService;
import com.zh.smallvideo.util.Base64Util;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

import static com.zh.smallvideo.util.ExcelImport.importExcel;

@RestController
@RequestMapping(value = "/user")
public class UserController {

    private static final Logger logger = LoggerFactory.getLogger(UserController.class);

    @Autowired
    private UserInfoService userInfoService;

    @GetMapping(value = "/list")
    @ResponseBody
    public RespBean<Map<String, Object>> findListByPage(
            String parentId, int level,
            @RequestParam(required = false) String condition,
            @RequestParam(defaultValue = "1") int pageIndex,
            @RequestParam(defaultValue = "25") int pageSize) {
        try {
            logger.info("==================开始查询用户表====================");
            logger.info("url:/user/list?pageIndex={}&pageSize={}&parentId={} ", pageIndex, pageSize, parentId);
            parentId = "0".equals(parentId) ? "" : parentId;
            Map<String, Object> map = userInfoService.findUsersByCondition(condition, parentId, level, pageIndex, pageSize);
            logger.info("==================查询成功==========================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询用户表数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/add")
    @ResponseBody
    public RespBean add(@RequestBody UserInfo userInfo) {
        try {
            logger.info("==================开始添加用户====================");
            logger.info("url:/user/add");
            userInfoService.addOneInstance(userInfo);
            logger.info("==================添加用户成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("添加用户数据异常：{}", e);
            return RespBean.error(null);
        }
    }


    @PostMapping(value = "/update")
    @ResponseBody
    public RespBean update(@RequestBody UserInfo userInfo, @RequestParam boolean flag) {
        try {
            logger.info("==================开始修改用用户====================");
            logger.info("url:/user/update");
            userInfoService.updateById(userInfo, flag);
            logger.info("==================修改用户成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("修改用户数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/update/status")
    @ResponseBody
    public RespBean updateStatus(@RequestParam("status") int status, @RequestParam("id") String id) {
        try {
            logger.info("==================开始修改用户状态====================");
            logger.info("url:/user/update/status");
            userInfoService.updateStatus(status, id);
            logger.info("==================修改用户状态成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("修改用户状态异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/update/password")
    @ResponseBody
    public RespBean updatePassword(@RequestBody UserInfo userInfo) {
        try {
            logger.info("==================开始修改个人设置====================");
            logger.info("url:/user/update/password");
            UserInfo userInfo1 = userInfoService.updatePassword(userInfo);
            logger.info("==================修改个人设置成功====================");
            return RespBean.succ(userInfo1);
        } catch (Exception e) {
            logger.error("修改个人设置异常：{}", e);
            return RespBean.error(e);
        }
    }


    @DeleteMapping(value = "/delete")
    @ResponseBody
    public RespBean delete(@RequestParam String id) {
        try {
            logger.info("==================开始删除用户====================");
            logger.info("url:/user/delete?id={}", id);
            RespBean respBean = userInfoService.deleteById(id);
            logger.info("==================删除用户成功====================");
            return respBean;
        } catch (Exception e) {
            logger.error("删除用户数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @DeleteMapping(value = "/batch/delete")
    @ResponseBody
    public RespBean batchDelete(@RequestBody List<UserInfo> list) {
        try {
            logger.info("==================开始删除用户====================");
            logger.info("url:/user/batch/delete");
            RespBean respBean = userInfoService.batchDelete(list);
            logger.info("==================删除用户成功====================");
            return respBean;
        } catch (Exception e) {
            logger.error("删除用户数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/batch/update")
    @ResponseBody
    public RespBean batchUpdate(@RequestBody List<UserInfo> list, @RequestParam int status) {
        try {
            logger.info("==================开始修改用户====================");
            logger.info("url:/user/batch/update?status={}", status);
            RespBean respBean = userInfoService.batchUpdateStatus(list, status);
            logger.info("==================批量修改用户成功====================");
            return respBean;
        } catch (Exception e) {
            logger.error("修改用户数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/validate")
    @ResponseBody
    public RespBean validateName(@RequestParam(value = "username") String username) {
        try {
            logger.info("==================开始登陆校验名称====================");
            logger.info("url:/user/validate?username={}", username);
            int count = userInfoService.findUserCountByUsername(username);
            logger.info("===================校验登陆名称成功====================");
            return RespBean.succ(count);
        } catch (Exception e) {
            logger.error("校验登陆名称异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/find/name")
    @ResponseBody
    public RespBean findByName(@RequestParam(value = "name") String name, @RequestParam(value = "id", required = false) String id) {
        try {
            logger.info("==================开始登陆校验名称====================");
            int count = userInfoService.findUserCountByName(name, id);
            logger.info("===================校验登陆名称成功====================");
            return RespBean.succ(count);
        } catch (Exception e) {
            logger.error("校验登陆名称异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/find/email")
    @ResponseBody
    public RespBean findByEmail(@RequestParam(value = "email") String email, @RequestParam(required = false) String id) {
        try {
            int count = userInfoService.findUserCountByEmail(email, id);
            return RespBean.succ(count);
        } catch (Exception e) {
            logger.error("校验邮箱异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping("/readExcel")
    public RespBean readExcel(@RequestParam("file") MultipartFile file) {
        try {
            logger.info("开始读取用户excel数据");
            if (file.getSize() > 500 * 1024) {
                return RespBean.error("文件大小不能超过500KB", null);
            }
            Map<String, List<Map<String, String>>> sheetList = importExcel("user", file.getOriginalFilename(), file.getInputStream());
            Map<String, Object> checkResult = userInfoService.checkExcel(sheetList);
            return RespBean.succ(checkResult);
        } catch (Exception e) {
            logger.error("读取导入的用户excel异常：{}", e);
            return RespBean.error(e.getMessage(), null);
        }

    }

    @PostMapping("/import")
    @ResponseBody
    public RespBean importUser(@RequestBody List<UserInfo> userList) {
        try {
            logger.info("==================开始导入用户====================");
            logger.info("url:/user/import");
            userInfoService.importData(userList);
            logger.info("==================导入数据成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("导入用户数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping("/download")
    public void downloadTemplate(HttpServletResponse response, HttpServletRequest request) {
        try {
            logger.info("/user/download 开始下载用户模板");
            userInfoService.downloadWithSelection(request, response);
        } catch (Exception e) {
            logger.error("下载用户模板失败:{}", e);

        }

    }


    @PostMapping("/export")
    public void export(@RequestBody ExportParam exportParam, HttpServletResponse response) {
        try {
            logger.info("==================开始导出用户excel====================");
            logger.info("url:/user/export");
            userInfoService.export(exportParam, response);
            logger.info("==================导出用户excel成功====================");
        } catch (Exception e) {
            logger.error("导出用户excel数据异常：{}", e);
        }
    }

    @GetMapping(value = "/users")
    @ResponseBody
    public RespBean findUsers(@RequestParam String company, @RequestParam String classify) {
        try {
            List<UserInfo> list = userInfoService.findUsersByClassify("", Arrays.asList(classify));
            return RespBean.succ(list);
        } catch (Exception e) {
            logger.error("查询所有用户异常:{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping(value = "/group")
    @ResponseBody
    public RespBean findUsersByGroup(@RequestParam String departId, @RequestParam String classify) {
        try {
            List<UserInfo> list = userInfoService.findUsersByDepartAndClassify(departId, classify);
            return RespBean.succ(list);
        } catch (Exception e) {
            logger.error("查询所有用户异常:{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping(value = "/info")
    @ResponseBody
    public RespBean findUserById(@RequestParam String id) {
        try {
            UserInfo userInfo = userInfoService.findUserById(id);
            return RespBean.succ(userInfo);
        } catch (Exception e) {
            logger.error("查询用户异常:{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping(value = "/load/abc")
    @ResponseBody
    public RespBean findUsersByAbc() {
        try {
            Map<String, List<UserInfo>> map = userInfoService.loadUsersByAbc();
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error(e.getMessage());
            return RespBean.error(e);
        }
    }


    @GetMapping(value = "/admin")
    @ResponseBody
    public RespBean findAdmin() {
        try {
            UserInfo userInfo = userInfoService.findUserById("1");
            return RespBean.succ(userInfo);
        } catch (Exception e) {
            logger.error("查询用户异常:{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/validate/password")
    @ResponseBody
    public RespBean validatePassword(@RequestParam(value = "username") String username,
                                     @RequestParam(value = "password") String password) {
        try {
            logger.info("==================开始校验密码====================");
            logger.info("url:/user/validate/password?username={}&password={}", username, password);
            UserInfo userInfo = userInfoService.findUserByUsername(username);
            String pwd = userInfo.getPassword();
            int count = 0;
            if (password.equals(Base64Util.decryptBASE64(pwd))) {
                count = 1;
            }
            logger.info("===================校验登陆密码成功====================");
            return RespBean.succ(count);
        } catch (Exception e) {
            logger.error("校验登陆密码异常：{}", e);
            return RespBean.error(null);
        }
    }
}
