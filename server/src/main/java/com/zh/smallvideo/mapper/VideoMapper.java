package com.zh.smallvideo.mapper;

import com.zh.smallvideo.common.SearchParam;
import com.zh.smallvideo.entity.*;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface VideoMapper {

    List<VideoModel> findListByCondition(@Param("pageIndex") int pageIndex,
                                         @Param("pageSize") int pageSize,
                                         @Param("field") String field,
                                         @Param("value") String value,
                                         @Param("departId") String departId,
                                         @Param("form") VideoParam form,
                                         @Param("classify") String classify,
                                         @Param("userId") String userId);


    int findCountByCondition(@Param("field") String field,
                             @Param("value") String value,
                             @Param("departId") String departId,
                             @Param("form") VideoParam form,
                             @Param("classify") String classify,
                             @Param("userId") String userId);


    Integer selectNextId();


    void batchInsert(List<VideoModel> result);


    void batchUpdate(@Param("param") VideoModel videoModel, @Param("list") List<String> list);

    void deleteById(@Param("id") Integer id);

    List<VideoExport> findExportData(@Param("pageIndex") int pageIndex,
                                     @Param("field") String field,
                                     @Param("value") String value,
                                     @Param("departId") String departId,
                                     @Param("form") VideoParam form,
                                     @Param("classify") String classify,
                                     @Param("userId") String userId);

    void batchImport(@Param("list") List<VideoModel> list);

    int findCountByChannel(@Param("id") String id);

    int findCountByCustomerId(@Param("id") String id);

    List<SqlResModel> execReportSql(String sql);

    List<VideoResult> findVideoResultBySql(String sql);

    List<String> selectVideoNums(@Param("prefixStr") String prefixStr);

}
