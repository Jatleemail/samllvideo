package com.zh.smallvideo.mapper;


import com.zh.smallvideo.entity.*;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface StageMapper {

    int batchInsert(@Param("list") List<StageModel> list);

    List<StageModel> findListByCondition(@Param("pageIndex") int pageIndex,
                                         @Param("pageSize") int pageSize,
                                         @Param("form") StageParam form);

    int findCountByCondition(@Param("form") StageParam form);

    List<StageModel> findAll();

    int deleteById(@Param("id") String id);

    List<StageExport> findExportData(@Param("form") StageParam stageParam);

    void updateById(@Param("form") StageModel stageModel);

    List<StageModel> findAllByStatus(boolean all);
}
