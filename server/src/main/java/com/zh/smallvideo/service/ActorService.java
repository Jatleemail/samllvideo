package com.zh.smallvideo.service;

import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.common.SearchParam;
import com.zh.smallvideo.entity.Actor;
import com.zh.smallvideo.entity.ActorParam;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.List;
import java.util.Map;

public interface ActorService {

    Map<String, Object> findSelectItems();

    Map<String, Object> findListByCondition(int pageIndex, int pageSize, String field, String value, ActorParam actorParam);

    void addActor(Actor actor);

    void updateActor(Actor actor);

    Map<String, Object> checkExcel(Map<String, List<Map<String, String>>> sheetList);

    void importData(List<Actor> actors);

    void export(ExportParam exportParam, HttpServletResponse response);

    int deleteById(String id);

    int findCountByCondition(String field, String value, ActorParam actorParam);

    Map<String, Object> findSelectItems1();


    void downloadTemplate(HttpServletRequest request, HttpServletResponse response);
}
