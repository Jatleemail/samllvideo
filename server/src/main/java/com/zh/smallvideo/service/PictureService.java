package com.zh.smallvideo.service;

import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.entity.PictureBase;
import com.zh.smallvideo.entity.PictureModel;
import com.zh.smallvideo.entity.VideoParam;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.List;
import java.util.Map;

public interface PictureService {
    Map<String, Object> findListByCondition(int pageIndex, int pageSize, String field, String value, String departId, VideoParam videoParam, String classify, String userId);

    void add(PictureBase pictureBase);

    Map<String, Object> findSelectItems(String company);

    void update(PictureModel pictureModel);

    void deleteById(Integer id);

    void export(String departId, ExportParam exportParam, HttpServletResponse response, String classify, String userId);

    Map<String, Object> checkExcel(Map<String, List<Map<String, String>>> sheetList, String company);

    void importData(List<PictureModel> pictureModels);

    Map<String, Object> findSelectItems1(String company);

    void downloadWithSelection(HttpServletRequest request, HttpServletResponse response);
}
