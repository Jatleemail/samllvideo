package com.zh.smallvideo.controller;

import com.zh.smallvideo.common.CommonConst;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.Department;
import com.zh.smallvideo.entity.Dict;
import com.zh.smallvideo.service.DepartmentService;
import com.zh.smallvideo.service.DictService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/department")
public class DepartmentController {

    private static final Logger logger = LoggerFactory.getLogger(DepartmentController.class);

    @Autowired
    private DepartmentService departmentService;

    @Autowired
    private DictService dictService;

    @GetMapping(value = "/tree")
    @ResponseBody
    public RespBean findTreeData() {
        try {
            logger.info("=====================开始查询树======================");
            List<Department> treeData = departmentService.findTreeData();
            return RespBean.succ(treeData);
        } catch (Exception e) {
            logger.error("查询树异常：{}", e);
            return RespBean.error(e.getMessage());
        }
    }

    @GetMapping(value = "/tree/foruser")
    @ResponseBody
    public RespBean findTreeDataForUser() {
        try {
            logger.info("=====================开始查询树======================");
            List<Department> treeData = departmentService.findTreeDataForUser();
            return RespBean.succ(treeData);
        } catch (Exception e) {
            logger.error("查询树异常：{}", e);
            return RespBean.error(e.getMessage());
        }
    }


    @GetMapping(value = "/list")
    @ResponseBody
    public RespBean<Map<String, Object>> findListByPage(
            @RequestParam String id,
            @RequestParam int level,
            @RequestParam(defaultValue = "1") int pageIndex,
            @RequestParam(defaultValue = "25") int pageSize) {
        try {
            logger.info("==================开始查询分组表====================");
            logger.info("url:/department/list?pageIndex={}&pageSize={}&id={}&level={} ", pageIndex, pageSize, id, level);
            Map<String, Object> map = departmentService.findListByParentId(id, level, pageIndex, pageSize);
            logger.info("==================查询成功==========================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询分组表数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping(value = "/selectItems")
    @ResponseBody
    public RespBean<Map<String, List<Dict>>> selectItems() {
        try {
            logger.info("==================开始查询下拉框====================");
            List<Dict> company = dictService.findDictByParent("customer_type");
            List<Dict> classify = dictService.findDictByParent("department_classify");
            Map<String, List<Dict>> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
            map.put("companyOption", company);
            map.put("classifyOption", classify);
            logger.info("==================查询成功==========================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询分组表数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/add")
    @ResponseBody
    public RespBean add(@RequestBody Department department) {
        try {
            logger.info("==================开始添加分组====================");
            logger.info("url:/department/add");
            departmentService.addOneInstance(department);
            logger.info("==================添加分组成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("添加分组数据异常：{}", e);
            return RespBean.error(null);
        }
    }


    @PostMapping(value = "/update")
    @ResponseBody
    public RespBean update(@RequestBody Department department) {
        try {
            logger.info("==================开始修改分组====================");
            logger.info("url:/department/update");
            departmentService.updateById(department);
            logger.info("==================修改分组成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("修改分组数据异常：{}", e);
            return RespBean.error(null);
        }
    }


    @DeleteMapping(value = "/delete")
    @ResponseBody
    public RespBean delete(@RequestParam String id) {
        try {
            logger.info("==================开始删除分组====================");
            logger.info("url:/department/delete?id={}", id);
            RespBean respBean = departmentService.deleteById(id);
            logger.info("==================删除分组成功====================");
            return respBean;
        } catch (Exception e) {
            logger.error("删除分组数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @DeleteMapping(value = "/batch/delete")
    @ResponseBody
    public RespBean batchDelete(@RequestBody List<Department> list) {
        try {
            logger.info("==================开始删除分组====================");
            logger.info("url:/department/batch/delete");
            RespBean respBean = departmentService.batchDelete(list);
            logger.info("==================删除分组成功====================");
            return respBean;
        } catch (Exception e) {
            logger.error("删除分组数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/validate")
    @ResponseBody
    public RespBean validateName(@RequestParam String name, @RequestParam(required = false) String id) {
        try {
            logger.info("==================开始校验名称====================");
            logger.info("url:/department/validate?name={}&id={}", id, name);
            int count = departmentService.findCountByName(name, id);
            logger.info("===================校验名称成功====================");
            return RespBean.succ(count);
        } catch (Exception e) {
            logger.error("校验名称异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/find/info")
    @ResponseBody
    public RespBean findById(@RequestParam String id) {
        try {
            logger.info("url:/department/find/info?id={}", id);
            Department department = departmentService.findById(id);
            return RespBean.succ(department);
        } catch (Exception e) {
            logger.error("校验名称异常：{}", e);
            return RespBean.error(null);
        }
    }

}
