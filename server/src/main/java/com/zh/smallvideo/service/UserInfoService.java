package com.zh.smallvideo.service;

import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.Channel;
import com.zh.smallvideo.entity.UserInfo;
import org.apache.catalina.User;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.List;
import java.util.Map;

public interface UserInfoService {

    int findUserCountByDepart(String departId);

    Map<String, Object> findUsersByCondition(String condition, String parentId, int level, int pageIndex, int pageSize);

    int addOneInstance(UserInfo userInfo) throws Exception;

    int updateById(UserInfo userInfo, boolean flag) throws Exception;

    void importData(List<UserInfo> list);

    List<UserInfo> findAll();

    RespBean deleteById(String id);

    int updateStatus(int status, String id);

    UserInfo updatePassword(UserInfo userInfo) throws Exception;

    int findUserCountByUsername(String username);

    void export(ExportParam exportParam, HttpServletResponse response);

    Map<String, Object> checkExcel(Map<String, List<Map<String, String>>> sheetList) throws Exception;

    List<UserInfo> findUsersByParentId(String parentId);

    RespBean batchDelete(List<UserInfo> list);

    RespBean batchUpdateStatus(List<UserInfo> list, int status);

    UserInfo findUserById(String id);

    Map<String, List<UserInfo>> loadUsersByAbc();

    void updateUserLoginIpAndToken(String username, String ip, String token);

    UserInfo findUserByUsername(String username);


    UserInfo findUserDetailByUsername(String username);

    int findUserCountByName(String name, String id);

    int findUserCountByEmail(String email, String id);

    UserInfo findUserByLogin(String login);

    List<UserInfo> findUsersByClassify(String company, List<String> classifyList);

    List<UserInfo> findUsersByDepartAndClassify(String departId, String classify);

    List<UserInfo> findUsersByDepartAndClassify(String departId, List<String> classify);

    void downloadWithSelection(HttpServletRequest request, HttpServletResponse response);

    Map<String, UserInfo> allUserMap();
}
