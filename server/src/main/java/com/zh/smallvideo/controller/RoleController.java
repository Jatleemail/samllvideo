package com.zh.smallvideo.controller;


import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.RoleInfo;
import com.zh.smallvideo.entity.UserInfo;
import com.zh.smallvideo.service.ActorService;
import com.zh.smallvideo.service.RoleInfoService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping(value = "/role")
public class RoleController {

    private static final Logger logger = LoggerFactory.getLogger(RoleController.class);

    @Autowired
    private RoleInfoService roleInfoService;


    @GetMapping(value = "/list")
    @ResponseBody
    public RespBean<Map<String, Object>> findListByPage(
            @RequestParam(defaultValue = "1") int pageIndex,
            @RequestParam(defaultValue = "25") int pageSize) {
        try {
            logger.info("==================开始查询角色表====================");
            logger.info("url:/role/list?pageIndex={}&pageSize={}", pageIndex, pageSize);
            Map<String, Object> map = roleInfoService.findListByPage(pageIndex, pageSize);
            logger.info("==================查询成功==========================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询角色表数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/add")
    @ResponseBody
    public RespBean add(@RequestBody RoleInfo roleInfo) {
        try {
            logger.info("==================开始添加角色====================");
            logger.info("url:/role/add");
            roleInfoService.addOneInstance(roleInfo);
            logger.info("==================添加角色成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("添加角色数据异常：{}", e);
            return RespBean.error(null);
        }
    }


    @PostMapping(value = "/update")
    @ResponseBody
    public RespBean update(@RequestBody RoleInfo roleInfo) {
        try {
            logger.info("==================开始修改角色====================");
            logger.info("url:/role/update");
            roleInfoService.updateById(roleInfo);
            logger.info("==================修改角色成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("修改角色数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/update/users")
    @ResponseBody
    public RespBean updateUsers(@RequestBody List<String> users, @RequestParam("id") String id) {
        try {
            logger.info("==================开始修改角色用户====================");
            logger.info("url:/role/update/users");
            roleInfoService.updateUsers(users, id);
            logger.info("==================修改角色关联的用户====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("修改用户状态异常：{}", e);
            return RespBean.error(null);
        }
    }


    @DeleteMapping(value = "/delete")
    @ResponseBody
    public RespBean delete(@RequestParam String id) {
        try {
            logger.info("==================开始删除角色====================");
            logger.info("url:/role/delete?id={}", id);
            RespBean respBean = roleInfoService.deleteById(id);
            logger.info("==================删除角色成功====================");
            return respBean;
        } catch (Exception e) {
            logger.error("删除角色数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @DeleteMapping(value = "/batch/delete")
    @ResponseBody
    public RespBean batchDelete(@RequestBody List<RoleInfo> list) {
        try {
            logger.info("==================开始删除角色====================");
            logger.info("url:/role/batch/delete");
            RespBean respBean = roleInfoService.batchDelete(list);
            logger.info("==================删除角色成功====================");
            return respBean;
        } catch (Exception e) {
            logger.error("删除角色数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/validate")
    @ResponseBody
    public RespBean validateName(@RequestParam(value = "roleName") String roleName) {
        try {
            logger.info("==================开始校验角色名称====================");
            logger.info("url:/role/validate?roleName={}", roleName);
            int count = roleInfoService.findCountByRolename(roleName);
            logger.info("===================校验角色名称成功====================");
            return RespBean.succ(count);
        } catch (Exception e) {
            logger.error("校验角色名称异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/all")
    @ResponseBody
    public RespBean findAll() {
        try {
            List<RoleInfo> list = roleInfoService.findAll();
            return RespBean.succ(list);
        } catch (Exception e) {
            logger.error("查询所有角色异常{}", e);
            return RespBean.error(null);
        }
    }

}
