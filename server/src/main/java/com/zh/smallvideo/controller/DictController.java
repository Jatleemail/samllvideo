package com.zh.smallvideo.controller;


import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.Dict;
import com.zh.smallvideo.service.ActorService;
import com.zh.smallvideo.service.DictService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping(value = "/dict")
public class DictController {

    private static final Logger logger = LoggerFactory.getLogger(DictController.class);

    @Autowired
    private DictService dictService;


    @GetMapping(value = "/list")
    @ResponseBody
    public RespBean<Map<String, Object>> findDictListByPage(@RequestParam(defaultValue = "1") int pageIndex,
                                                            @RequestParam(defaultValue = "25") int pageSize,
                                                            @RequestParam(required = false) String field,
                                                            @RequestParam(required = false) String value) {
        try {
            logger.info("==================开始查询字典表====================");
            logger.info("url:/dict/list?pageIndex={}&pageSize={} ", pageIndex, pageSize);
            Map<String, Object> map = dictService.findDictListByPage(pageIndex, pageSize, field, value);
            logger.info("==================查询成功==========================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询字典表数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/add")
    @ResponseBody
    public RespBean addDict(@RequestBody Dict dict) {
        try {
            logger.info("==================开始添加字典====================");
            logger.info("url:/dict/add");
            dictService.addDict(dict);
            logger.info("==================添加字典成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("添加字典数据异常：{}", e);
            return RespBean.error(null);
        }
    }


    @PostMapping(value = "/update")
    @ResponseBody
    public RespBean updateDict(@RequestBody Dict dict) {
        try {
            logger.info("==================开始修改字典====================");
            logger.info("url:/dict/update");
            dictService.updateById(dict);
            logger.info("==================修改字典成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("修改字典数据异常：{}", e);
            return RespBean.error(null);
        }
    }


    @DeleteMapping(value = "/delete")
    @ResponseBody
    public RespBean deleteDict(@RequestParam String id) {
        try {
            logger.info("==================开始删除字典====================");
            logger.info("url:/dict/delete?id={}", id);
            RespBean respBean = dictService.deleteById(id);
            logger.info("==================删除字典成功====================");
            return respBean;
        } catch (Exception e) {
            logger.error("删除字典数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/find")
    @ResponseBody
    public RespBean<List<Dict>> findByType(@RequestParam("type") String type) {
        try {
            logger.info("==================开始查询字典====================");
            logger.info("url:/dict/find?type={}", type);
            List<Dict> list = dictService.findDictByType(type);
            logger.info("==================查询字典成功====================");
            return RespBean.succ(list);
        } catch (Exception e) {
            logger.error("查询字典数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/find/children")
    @ResponseBody
    public RespBean<List<Dict>> findByParent(@RequestParam("parentId") String parentId) {
        try {
            logger.info("==================开始查询字典====================");
            logger.info("url:/dict/find/children?parentId={}", parentId);
            List<Dict> list = dictService.findDictByParent(parentId);
            logger.info("==================查询字典成功====================");
            return RespBean.succ(list);
        } catch (Exception e) {
            logger.error("查询字典数据异常：{}", e);
            return RespBean.error(null);
        }
    }


    @GetMapping("/customer/type")
    @ResponseBody
    public RespBean<List<Dict>> findCustomerTypes() {
        try {
            logger.info("==================开始查询字典====================");
            logger.info("url:/dict/customer/type");
            List<Dict> list = dictService.findCustomerDicts();
            logger.info("==================查询字典成功====================");
            return RespBean.succ(list);
        } catch (Exception e) {
            logger.error("查询字典数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/validate")
    @ResponseBody
    public RespBean validateDictName(@RequestParam String name, @RequestParam String parentId) {
        try {
            logger.info("==================开始校验字典值====================");
            logger.info("url:/dict/validate?name={}&parentId={}", name, parentId);
            int count = dictService.findDictCountByName(name, parentId);
            logger.info("===================校验字典值成功====================");
            return RespBean.succ(count);
        } catch (Exception e) {
            logger.error("校验字典值异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/validate/age")
    @ResponseBody
    public RespBean validateAge(@RequestParam String val) {
        try {
            logger.info("==================开始校验字典值====================");
            int count = dictService.findDictCountByAge(val);
            logger.info("===================校验字典值成功====================");
            return RespBean.succ(count);
        } catch (Exception e) {
            logger.error("校验字典值异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/info")
    @ResponseBody
    public RespBean dictDetail(@RequestParam String id) {
        try {
            logger.info("==================开始查询字典====================");
            logger.info("url:/dict/info?id={}", id);
            Dict dict = dictService.findDictById(id);
            logger.info("===================查询字典成功====================");
            return RespBean.succ(dict);
        } catch (Exception e) {
            logger.error("查询字典异常：{}", e);
            return RespBean.error(null);
        }
    }

/*    @GetMapping(value = "/compute/agelevel")
    @ResponseBody
    RespBean computeAgeLevel(String cardnum) {
        try {
           return  RespBean.succ("succ",dictService.computeAgeLevel(cardnum));
        } catch (Exception e) {
            logger.error("根据身份证计算年龄段异常:{}", e);
            return RespBean.error(null);
        }
    }*/
}
