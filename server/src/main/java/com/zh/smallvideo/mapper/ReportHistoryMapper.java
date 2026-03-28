package com.zh.smallvideo.mapper;

import com.zh.smallvideo.entity.ReportModel;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface ReportHistoryMapper {

    int insert(ReportModel reportModel);

    List<ReportModel> findList(@Param("pageIndex") int pageIndex, @Param("pageSize") int pageSize);

    int count();

    ReportModel findById(Long id);

    int deleteById(Long id);
}
