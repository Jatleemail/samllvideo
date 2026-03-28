package com.zh.smallvideo.controller;


import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.*;
import com.zh.smallvideo.service.VideoService;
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
@RequestMapping(value = "/video")
public class VideoController {

    private static final Logger logger = LoggerFactory.getLogger(VideoController.class);

    @Autowired
    private VideoService videoService;

    @PostMapping(value = "/list")
    @ResponseBody
    public RespBean<Map<String, Object>> findListByPage(
            @RequestParam(defaultValue = "1") int pageIndex,
            @RequestParam(defaultValue = "25") int pageSize,
            @RequestParam(required = false) String field,
            @RequestParam(required = false) String value,
            @RequestParam(required = false) String departId,
            @RequestParam(required = false) String classify,
            @RequestParam(required = false) String userId,
            @RequestBody VideoParam formData) {
        try {
            Map<String, Object> map = videoService.findListByCondition(pageIndex, pageSize, field, value, departId, formData, classify, userId);
            logger.info("==================查询成功==========================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/add")
    @ResponseBody
    public RespBean add(@RequestBody VideoBase videoBase) {
        try {
            videoService.add(videoBase);
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("添加数据异常：{}", e);
            return RespBean.error(null);
        }
    }


    @PostMapping(value = "/update")
    @ResponseBody
    public RespBean update(@RequestBody VideoModel videoModel) {
        try {
            videoService.update(videoModel);
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("修改数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/selectItems")
    @ResponseBody
    public RespBean<Map<String, Object>> findSelectItems(@RequestParam String company, @RequestParam String depart) {
        try {
            logger.info("==================开始查询所有下拉选项====================");
            company = "null".equals(company) ? "" : company;
            Map<String, Object> map = videoService.findSelectItems(company, depart);
            logger.info("==================查询所有下拉选项====================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/selectItems/search")
    @ResponseBody
    public RespBean<Map<String, Object>> findSelectItems1(@RequestParam(required = false, defaultValue = "") String company) {
        try {
            logger.info("==================开始查询所有下拉选项====================");
            company = "null".equals(company) ? "" : company;
            Map<String, Object> map = videoService.findSelectItems1(company);
            logger.info("==================查询所有下拉选项====================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @DeleteMapping("/delete")
    @ResponseBody
    public RespBean deleteById(@RequestParam Integer id) {
        try {
            logger.info("==================开始删除====================");
            videoService.deleteById(id);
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
            videoService.downloadWithSelection(request, response);
        } catch (Exception e) {
            logger.error("下载模板失败:{}", e);
        }

    }


    @PostMapping("/export")
    public void export(@RequestBody ExportParam exportParam,
                       @RequestParam(required = false) String departId,
                       @RequestParam(required = false) String classify,
                       @RequestParam(required = false) String userId,
                       HttpServletResponse response) {
        try {
            logger.info("==================开始导出excel====================");
            videoService.export(exportParam, departId, response, classify, userId);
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
            Map<String, List<Map<String, String>>> sheetList = importExcel("video", file.getOriginalFilename(), file.getInputStream());
            Map<String, Object> checkResult = videoService.checkExcel(sheetList, company);
            return RespBean.succ(checkResult);
        } catch (Exception e) {
            logger.error("读取导入的excel异常：{}", e);
            return RespBean.error(e.getMessage(), null);
        }

    }

    @PostMapping("/import")
    @ResponseBody
    public RespBean importData(@RequestBody List<VideoModel> videoModels) {
        try {
            logger.info("==================开始导入====================");
            videoService.importData(videoModels);
            logger.info("==================导入数据成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("导入数据异常：{}", e);
            return RespBean.error(null);
        }
    }


}
