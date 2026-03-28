package com.zh.smallvideo.mapper;

import com.zh.smallvideo.common.SearchParam;
import com.zh.smallvideo.entity.Actor;
import com.zh.smallvideo.entity.ActorExport;
import com.zh.smallvideo.entity.ActorParam;
import com.zh.smallvideo.entity.VideoParam;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface ActorMapper {

    List<Actor> findByCondition(@Param("pageIndex") int pageIndex,
                                @Param("pageSize") int pageSize,
                                @Param("field") String field,
                                @Param("value") String value,
                                @Param("form") ActorParam actorParam);

    int findCountByCondition(@Param("field") String field, @Param("value") String value, @Param("form") ActorParam actorParam);

    int addOneInstance(Actor actor);

    int updateById(Actor actor);

    int deleteById(@Param("id") String id);

    void batchInsert(List<Actor> actors);

    List<ActorExport> findExportData(@Param("common") SearchParam searchParam, @Param("form") ActorParam actorParam);

    List<Actor> findAll();

    List<Actor> findAllByCondition(@Param("form") ActorParam actorParam);
}
