package com.zh.smallvideo.controller;


import com.zh.smallvideo.common.ExportParam;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.Customer;
import com.zh.smallvideo.entity.UserInfo;
import com.zh.smallvideo.service.CustomerService;
import com.zh.smallvideo.service.UserInfoService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.List;
import java.util.Map;

import static com.zh.smallvideo.util.ExcelImport.importExcel;

@RestController
@RequestMapping(value = "/customer")
public class CustomerController {

    private static final Logger logger = LoggerFactory.getLogger(CustomerController.class);

    @Autowired
    private CustomerService customerService;

    @Autowired
    private UserInfoService userInfoService;


    @GetMapping(value = "/list")
    @ResponseBody
    public RespBean<Map<String, Object>> findListByCondition(
            @RequestParam(value = "condition", required = false) String condition,
            @RequestParam String departId,
            @RequestParam(defaultValue = "1") int pageIndex,
            @RequestParam(defaultValue = "25") int pageSize) {
        try {
            logger.info("==================开始查询customer表====================");
            logger.info("url:/customer/list?pageIndex={}&pageSize={}&name={} ", pageIndex, pageSize, condition);
            departId = "0".equals(departId) ? "" : departId;
            Map<String, Object> map = customerService.findListByCondition(pageIndex, pageSize, condition, departId);
            logger.info("==================查询成功==========================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询customer表数据异常：{}", e.getMessage());
            return RespBean.error(null);
        }
    }

    @GetMapping(value="/info")
    @ResponseBody
    public RespBean<Customer> findInfoById(String id){
        try{
            return RespBean.succ(customerService.getById(id));
        }catch (Exception e){
            logger.error("获取客户详情异常:{}",e);
            return RespBean.error(null);
        }
    }

    @PostMapping(value = "/add")
    @ResponseBody
    public RespBean addCustomer(@RequestBody Customer customer) {
        try {
            logger.info("==================开始添加客户====================");
            logger.info("url:/customer/add");
            customerService.addCustomer(customer);
            logger.info("==================添加客户成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("添加客户数据异常：{}", e.getMessage());
            return RespBean.error(null);
        }
    }


    @PostMapping(value = "/update")
    @ResponseBody
    public RespBean updateCustomer(@RequestBody Customer customer) {
        try {
            logger.info("==================开始修改客户====================");
            logger.info("url:/customer/update");
            customerService.updateCusomer(customer);
            logger.info("==================修改客户成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("修改客户数据异常：{}", e.getMessage());
            return RespBean.error(null);
        }
    }

    @PostMapping("/readExcel")
    public RespBean readExcel(@RequestParam("file") MultipartFile file, @RequestParam String company) {
        try {
            logger.info("开始读取客户excel数据");
            if (file.getSize() > 500 * 1024) {
                return RespBean.error("文件大小不能超过500KB", null);
            }
            Map<String, List<Map<String, String>>> sheetList = importExcel("customer", file.getOriginalFilename(), file.getInputStream());
            Map<String, Object> checkResult = customerService.checkExcel(sheetList, company);
            return RespBean.succ(checkResult);
        } catch (Exception e) {
            logger.error("读取导入的客户excel异常：{}", e);
            return RespBean.error(e.getMessage(), null);
        }

    }

    @PostMapping("/import")
    @ResponseBody
    public RespBean importCustomer(@RequestBody List<Customer> customers) {
        try {
            logger.info("==================开始导入客户====================");
            logger.info("url:/customer/import");
            customerService.importData(customers);
            logger.info("==================导入数据成功====================");
            return RespBean.succ(null);
        } catch (Exception e) {
            logger.error("导入客户数据异常：{}", e.getMessage());
            return RespBean.error(null);
        }
    }

    @PostMapping("/download")
    public void downloadTemplate(HttpServletResponse response, HttpServletRequest request) {
        try {
            logger.info("/customer/download 开始下载客户模板");
            customerService.downloadWithSelection(request, response);
        } catch (Exception e) {
            logger.error("下载渠道模板失败:{}", e.getMessage());

        }

    }


    @PostMapping("/export")
    public void export(@RequestBody ExportParam exportParam, @RequestParam String departId, HttpServletResponse response) {
        try {
            logger.info("==================开始导出客户excel====================");
            logger.info("url:/customer/export");
            customerService.export(exportParam, response, departId);
            logger.info("==================导出客户excel成功====================");
        } catch (Exception e) {
            logger.error("导出客户excel数据异常：{}", e.getMessage());
        }
    }

    @GetMapping("/all")
    @ResponseBody
    public RespBean<List<Customer>> findAllCustomers() {
        try {
            logger.info("==================开始查询所有客户====================");
            logger.info("url:/customer/all");
            List<Customer> list = customerService.findAll();
            logger.info("==================查询所有客户成功====================");
            return RespBean.succ(list);
        } catch (Exception e) {
            logger.error("查询客户数据异常：{}", e.getMessage());
            return RespBean.error(null);
        }
    }

    @GetMapping("/validate")
    @ResponseBody
    public RespBean validateCode(String code, @RequestParam(required = false) String id) {
        try {
            int count = customerService.findCountByCodeAndId(code, id);
            return RespBean.succ(count);
        } catch (Exception e) {
            logger.error("校验客户唯一编码异常:{}", e);
            return RespBean.error(null);
        }
    }

    @GetMapping("/selectItems")
    @ResponseBody
    public RespBean<Map<String, Object>> findSelectItems(@RequestParam String company) {
        try {
            logger.info("==================开始查询所有客户下拉选项====================");
            logger.info("url:/customer/selectItems");
            Map<String, Object> map = customerService.findSelectItems(company);
            logger.info("==================查询所有客户下拉选项====================");
            return RespBean.succ(map);
        } catch (Exception e) {
            logger.error("查询客户数据异常：{}", e.getMessage());
            return RespBean.error(null);
        }
    }

    @GetMapping("/changegroup")
    @ResponseBody
    public RespBean<List<UserInfo>> findUserInfosByGroup(@RequestParam String department) {
        try {
            logger.info("==================开始查询所有销售员下拉选项====================");
            logger.info("url:/customer/changegroup");
            List<UserInfo> list = userInfoService.findUsersByParentId(department);
            logger.info("==================查询所有客户下拉选项====================");
            return RespBean.succ(list);
        } catch (Exception e) {
            logger.error("查询客户数据异常：{}", e.getMessage());
            return RespBean.error(null);
        }
    }

    @DeleteMapping("/delete")
    @ResponseBody
    public RespBean deleteById(@RequestParam String id) {
        try {
            logger.info("==================开始删除客户====================");
            logger.info("url:/customer/delete?id={}", id);
            RespBean respBean = customerService.deleteById(id);
            logger.info("==================删除客户成功====================");
            return respBean;
        } catch (Exception e) {
            logger.error("删除客户数据异常：{}", e.getMessage());
            return RespBean.error(null);
        }
    }

}
