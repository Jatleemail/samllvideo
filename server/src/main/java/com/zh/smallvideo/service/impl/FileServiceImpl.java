package com.zh.smallvideo.service.impl;

import com.zh.smallvideo.entity.FileData;
import com.zh.smallvideo.mapper.FileMapper;
import com.zh.smallvideo.service.FileService;
import com.zh.smallvideo.util.IdUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.io.File;
import java.util.List;

@Service
public class FileServiceImpl implements FileService {

    @Autowired
    private FileMapper fileMapper;

    @Value("${uploadPath}")
    private String uploadPath;

    @Override
    public List<FileData> findFileListByRelateId(String relateId) {
        return fileMapper.findFileListByRelateId(relateId);
    }

    @Override
    public FileData findFileById(String fileId) {
        return fileMapper.findFileById(fileId);
    }

    @Override
    public FileData deleteById(String fileId, String module) {
        //删除文件
        FileData fileData = fileMapper.findFileById(fileId);
        if (fileData != null) {
            //修改状态
            String uploadDir = uploadPath + "/upload/" + module + "/";
            String wholePath = uploadDir + fileData.getPath();
            File file = new File(wholePath);
            if (file.exists()) {
                file.delete();
            }
            fileMapper.deleteById(fileId);
        }
        return fileData;
    }

    @Override
    public void updateRelateId(String relateId, List<FileData> list) {
        fileMapper.updateFile(list, relateId);
    }

    @Override
    public FileData addFile(HttpServletRequest request, MultipartFile file) throws Exception {
        String filename = file.getOriginalFilename();
        String module = request.getParameter("module");
        //如果目录不存在，自动创建文件夹
        File dir = new File(uploadPath + "/upload/" + module);
        if (!dir.exists()) {
            dir.mkdir();
        }
        String filePath = "upload/" + module + "/" + System.currentTimeMillis() + "_" + filename;
        //保存文件对象 加上uuid是为了防止文件重名
        File serverFile = new File(uploadPath + "/" + filePath);
        file.transferTo(serverFile);
        FileData fileData = new FileData();
        String id = IdUtils.getUUID();
        fileData.setId(id);
        fileData.setName(filename);
        fileData.setPath(filePath);
        fileMapper.addFile(fileData);
        return fileData;
    }

    @Override
    public List<FileData> findFileListByRelateIdAndModule(String id, String module) {
        return fileMapper.findByRelateIdAndModule(id, module);
    }

    @Override
    public void batchInsert(List<FileData> files) {
        fileMapper.batchInsert(files);
    }

    @Override
    public void deleteByRelateId(String relateId, String module) {
        List<FileData> fileDataList = fileMapper.findFileListByRelateId(relateId);
        if (fileDataList != null && fileDataList.size() > 0) {
            fileMapper.deleteByRelateId(relateId);
            File file;
            for (FileData fileData : fileDataList) {
                String uploadDir = uploadPath + "/upload/" + module + "/";
                String wholePath = uploadDir + fileData.getPath();
                file = new File(wholePath);
                if (file.exists()) {
                    file.delete();
                }
            }
        }

    }
}
