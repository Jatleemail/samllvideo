package com.zh.smallvideo.service;

import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.Channel;
import org.json.JSONObject;

import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.List;
import java.util.Map;

public interface ChannelService {

    Map<String, Object> findListByCondition(int pageIndex, int pageSize, String name);

    void addChannel(Channel channel);

    void updateChannel(Channel channel);

    int findChannelCountByCondition(String name);

    void importData(List<Channel> list);

    List<Channel> findAll();

    RespBean deleteById(String id);

    int findChannelCountByName(String media, String line);

    void export(ExportParam exportParam, HttpServletResponse response);

    Map<String, Object> checkExcel(Map<String, List<Map<String, String>>> sheetList) throws Exception;

    void downloadTemplate(HttpServletRequest request, HttpServletResponse response);

    Map<String, List<String>> getChannelStringListMap();

    Map<String, List<Channel>> getChannelMapList();

}
