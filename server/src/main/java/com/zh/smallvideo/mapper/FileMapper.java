package com.zh.smallvideo.mapper;

import com.zh.smallvideo.entity.FileData;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface FileMapper {


    List<FileData> findFileListByRelateId(@Param("relateId") String relateId);


    FileData findFileById(@Param("fileId") String fileId);


    int deleteById(@Param("fileId") String fileId);

    int updateFile(@Param("list") List<FileData> list, @Param("relateId") String relateId);

    int addFile(FileData fileData);

    List<FileData> findByRelateIdAndModule(@Param("relateId") String relateId, @Param("module") String module);

    int batchInsert(List<FileData> files);

    int cancelFileRelate(@Param("fileId") String fileId);

    int deleteByRelateId(@Param("relateId") String relateId);
}
