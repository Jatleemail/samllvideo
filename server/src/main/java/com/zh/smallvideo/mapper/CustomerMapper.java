package com.zh.smallvideo.mapper;

import com.zh.smallvideo.entity.Customer;
import com.zh.smallvideo.entity.CustomerExport;
import com.zh.smallvideo.entity.Dict;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface CustomerMapper {
    /**
     * 按条件查询
     *
     * @param pageIndex
     * @param pageSize
     * @param condition
     * @return
     */
    List<Customer> findListByCondition(@Param("pageIndex") int pageIndex,
                                       @Param("pageSize") int pageSize,
                                       @Param("condition") String condition,
                                       @Param("departId") String departId);


    /**
     * 查询总数
     *
     * @param condition
     * @return
     */
    int findCountByCondition(@Param("condition") String condition, @Param("departId") String departId);

    /**
     * 添加
     *
     * @param customer
     */
    void addOneInstance(Customer customer);

    int updateById(Customer customer);

    int batchInsert(@Param("list") List<Customer> list);

    int deleteById(@Param("id") String id);

    List<Customer> findAll();

    List<CustomerExport> findExportData(@Param("departId") String departId);

    int findCountByChannel(@Param("id") String id);

    List<Customer> findByCode(@Param("code") String code);

    Customer getById(String id);

    List<Customer> findByCompany(String company);
}
