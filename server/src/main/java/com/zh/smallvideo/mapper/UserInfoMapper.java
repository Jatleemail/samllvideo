package com.zh.smallvideo.mapper;

import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.UserExport;
import com.zh.smallvideo.entity.UserInfo;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface UserInfoMapper {

    /**
     * 查询分组是否被使用
     *
     * @param departId
     * @return
     */
    int findUserCountByDepart(@Param("departId") String departId);

    /**
     * 查询列表
     *
     * @return
     */
    List<UserInfo> findListByCondition(@Param("condition") String condition, @Param("departId") String departId,
                                       @Param("pageIndex") int pageIndex,
                                       @Param("pageSize") int pageSize);

    /**
     * 查询总数
     *
     * @param departId
     * @return
     */
    int findCountByCondition(@Param("condition") String condition, @Param("departId") String departId);

    /**
     * 添加
     *
     * @param userInfo
     * @return
     */
    int addOneInstance(UserInfo userInfo);

    /**
     * 批量添加
     *
     * @param list
     * @return
     */
    int batchAdd(@Param("list") List<UserInfo> list);

    /**
     * 修改
     *
     * @param userInfo
     * @return
     */
    int updateById(UserInfo userInfo);

    /**
     * 修改状态
     *
     * @param status
     * @param id
     * @return
     */
    int updateStatus(@Param("status") int status, @Param("id") String id);

    /**
     * 删除
     *
     * @param id
     * @return
     */
    int deleteById(@Param("id") String id);

    /**
     * 校验登录名
     *
     * @param username
     * @return
     */
    int selectCountByUsername(@Param("username") String username);

    /**
     * 修改密码
     *
     * @param userInfo
     * @return
     */
    int updatePassword(UserInfo userInfo);

    /**
     * 查询所有
     *
     * @return
     */
    List<UserInfo> findAll();


    List<UserExport> findAllExport();

    List<UserInfo> findUsersByParentId(@Param("parentId") String parentId);

    int batchDelete(@Param("list") List<String> list);

    RespBean batchUpdateStatus(@Param("list") List<UserInfo> list, @Param("status") int status);

    UserInfo findUserById(@Param("id") String id);

    int updateUserLoginInfo(@Param("username") String username, @Param("ip") String ip, @Param("token") String token);

    List<UserInfo> findUserByUsername(@Param("username") String username);

    List<UserInfo> findListByCompany(@Param("condition") String condition, @Param("company") String company,
                                     @Param("pageIndex") int pageIndex,
                                     @Param("pageSize") int pageSize);

    int findCountByCompany(@Param("condition") String condition, @Param("company") String company);

    List<String> findRolesByUserId(@Param("userId") String userId);

    List<String> findRoleNames(@Param("userId") String userId);


    int selectCountByName(@Param("name") String name);

    int selectCountByEmail(@Param("email") String email);

    List<UserInfo> findUserByLogin(@Param("login") String login);

    List<UserInfo> findUsersByClassify(@Param("company") String company, @Param("list") List<String> classifyList);

    List<UserInfo> findUsersByDepartAndClassify(@Param("departId") String departId, @Param("classify") String classify);

    List<UserInfo> findUsersByDepartAndClassifies(@Param("departId") String departId, @Param("list") List<String> list);

    List<UserInfo> selectAll();
}
