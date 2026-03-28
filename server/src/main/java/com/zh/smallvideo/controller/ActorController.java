package com.zh.smallvideo.controller;

import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.*;
import com.zh.smallvideo.service.ActorService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.List;
import java.util.Map;

import static com.zh.smallvideo.util.ExcelImport.importExcel;

@RestController
@RequestMapping(value = "/actor")
public class ActorController {

    private static final Logger logger = LoggerFactory.getLogger(ActorController.class);

    @Autowired
    private ActorService actorService;


    @GetMapping("/selectItems")
    @ResponseBody
    public RespBean<Map<String, Object>> findSelectItems() {
        try {
            logger.info("==================开始查询所有下拉选项====================");
            logger.info("url:/actor/selectItems");
            Map<String, Object> map = actorService.findSelectItems();
            logger.info("==================查询所有下拉选项====================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询下拉数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/list")
    @ResponseBody
    public RespBean<Map<String, Object>> findListByCondition(
            @RequestParam(defaultValue = "1") int pageIndex,
            @RequestParam(defaultValue = "25") int pageSize,
            @RequestParam(required = false) String field,
            @RequestParam(required = false) String value,
            @RequestBody ActorParam formData) {
        try {
            logger.info("==================开始查询actor表====================");
            logger.info("url:/actor/list?pageIndex={}&pageSize={} ", pageIndex, pageSize);
            Map<String, Object> map = actorService.findListByCondition(pageIndex, pageSize, field, value, formData);
            logger.info("==================查询成功==========================");
            return RespBean.succ(map);
        } catch (Exception e) {
            e.printStackTrace();
            logger.error("查询actor表数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/add")
    @ResponseBody
    public RespBean addActor(@RequestBody Actor actor) {
        try {
            logger.info("==================开始添加演员====================");
            logger.info("url:/actor/add");
            actorService.addActor(actor);
            logger.info("==================添加演员成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("添加演员数据异常：{}", e);
            return RespBean.error(null);
        }
    }


    @PostMapping(value = "/update")
    @ResponseBody
    public RespBean updateActor(@RequestBody Actor actor) {
        try {
            logger.info("==================开始修改演员====================");
            logger.info("url:/actor/update");
            actorService.updateActor(actor);
            logger.info("==================修改演员成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("修改演员数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping("/readExcel")
    public RespBean readExcel(@RequestParam("file") MultipartFile file) {
        try {
            logger.info("开始读取演员excel数据");
            if (file.getSize() > 500 * 1024) {
                return RespBean.error("文件大小不能超过500KB", null);
            }
            Map<String, List<Map<String, String>>> sheetList = importExcel("actor", file.getOriginalFilename(), file.getInputStream());
            Map<String, Object> checkResult = actorService.checkExcel(sheetList);
            return RespBean.succ(checkResult);
        } catch (Exception e) {
            logger.error("读取导入的客户excel异常：{}", e);
            return RespBean.error("读取导入数据异常", e.getMessage());
        }

    }

    @PostMapping("/import")
    @ResponseBody
    public RespBean importActor(@RequestBody List<Actor> actors) {
        try {
            logger.info("==================开始导入演员====================");
            actorService.importData(actors);
            logger.info("==================导入数据成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("导入数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping("/download")
    public void downloadTemplate(HttpServletResponse response, HttpServletRequest request) {
        try {
            actorService.downloadTemplate(request, response);
        } catch (Exception e) {
            e.printStackTrace();
            logger.error("下载演员模板失败:{}", e);
        }

    }


    @PostMapping("/export")
    public void export(@RequestBody ExportParam exportParam, HttpServletResponse response) {
        try {
            logger.info("==================开始导出演员excel====================");
            actorService.export(exportParam, response);
            logger.info("==================导出excel成功====================");
        } catch (Exception e) {
            logger.error("导出excel数据异常：{}", e);
        }
    }


    @DeleteMapping("/delete")
    @ResponseBody
    public RespBean deleteById(@RequestParam String id) {
        try {
            logger.info("==================开始删除演员====================");
            actorService.deleteById(id);
            logger.info("==================删除演员成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("删除数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/selectItems/search")
    @ResponseBody
    public RespBean<Map<String, Object>> findSelectItems1() {
        try {
            logger.info("==================开始查询所有下拉选项====================");
            Map<String, Object> map = actorService.findSelectItems1();
            logger.info("==================查询所有下拉选项====================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询数据异常：{}", e);
            return RespBean.error(null);
        }
    }

}
