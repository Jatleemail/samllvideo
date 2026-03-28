package com.zh.smallvideo.service;

import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.ParamSetting;
import com.zh.smallvideo.entity.ReportModel;
import com.zh.smallvideo.entity.ReportViewModel;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.List;
import java.util.Map;

public interface ReportService {

    RespBean save(ParamSetting paramSetting);

    ParamSetting findInfo();

    Map<String, Object> listHistory(int pageIndex, int pageSize);

    RespBean saveParam(ReportModel reportModel);

    Map<String, Object> listReport(Long id);

    void download(Long id, HttpServletResponse response);

    void deleteById(Long id);
}
