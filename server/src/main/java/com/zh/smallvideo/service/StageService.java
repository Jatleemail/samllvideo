package com.zh.smallvideo.service;

import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.entity.StageModel;
import com.zh.smallvideo.entity.StageParam;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.List;
import java.util.Map;

public interface StageService {

    Map<String, Object> findListByCondition(int pageIndex, int pageSize, String field, String value, StageParam videoParam, boolean all);

    void add(StageModel stageModel);

    Map<String, Object> findSelectItems(String company);

    void export(ExportParam exportParam, HttpServletResponse response);

    void deleteById(String id);

    void update(StageModel stageModel);

    Map<String, Object> checkExcel(String company, Map<String, List<Map<String, String>>> sheetList);

    void importData(List<StageModel> stageModels);

    void downloadWithSelection(HttpServletRequest request, HttpServletResponse response);

}
