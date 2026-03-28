package com.zh.smallvideo.service;

import com.zh.smallvideo.entity.FileData;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.util.List;

public interface FileService {

    List<FileData> findFileListByRelateId(String relateId);

    FileData findFileById(String fileId);

    FileData deleteById(String fileId, String module);

    void updateRelateId(String relateId, List<FileData> list);

    FileData addFile(HttpServletRequest request, MultipartFile file) throws Exception;

    List<FileData> findFileListByRelateIdAndModule(String id, String module);

    void batchInsert(List<FileData> files);

    void deleteByRelateId(String relateId, String module);
}