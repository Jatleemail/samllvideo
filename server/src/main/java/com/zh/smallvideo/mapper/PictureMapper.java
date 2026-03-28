package com.zh.smallvideo.mapper;

import com.zh.smallvideo.entity.PictureExport;
import com.zh.smallvideo.entity.PictureModel;
import com.zh.smallvideo.entity.VideoParam;
import org.apache.ibatis.annotations.Param;
import org.apache.poi.ss.usermodel.Picture;

import java.util.List;

public interface PictureMapper {

    Integer selectNextId();

    List<String> selectPicNums(@Param("prefixStr") String prefixStr);


    int batchInsert(List<PictureModel> list);

    List<PictureModel> findListByCondition(@Param("pageIndex") int pageIndex,
                                           @Param("pageSize") int pageSize,
                                           @Param("field") String field,
                                           @Param("value") String value,
                                           @Param("departId") String departId,
                                           @Param("form") VideoParam form,
                                           @Param("classify") String classify, @Param("userId") String userId);

    int findCountByCondition(@Param("field") String field,
                             @Param("value") String value,
                             @Param("departId") String departId,
                             @Param("form") VideoParam form,
                             @Param("classify") String classify,
                             @Param("userId") String userId);

    void batchUpdate(@Param("param") PictureModel pictureModel, @Param("list") List<String> list);

    int deleteById(@Param("id") int id);

    List<PictureExport> findExportData(@Param("pageIndex") int pageIndex,
                                       @Param("field") String field,
                                       @Param("value") String value,
                                       @Param("departId") String departId,
                                       @Param("form") VideoParam form,
                                       @Param("classify") String classify,
                                       @Param("userId") String userId
    );

    int batchImport(@Param("list") List<PictureModel> list);

    int findCountByChannel(@Param("id") String id);

    int findCountByCustomerId(@Param("id") String id);
}
