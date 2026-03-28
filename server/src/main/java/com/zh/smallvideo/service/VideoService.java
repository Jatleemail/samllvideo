package com.zh.smallvideo.service;

import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.entity.VideoBase;
import com.zh.smallvideo.entity.VideoModel;
import com.zh.smallvideo.entity.VideoParam;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.List;
import java.util.Map;

public interface VideoService {

    void add(VideoBase videoBase);

    Map<String, Object> findListByCondition(int pageIndex, int pageSize, String field, String value, String departId, VideoParam videoParam, String classify, String userId);

    void update(VideoModel videoModel);

    Map<String, Object> findSelectItems(String company, String depart);

    void deleteById(Integer id);

    void export(ExportParam exportParam, String departId, HttpServletResponse response, String classify, String userId);

    void importData(List<VideoModel> videoModels);

    Map<String, Object> checkExcel(Map<String, List<Map<String, String>>> sheetList, String company);

    Map<String, Object> findSelectItems1(String company);

    void downloadWithSelection(HttpServletRequest request, HttpServletResponse response);
}
