package com.zh.smallvideo.mapper;

import com.zh.smallvideo.entity.MenuPermit;
import com.zh.smallvideo.entity.RoleInfo;
import com.zh.smallvideo.entity.RoleRelation;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface RoleInfoMapper {

    /**
     * 分页查询
     *
     * @param pageIndex
     * @param pageSize
     * @return
     */
    List<RoleInfo> findListByCondition(@Param("pageIndex") int pageIndex, @Param("pageSize") int pageSize);

    /**
     * 查询总数
     *
     * @return
     */
    int findTotalCount();

    /**
     * 添加
     *
     * @param roleInfo
     * @return
     */
    int addOneInstance(RoleInfo roleInfo);

    /**
     * 添加关联
     *
     * @param list
     * @return
     */
    int addRelations(@Param("list") List<RoleRelation> list);

    /**
     * 修改
     *
     * @param roleInfo
     * @return
     */
    int updateById(RoleInfo roleInfo);

    /**
     * 查询用户数量
     *
     * @param roleId
     * @return
     */
    int findUserCountByRoleId(@Param("roleId") String roleId);


    /**
     * 删除角色信息
     *
     * @param id
     * @return
     */
    int deleteById(@Param("id") String id);

    int deleteByIds(@Param("list") List<String> list);

    /**
     * 删除关联用户
     *
     * @param roleId
     * @return
     */
    int deleteRelationsByRoleId(@Param("roleId") String roleId);


    /**
     * 校验角色名称
     *
     * @param roleName
     * @return
     */
    int findCountByRoleName(@Param("roleName") String roleName);


    List<String> findUsersByRoleId(@Param("id") String id);

    int deleteRelationByUserId(@Param("userId") String userId);

    int addPermits(@Param("list") List<MenuPermit> list);

    List<MenuPermit> findPermitsByRoleId(@Param("roleId") String roleId);

    void updatePermits(MenuPermit menuPermit);

    List<MenuPermit> findPermitsByUserId(@Param("userId") String userId);

    List<RoleInfo> findAll();


}
