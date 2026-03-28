package com.zh.smallvideo.controller;

import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.ParamSetting;
import com.zh.smallvideo.entity.ReportModel;
import com.zh.smallvideo.service.ReportService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.Map;

@Controller
@RequestMapping("/report")
public class ReportController {

    private static final Logger logger = LoggerFactory.getLogger(ReportController.class);

    @Autowired
    private ReportService reportService;

    @PostMapping("/setting")
    @ResponseBody
    public RespBean saveParams(@RequestBody ParamSetting paramSetting) {
        try {

            return reportService.save(paramSetting);
        } catch (Exception e) {
            logger.error("保存参数异常:{}", e);
            return RespBean.error(e.getMessage());
        }
    }

    @PostMapping("/params")
    @ResponseBody
    public RespBean saveParams(@RequestBody ReportModel reportModel) {
        try {

            return reportService.saveParam(reportModel);
        } catch (Exception e) {
            logger.error("保存参数异常:{}", e);
            return RespBean.error(e.getMessage());
        }
    }

    @GetMapping("/info")
    @ResponseBody
    public RespBean findInfo() {
        try {
            return RespBean.succ(reportService.findInfo());
        } catch (Exception e) {
            logger.error("查询异常:{}", e);
            return RespBean.error(e.getMessage());
        }
    }

    @GetMapping("/list")
    @ResponseBody
    public RespBean findReportList(@RequestParam int pageIndex, @RequestParam int pageSize) {
        try {
            return RespBean.succ(reportService.listHistory(pageIndex, pageSize));
        } catch (Exception e) {
            logger.error("查询异常:{}", e);
            return RespBean.error(e.getMessage());
        }
    }

    @GetMapping("/view")
    @ResponseBody
    public RespBean findReportView(@RequestParam Long id) {
        try {
            return RespBean.succ(reportService.listReport(id));
        } catch (Exception e) {
            logger.error("查询异常:{}", e);
            return RespBean.error(e.getMessage());
        }
    }

    @PostMapping("/download")
    public void download(@RequestParam Long id, HttpServletResponse response) {
        try {
            reportService.download(id, response);
        } catch (Exception e) {
            logger.error("下载模板失败:{}", e);
        }

    }

    @DeleteMapping("/delete")
    @ResponseBody
    public RespBean delete(@RequestParam Long id) {
        try {
            reportService.deleteById(id);
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("删除失败:{}", e);
            return RespBean.error(e.getMessage());
        }
    }
}
