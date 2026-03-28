package com.zh.smallvideo.service.impl;

import com.zh.smallvideo.common.*;
import com.zh.smallvideo.entity.*;
import com.zh.smallvideo.mapper.CustomerMapper;
import com.zh.smallvideo.mapper.PictureMapper;
import com.zh.smallvideo.mapper.VideoMapper;
import com.zh.smallvideo.service.CustomerService;
import com.zh.smallvideo.service.DepartmentService;
import com.zh.smallvideo.service.DictService;
import com.zh.smallvideo.service.UserInfoService;
import com.zh.smallvideo.util.ExcelExport;
import com.zh.smallvideo.util.ExcelExportWrapper;
import com.zh.smallvideo.util.ExcelTemplate;
import com.zh.smallvideo.util.IdUtils;
import org.junit.platform.commons.util.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class CustomerServiceImpl implements CustomerService {

    private static final Logger logger = LoggerFactory.getLogger(CustomerServiceImpl.class);

    @Value("${uploadPath}")
    private String uploadPath;

    @Autowired
    private CustomerMapper customerMapper;

    @Autowired
    private ExcelExportWrapper exportWrapper;

    @Autowired
    private DictService dictService;

    @Autowired
    private PictureMapper pictureMapper;

    @Autowired
    private VideoMapper videoMapper;

    @Autowired
    private UserInfoService userInfoService;

    @Autowired
    private DepartmentService departmentService;


    @Override
    public Map<String, Object> findListByCondition(int pageIndex, int pageSize, String condition, String departId) {
        List<Customer> list = customerMapper.findListByCondition(pageIndex, pageSize, condition, departId);
        int totalCount = customerMapper.findCountByCondition(condition, departId);
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        map.put("list", list);
        map.put("totalCount", totalCount);
        return map;
    }

    @Override
    public void addCustomer(Customer customer) {
        customer.setId(IdUtils.getUUID());
        customerMapper.addOneInstance(customer);
    }

    @Override
    public void updateCusomer(Customer customer) {
        customerMapper.updateById(customer);
    }

    @Override
    public Map<String, Object> checkExcel(Map<String, List<Map<String, String>>> sheetList, String company) {
        Map<String, Object> result = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Map<String, String>> excelList = sheetList.get(ExportTableEnum.customer.nameZh);
        if (excelList == null || excelList.size() == 0) {
            result.put("flag", false);
            result.put("error", "文件内容为空或导入的模板不正确");
            result.put("list", null);
            return result;
        }
        List<Customer> customerList = new ArrayList<>();
        StringBuffer error = new StringBuffer();
        //校验简称、全称、推广主题、合同主体、销售组
        //合同主体下拉选项
        List<Dict> typeDicts = dictService.findDictByParent("customer_type");
        //推广主题下拉选项
        List<Dict> subjectDicts = dictService.findDictByParent("customer_subject");
        Map<String, String> typeMap = converToDictMap(typeDicts);
        Map<String, String> subjectMap = converToDictMap(subjectDicts);
        //简称、全称校验
        List<Dict> simpleList = dictService.findDictByParent("customer_simplename");
        Map<String, String> simpleMap = converToDictMap(simpleList);
        List<Dict> wholeList = dictService.findDictByParent("customer_wholename");
        Map<String, String> wholeMap = converToDictMap(wholeList);
        List<Department> departments = departmentService.findByCompanyAndClassify("", ClassifyEnum.sale.index);
        Map<String, String> departs = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (Department department : departments) {
            departs.put(department.getName(), department.getId());
        }
        List<Dict> ownerPropOption = dictService.findDictByParent("customer_ownerprop");
        Map<String, String> ownerPropMap = converToDictMap(ownerPropOption);
        List<Customer> all = findCustomerByCompany("");
        Set<String> codeSet = all.stream().map(Customer::getCode).collect(Collectors.toSet());
        StringBuilder msg;
        Customer customer;
        for (int i = 0; i < excelList.size(); i++) {
            //名称非空以及重复校验
            msg = new StringBuilder();
            String code = excelList.get(i).get("客户唯一编码");
            if (StringUtils.isBlank(code)) {
                msg.append("客户唯一编码为空&nbsp;");
            } else {
                code = code.trim();
                if (codeSet.contains(code)) {
                    msg.append("客户唯一编码已存在&nbsp;");
                }
            }
            String ownerPropName = excelList.get(i).get("客户属性");
            ownerPropName = StringUtils.isBlank(ownerPropName) ? "" : ownerPropName.trim();
            String ownerProp = "";
            if (StringUtils.isBlank(ownerPropName)) {
                msg.append("客户属性为空&nbsp");
            } else {
                if (!ownerPropMap.containsKey(ownerPropName)) {
                    msg.append("客户属性不存在&nbsp;");
                } else {
                    ownerProp = ownerPropMap.get(ownerPropName);
                }
            }
            String simpleNameName = excelList.get(i).get("客户简称");
            simpleNameName = StringUtils.isBlank(simpleNameName) ? "" : simpleNameName.trim();
            String simpleName = "";
            if (StringUtils.isBlank(simpleNameName)) {
                msg.append("客户简称为空&nbsp;");
            } else {
                if (!simpleMap.containsKey(simpleNameName)) {
                    msg.append("客户简称不存在&nbsp;");
                } else {
                    simpleName = simpleMap.get(simpleNameName);
                }
            }
            String wholeNameName = excelList.get(i).get("客户全称");
            wholeNameName = StringUtils.isBlank(wholeNameName) ? "" : wholeNameName.trim();
            String wholeName = "";
            if (StringUtils.isBlank(wholeNameName)) {
                msg.append("客户全称为空&nbsp;");
            } else {
                if (!wholeMap.containsKey(wholeNameName)) {
                    msg.append("客户全称不存在&nbsp;");
                } else {
                    wholeName = wholeMap.get(wholeNameName);
                }
            }
            String subjectName = excelList.get(i).get("推广主体");
            String subjectId = "";
            if (!StringUtils.isBlank(subjectName)) {
                if (!subjectMap.containsKey(subjectName)) {
                    msg.append("推广主体不存在&nbsp;");
                } else {
                    subjectId = subjectMap.get(subjectName);
                }
            }
            String typeName = excelList.get(i).get("收款主体");
            String typeId = "";
            if (!StringUtils.isBlank(typeName)) {
                if (!typeMap.containsKey(typeName)) {
                    msg.append("收款主体不存在&nbsp;");
                } else {
                    typeId = typeMap.get(typeName);
                }
            }
            String saleGroupName = excelList.get(i).get("所属销售组");
            saleGroupName = StringUtils.isBlank(saleGroupName) ? "" : saleGroupName.trim();
            String saleGroup = "";
            if (StringUtils.isBlank(saleGroupName)) {
                msg.append("所属销售组为空&nbsp;");
            } else {
                if (saleGroupName.indexOf("_") == 0 && Character.isDigit(saleGroupName.charAt(1))) {
                    saleGroupName = saleGroupName.substring(1);
                }
                if (!departs.containsKey(saleGroupName)) {
                    msg.append("所属销售组不存在或无权限&nbsp;");
                } else {
                    saleGroup = departs.get(saleGroupName);
                }
            }
            String demo = excelList.get(i).get("备注");
            String secondName = excelList.get(i).get("二代简称");
            secondName = StringUtils.isBlank(secondName) ? "" : secondName.trim();
            if (msg.length() > 0) {
                String tip = msg.toString();
                String suffix = "&nbsp;";
                if (tip.endsWith(suffix)) {
                    tip = tip.substring(0, tip.length() - suffix.length());
                }
                error.append("第").append(i + 3).append("行:").append(tip).append("<br>");
            } else {
                customer = new Customer();
                customer.setId(IdUtils.getUUID());
                customer.setSimpleName(simpleName);
                customer.setWholeName(wholeName);
                customer.setTypeId(typeId);
                customer.setSubjectId(subjectId);
                customer.setDemo(demo);
                customer.setSaleGroupId(saleGroup);
                customer.setOwnerProp(ownerProp);
                customer.setSecondName(secondName);
                customer.setCode(code);
                customerList.add(customer);
            }
        }
        logger.error("success:{}", customerList.size());
        logger.error("failed:{}", excelList.size() - customerList.size());
        logger.error(error.toString());
        result.put("flag", customerList.size() > 0);
        result.put("error", error);
        result.put("list", customerList);
        result.put("failed", excelList.size() - customerList.size());
        return result;
    }


    @Override
    public Map<String, String> converToDictMap(List<Dict> typeDicts) {
        return typeDicts.stream().collect(Collectors.toMap(Dict::getName, Dict::getId, (key1, key2) -> key2));
    }

    @Override
    public int findCountByCodeAndId(String code, String id) {
        List<Customer> customers = customerMapper.findByCode(code);
        if (StringUtils.isBlank(id)) {
            return customers.size();
        } else {
            return (int) customers.stream().filter(s -> !s.getId().equals(id)).count();
        }
    }

    @Override
    public void importData(List<Customer> customers) {
        customerMapper.batchInsert(customers);
    }


    @Override
    public Customer getById(String id) {
        return customerMapper.getById(id);
    }

    @Override
    public List<Customer> findCustomerByCompany(String company) {
        return customerMapper.findByCompany(company);
    }

    @Override
    public void export(ExportParam exportParam, HttpServletResponse response, String departId) {
        String fileName = exportParam.getFileName();
        List<CustomerExport> list = customerMapper.findExportData(departId);
        exportWrapper.exportExcel(fileName.substring(0, fileName.lastIndexOf(".")), ExportTableEnum.customer.nameZh, ExportConstant.CUSTOMER_EXPORT_HEADER, list, response, ExcelExport.EXCEL_FILE_2007);
    }

    @Override
    public List<Customer> findAll() {
        return customerMapper.findAll();
    }

    @Override
    public RespBean deleteById(String id) {
        //查询客户是否被使用
        int pictureCount = pictureMapper.findCountByCustomerId(id);
        int videoCount = videoMapper.findCountByCustomerId(id);
        if (pictureCount > 0 || videoCount > 0) {
            return RespBean.succ("exist", null);
        } else {
            customerMapper.deleteById(id);
            return RespBean.succ(null);
        }
    }


    @Override
    public Map<String, Object> findSelectItems(String company) {
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Dict> typeOption = dictService.findDictByParent("customer_type");
        List<Dict> subjectOption = dictService.findDictByParent("customer_subject");
        List<Dict> simpleNameOption = dictService.findDictByParent("customer_simplename");
        List<Dict> wholeNameOption = dictService.findDictByParent("customer_wholename");
        List<Dict> ownerPropOption = dictService.findDictByParent("customer_ownerprop");
        List<Department> saleGroupOption = departmentService.findByCompanyAndClassify("", ClassifyEnum.sale.index);
        map.put("typeOption", typeOption);
        map.put("saleGroupOption", saleGroupOption);
        map.put("subjectOption", subjectOption);
        map.put("simpleNameOption", simpleNameOption);
        map.put("wholeNameOption", wholeNameOption);
        map.put("ownerPropOption", ownerPropOption);
        return map;
    }

    @Override
    public void downloadWithSelection(HttpServletRequest request, HttpServletResponse response) {
        String[] subjectArr = dictService.findDictStrByParent("customer_subject").toArray(new String[0]);
        String[] typeArr = dictService.findDictStrByParent("customer_type").toArray(new String[0]);
        String[] simpleArr = dictService.findDictStrByParent("customer_simplename").toArray(new String[0]);
        String[] wholeArr = dictService.findDictStrByParent("customer_wholename").toArray(new String[0]);
        String[] ownerArr = dictService.findDictStrByParent("customer_ownerprop").toArray(new String[0]);
        List<Department> saleGroupOption = departmentService.findByCompanyAndClassify("", ClassifyEnum.sale.index);
        String[] saleGroupArr = saleGroupOption.stream().map(Department::getName).distinct().toArray(String[]::new);
        //下拉框数据
        ArrayList<String[]> downDatas = new ArrayList<>();
        Collections.addAll(downDatas, ownerArr, simpleArr, wholeArr, subjectArr, typeArr, saleGroupArr);
        //下拉项 客户属性 客户简称 客户全称  推广主体  收款主体 销售组 销售
        String[] downRows = {"1", "3", "4", "5", "6", "7"};
        String filePath = uploadPath + "/template/" + ExportConstant.CUSTOMER_FILENAME;
        String desc = "填表说明：\n客户唯一编码、客户属性、客户简称、客户全称、所属销售组为必填项;";
        ExcelTemplate.createExcelTemplate(filePath, ExportTableEnum.customer.nameZh, ExportConstant.CUSTOMER_EXPORT_HEADER, desc, downDatas, downRows);
        ExcelTemplate.getExcel(filePath, ExportConstant.CUSTOMER_FILENAME, response, request);
    }

    @Override
    public Map<String, List<String>> findGroupPersonMap(String classify) {
        Map<String, List<String>> result = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Department> saleGroupOption = departmentService.findByCompanyAndClassify("", classify);
        List<UserInfo> list;
        List<String> str;
        for (Department department : saleGroupOption) {
            list = userInfoService.findUsersByDepartAndClassify(department.getId(), classify);
            String departName = formatName(department.getName());
            str = new ArrayList<>();
            for (UserInfo userInfo : list) {
                str.add(userInfo.getName());
            }
            result.put(departName, str);
            str = null;
            list = null;
        }
        return result;
    }

    /**
     * 不可数字开头
     */
    static String formatName(String name) {
        name = name.replaceAll("-", "_");
        if (Character.isDigit(name.charAt(0))) {
            name = "_" + name;
        }
        return name;
    }
}
