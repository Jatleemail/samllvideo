package com.zh.smallvideo.controller;


import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.Channel;
import com.zh.smallvideo.service.ChannelService;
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
@RequestMapping(value = "/channel")
public class ChannelController {

    private static final Logger logger = LoggerFactory.getLogger(ChannelController.class);

    @Autowired
    private ChannelService channelService;


    @GetMapping(value = "/list")
    @ResponseBody
    public RespBean<Map<String, Object>> findChannelListByCondition(
            @RequestParam(value = "name", required = false) String name,
            @RequestParam(defaultValue = "1") int pageIndex,
            @RequestParam(defaultValue = "25") int pageSize) {
        try {
            logger.info("==================开始查询channel表====================");
            logger.info("url:/channel/list?pageIndex={}&pageSize={}&name={} ", pageIndex, pageSize, name);
            Map<String, Object> map = channelService.findListByCondition(pageIndex, pageSize, name);
            logger.info("==================查询成功==========================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询channel表数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/add")
    @ResponseBody
    public RespBean addChannel(@RequestBody Channel channel) {
        try {
            logger.info("==================开始添加渠道====================");
            logger.info("url:/channel/add");
            channelService.addChannel(channel);
            logger.info("==================添加渠道成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("添加渠道数据异常：{}", e);
            return RespBean.error(null);
        }
    }


    @PostMapping(value = "/update")
    @ResponseBody
    public RespBean updateChannel(@RequestBody Channel channel) {
        try {
            logger.info("==================开始修改渠道====================");
            logger.info("url:/channel/update");
            channelService.updateChannel(channel);
            logger.info("==================修改渠道成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("修改渠道数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping("/readExcel")
    public RespBean readExcel(@RequestParam("file") MultipartFile file) {
        try {
            logger.info("开始读取渠道excel数据");
            if (file.getSize() > 500 * 1024) {
                return RespBean.error("文件大小不能超过500KB", null);
            }
            Map<String, List<Map<String, String>>> sheetList = importExcel("channel", file.getOriginalFilename(), file.getInputStream());
            Map<String, Object> checkResult = channelService.checkExcel(sheetList);
            return RespBean.succ(checkResult);
        } catch (Exception e) {
            logger.error("读取导入的渠道excel异常：{}", e);
            return RespBean.error("读取excel数据异常", e.getMessage());
        }

    }

    @PostMapping("/import")
    @ResponseBody
    public RespBean importChannel(@RequestBody List<Channel> channelList) {
        try {
            logger.info("==================开始导入渠道====================");
            logger.info("url:/channel/import");
            channelService.importData(channelList);
            logger.info("==================导入数据成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("导入渠道数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @PostMapping("/download")
    public void downloadTemplate(HttpServletResponse response, HttpServletRequest request) {
        try {
            logger.info("/channel/download 开始下载渠道模板");
            channelService.downloadTemplate(request, response);
        } catch (Exception e) {
            logger.error("下载渠道模板失败:{}", e);
        }

    }


    @PostMapping("/export")
    public void export(@RequestBody ExportParam exportParam, HttpServletResponse response) {
        try {
            logger.info("==================开始导出渠道excel====================");
            logger.info("url:/channel/export");
            channelService.export(exportParam, response);
            logger.info("==================导出渠道excel成功====================");
        } catch (Exception e) {
            logger.error("导出渠道excel数据异常：{}", e);
        }
    }

    @GetMapping("/all")
    @ResponseBody
    public RespBean<List<Channel>> findAllChannels() {
        try {
            logger.info("==================开始查询所有渠道====================");
            logger.info("url:/channel/all");
            List<Channel> list = channelService.findAll();
            logger.info("==================查询所有渠道成功====================");
            return RespBean.succ(list);
        } catch (Exception e) {
            logger.error("查询渠道数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @DeleteMapping("/delete")
    @ResponseBody
    public RespBean deleteById(@RequestParam String id) {
        try {
            logger.info("==================开始删除渠道====================");
            logger.info("url:/channel/delete?id={}", id);
            RespBean respBean = channelService.deleteById(id);
            logger.info("==================删除渠道成功====================");
            return respBean;
        } catch (Exception e) {
            logger.error("删除渠道数据异常：{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/validate")
    @ResponseBody
    public RespBean validateDictName(@RequestParam String media, @RequestParam String line) {
        try {
            logger.info("==================开始校验渠道名称====================");
            logger.info("url:/dict/validate?media={}&line={}", media, line);
            int count = channelService.findChannelCountByName(media, line);
            logger.info("===================校验渠道名称成功====================");
            return RespBean.succ(count);
        } catch (Exception e) {
            logger.error("校验渠道名称异常：{}", e);
            return RespBean.error(null);
        }
    }

}
