package com.zh.smallvideo.controller;


import com.zh.smallvideo.common.ExportConstant;

import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.Dict;
import com.zh.smallvideo.entity.StageModel;
import com.zh.smallvideo.entity.StageParam;
import com.zh.smallvideo.service.StageService;
import com.zh.smallvideo.util.ExcelTemplate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.ServletOutputStream;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.net.URLEncoder;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static com.zh.smallvideo.util.ExcelImport.importExcel;

@RestController
@RequestMapping(value = "/stage")
public class StageController {

    private static final Logger logger = LoggerFactory.getLogger(StageController.class);

    @Autowired
    private StageService stageService;

    @PostMapping(value = "/list")
    @ResponseBody
    public RespBean<Map<String, Object>> findListByPage(
            @RequestParam(defaultValue = "1") int pageIndex,
            @RequestParam(defaultValue = "25") int pageSize,
            @RequestParam(required = false) String field,
            @RequestParam(required = false) String value,
            @RequestParam boolean all,
            @RequestBody StageParam formData) {
        try {
            Map<String, Object> map = stageService.findListByCondition(pageIndex, pageSize, field, value, formData, all);
            logger.info("==================查询成功==========================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/add")
    @ResponseBody
    public RespBean add(@RequestBody StageModel stageModel) {
        try {
            stageService.add(stageModel);
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("添加数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/update")
    @ResponseBody
    public RespBean update(@RequestBody StageModel stageModel) {
        try {
            stageService.update(stageModel);
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("修改数据异常：{}", e);
            return RespBean.error(null);
        }
    }


    @GetMapping("/selectItems")
    @ResponseBody
    public RespBean<Map<String, Object>> findSelectItems(@RequestParam String company) {
        try {
            logger.info("==================开始查询所有下拉选项====================");
            Map<String, Object> map = stageService.findSelectItems(company);
            logger.info("==================查询所有下拉选项====================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询数据异常：{}", e);
            return RespBean.error(null);
        }
    }


    @DeleteMapping("/delete")
    @ResponseBody
    public RespBean deleteById(@RequestParam String id) {
        try {
            logger.info("==================开始删除====================");
            stageService.deleteById(id);
            logger.info("==================删除成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("删除数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping("/download")
    public void downloadTemplate(HttpServletResponse response, HttpServletRequest request) {
        try {
            stageService.downloadWithSelection(request, response);
        } catch (Exception e) {
            e.printStackTrace();
            logger.error("下载模板失败:{}", e);
        }

    }


    @PostMapping("/export")
    public void export(@RequestBody ExportParam exportParam, HttpServletResponse response) {
        try {
            logger.info("==================开始导出excel====================");
            stageService.export(exportParam, response);
            logger.info("==================导出excel成功====================");
        } catch (Exception e) {
            logger.error("导出excel数据异常：{}", e);
        }
    }


    @PostMapping("/readExcel")
    public RespBean readExcel(@RequestParam("file") MultipartFile file, @RequestParam("company") String company) {
        try {
            logger.info("开始读取excel数据");
            if (file.getSize() > 500 * 1024) {
                return RespBean.error("文件大小不能超过500KB", null);
            }
            Map<String, List<Map<String, String>>> sheetList = importExcel("stage", file.getOriginalFilename(), file.getInputStream());
            Map<String, Object> checkResult = stageService.checkExcel(company, sheetList);
            return RespBean.succ(checkResult);
        } catch (Exception e) {
            e.printStackTrace();
            logger.error("读取导入的excel异常：{}", e);
            return RespBean.error("读取excel数据异常", e.getMessage());
        }

    }

    @PostMapping("/import")
    @ResponseBody
    public RespBean importData(@RequestBody List<StageModel> stageModels) {
        try {
            logger.info("==================开始导入====================");
            stageService.importData(stageModels);
            logger.info("==================导入数据成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("导入数据异常：{}", e);
            return RespBean.error(null);
        }
    }

}
