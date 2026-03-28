package com.zh.smallvideo.mapper;

import com.zh.smallvideo.entity.Department;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface DepartmentMapper {


    /**
     * 查询列表
     *
     * @param pageIndex
     * @param pageSize
     * @return
     */
    List<Department> findListByParentIdAndPage(@Param("companyId") String companyId, @Param("pageIndex") int pageIndex, @Param("pageSize") int pageSize);

    /**
     * 查询总数
     *
     * @return
     */
    int findCountByParentId(@Param("companyId") String companyId);

    /**
     * 添加
     *
     * @param department
     * @return
     */
    int addOneInstance(Department department);

    /**
     * 修改
     *
     * @param department
     * @return
     */
    int updateById(Department department);

    /**
     * 删除
     *
     * @param id
     * @return
     */
    int deleteById(@Param("id") String id);

    /**
     * 校验名称是否重复
     *
     * @param name
     * @return
     */
    int findCountByName(@Param("name") String name);

    /**
     * 查询所有
     *
     * @return
     */
    List<Department> findAll();


    /**
     * 根据id查询
     *
     * @param id
     * @return
     */
    Department findById(@Param("id") String id);

    List<Department> findByParentId(@Param("companyId") String companyId);

    List<Department> findByName(@Param("name") String name);

    int batchDelete(@Param("list") List<String> list);

    List<Department> findByCompanyAndClassify(@Param("company") String company, @Param("classify") String classify);

    int updateOrderIndex(@Param("orderIndex") int orderIndex, @Param("id") String id);
}
