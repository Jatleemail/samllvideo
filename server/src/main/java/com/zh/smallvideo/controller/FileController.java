package com.zh.smallvideo.controller;

import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.FileData;
import com.zh.smallvideo.service.FileService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.util.List;

@Controller
@RequestMapping(value = "/file")
public class FileController {

    private static final Logger logger = LoggerFactory.getLogger(FileController.class);

    @Autowired
    private FileService fileService;

    @GetMapping(value = "/list")
    @ResponseBody
    public RespBean findListByRelateId(String relateId) {
        try {
            return RespBean.succ(fileService.findFileListByRelateId(relateId));
        } catch (Exception e) {
            logger.error("读取文件list异常{}", e);
            return RespBean.error(e.getMessage());
        }
    }

    @GetMapping(value = "/info")
    @ResponseBody
    public RespBean findInfoById(String fileId) {
        try {
            return RespBean.succ(fileService.findFileById(fileId));
        } catch (Exception e) {
            logger.error("file/info异常:{}", e);
            return RespBean.error(e.getMessage());
        }
    }

    @DeleteMapping(value = "/delete")
    @ResponseBody
    public RespBean deleteById(String id, String module) {
        try {
            FileData fileData = fileService.deleteById(id, module);
            return RespBean.succ(fileData);
        } catch (Exception e) {
            logger.error("删除文件异常{}", e);
            return RespBean.error(e.getMessage());
        }
    }

    @PostMapping(value = "/update")
    @ResponseBody
    public RespBean updateRelateId(@RequestParam String relateId, @RequestBody List<FileData> list) {
        try {
            fileService.updateRelateId(relateId, list);
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("更新文件关联异常{}", e);
            return RespBean.error(e.getMessage());
        }
    }

    @PostMapping(value = "/upload")
    @ResponseBody
    public RespBean addFile(HttpServletRequest request, MultipartFile file) {
        try {
            FileData fileData = fileService.addFile(request, file);
            return RespBean.succ(fileData);
        } catch (Exception e) {
            logger.error("上传文件异常{}", e);
            return RespBean.error(e.getMessage());
        }

    }

}
