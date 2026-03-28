package com.zh.smallvideo.service;

import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.Customer;
import com.zh.smallvideo.entity.Dict;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.List;
import java.util.Map;

public interface CustomerService {
    /**
     * 分页搜索
     *
     * @param pageIndex
     * @param pageSize
     * @param condition
     * @return
     */
    Map<String, Object> findListByCondition(int pageIndex, int pageSize, String condition, String departId);

    /**
     * 添加
     *
     * @param customer
     */
    void addCustomer(Customer customer);

    /**
     * 修改
     *
     * @param customer
     */
    void updateCusomer(Customer customer);

    /**
     * 校验excel
     *
     * @param sheetList
     * @return
     */
    Map<String, Object> checkExcel(Map<String, List<Map<String, String>>> sheetList, String company);

    void importData(List<Customer> customers);

    void export(ExportParam exportParam, HttpServletResponse response, String departId);

    List<Customer> findAll();

    RespBean deleteById(String id);

    Map<String, Object> findSelectItems(String groupId);

    void downloadWithSelection(HttpServletRequest request, HttpServletResponse response);


    Map<String, List<String>> findGroupPersonMap(String classify);

    Map<String, String> converToDictMap(List<Dict> typeDicts);

    int findCountByCodeAndId(String code, String id);

    Customer getById(String id);

    List<Customer> findCustomerByCompany(String company);
}
