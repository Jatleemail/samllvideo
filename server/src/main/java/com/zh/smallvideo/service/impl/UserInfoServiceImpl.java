package com.zh.smallvideo.service.impl;

import com.zh.smallvideo.common.*;
import com.zh.smallvideo.entity.*;
import com.zh.smallvideo.mapper.DictMapper;
import com.zh.smallvideo.mapper.UserInfoMapper;
import com.zh.smallvideo.service.DepartmentService;
import com.zh.smallvideo.service.DictService;
import com.zh.smallvideo.service.RoleInfoService;
import com.zh.smallvideo.service.UserInfoService;
import com.zh.smallvideo.util.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.*;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class UserInfoServiceImpl implements UserInfoService {

    @Value("${uploadPath}")
    private String uploadPath;

    @Autowired
    private UserInfoMapper userInfoMapper;

    @Autowired
    private ExcelExportWrapper exportWrapper;

    @Autowired
    @Lazy
    private DepartmentService departmentService;

    @Autowired
    private PinyinUtil pinyinUtil;

    @Autowired
    private RoleInfoService roleInfoService;

    @Autowired
    private DictMapper dictMapper;

    @Autowired
    private DictService dictService;

    @Override
    public int findUserCountByDepart(String departId) {
        return userInfoMapper.findUserCountByDepart(departId);
    }

    @Override
    public Map<String, Object> findUsersByCondition(String condition, String parentId, int level, int pageIndex, int pageSize) {
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<UserInfo> list;
        int count;
        if (level == 1) {
            list = userInfoMapper.findListByCompany(condition, parentId, pageIndex, pageSize);
            count = userInfoMapper.findCountByCompany(condition, parentId);
        } else {
            list = userInfoMapper.findListByCondition(condition, parentId, pageIndex, pageSize);
            count = userInfoMapper.findCountByCondition(condition, parentId);
        }
        List<Dict> classifyList = dictService.findDictByParent("userinfo_classify");
        Map<String, String> classifyMap = convertToDictMap(classifyList);
        for (UserInfo userInfo : list) {
            int status = userInfo.getStatus();
            userInfo.setStatusName(StatusEnum.getNameByIndex(status));
            List<String> roles = userInfoMapper.findRolesByUserId(userInfo.getId());
            userInfo.setRoles(roles);
            String classifyIds = userInfo.getClassifyIds();
            if (!StringUtils.isEmpty(classifyIds)) {
                List<String> classify = Arrays.asList(classifyIds.split(","));
                userInfo.setClassifyId(classify);
                String classifyName = convertIdToName(classifyMap, classify);
                userInfo.setClassifyName(classifyName);
            }
        }
        map.put("list", list);
        map.put("totalCount", count);
        return map;
    }

    private String convertIdToName(Map<String, String> idMap, List<String> ids) {
        String result = "";
        if (ids != null && ids.size() > 0) {
            StringBuilder stringBuilder = new StringBuilder();
            for (String id : ids) {
                String name = idMap.get(id);
                if (!StringUtils.isEmpty(name)) {
                    stringBuilder.append(idMap.get(id)).append("，");
                }
            }
            if (org.junit.platform.commons.util.StringUtils.isNotBlank(stringBuilder.toString())) {
                result = stringBuilder.substring(0, stringBuilder.lastIndexOf("，"));
            }
        }
        return result;
    }

    @Override
    public int addOneInstance(UserInfo userInfo) throws Exception {
        String userId = IdUtils.getUUID();
        userInfo.setId(userId);
        String pwd = userInfo.getPassword();
        String base64 = Base64Util.encryptBASE64(pwd.getBytes());
        userInfo.setPassword(base64);
        int count = userInfoMapper.addOneInstance(userInfo);
        List<String> roles = userInfo.getRoles();
        if (roles != null && roles.size() > 0) {
            List<RoleRelation> list = new ArrayList<>();
            buildRelationList(roles, userId, list);
            roleInfoService.addRelations(list);
        }
        return count;
    }

    @Override
    public int updateById(UserInfo userInfo, boolean flag) throws Exception {
        String pwd = userInfo.getPassword();
        if (flag) {
            pwd = Base64Util.encryptBASE64(pwd.getBytes());
        }
        userInfo.setPassword(pwd);
        int count = userInfoMapper.updateById(userInfo);
        List<String> roles = userInfo.getRoles();
        if (roles != null && roles.size() > 0) {
            String userId = userInfo.getId();
            roleInfoService.deleteRelationByUserId(userId);
            List<RoleRelation> list = new ArrayList<>();
            buildRelationList(roles, userId, list);
            roleInfoService.addRelations(list);
        }
        return count;
    }

    private void buildRelationList(List<String> roles, String userId, List<RoleRelation> list) {
        for (String roleId : roles) {
            RoleRelation roleRelation = new RoleRelation();
            roleRelation.setId(IdUtils.getUUID());
            roleRelation.setRoleId(roleId);
            roleRelation.setUserId(userId);
            list.add(roleRelation);
        }
    }

    @Override
    public void importData(List<UserInfo> list) {
        userInfoMapper.batchAdd(list);
    }

    @Override
    public List<UserInfo> findAll() {
        return userInfoMapper.findAll();
    }

    @Override
    public Map<String, UserInfo> allUserMap() {
        Map<String, UserInfo> map = new HashMap<>();
        List<UserInfo> list = userInfoMapper.selectAll();
        for (UserInfo userInfo : list) {
            map.put(userInfo.getId(), userInfo);
        }
        return map;
    }

    @Override
    public RespBean deleteById(String id) {
        int customerCount = dictMapper.findCountByField("customer", "saleperson", id);
        if (customerCount > 0) {
            return RespBean.succ("exist", null);
        }
        int pictureCount = dictMapper.findCountByCondition("picture", " (productperson='" + id + "' or applyperson='" + id + "')");
        if (pictureCount > 0) {
            return RespBean.succ("exist", null);
        }
        int stageCount = dictMapper.findCountByCondition("stage", " (applyperson='" + id + "' or confirmperson='" + id + "')");
        if (stageCount > 0) {
            return RespBean.succ("exist", null);
        }
        int videoCount = dictMapper.findCountByCondition("video", "(productperson='" + id + "' or applyperson='" + id + "' or photoperson='" + id + "' or directorperson='" + id + "')");
        if (videoCount > 0) {
            return RespBean.succ("exist", null);
        }
        userInfoMapper.deleteById(id);
        roleInfoService.deleteRelationByUserId(id);
        return RespBean.succ(null);
    }

    @Override
    public RespBean batchDelete(List<UserInfo> list) {
        List<String> failed = new ArrayList<>();
        List<String> delete = new ArrayList<>();
        for (UserInfo userInfo : list) {
            String id = userInfo.getId();
            int customerCount = dictMapper.findCountByField("customer", "saleperson", id);
            if (customerCount > 0) {
                failed.add(id);
                continue;
            } else {
                int pictureCount = dictMapper.findCountByCondition("picture", " (productperson='" + id + "' or applyperson='" + id + "')");
                if (pictureCount > 0) {
                    failed.add(id);
                    continue;
                } else {
                    int stageCount = dictMapper.findCountByCondition("stage", " (applyperson='" + id + "' or confirmperson='" + id + "')");
                    if (stageCount > 0) {
                        failed.add(id);
                        continue;
                    } else {
                        int videoCount = dictMapper.findCountByCondition("video", "(productperson='" + id + "' or applyperson='" + id + "' or photoperson='" + id + "' or directorperson='" + id + "')");
                        if (videoCount > 0) {
                            failed.add(id);
                        } else {
                            delete.add(id);
                            roleInfoService.deleteRelationByUserId(id);
                        }
                    }
                }
            }
        }
        int succ = 0;
        if (delete.size() > 0) {
            succ = userInfoMapper.batchDelete(delete);
        }
        String msg = "成功删除" + succ + "条";
        if (failed.size() > 0) {
            msg = msg + "," + failed.size() + "条数据已被使用，禁止删除！";
        }
        return RespBean.succ(msg, null);
    }

    @Override
    public RespBean batchUpdateStatus(List<UserInfo> list, int status) {
        return userInfoMapper.batchUpdateStatus(list, status);
    }

    @Override
    public int updateStatus(int status, String id) {
        return userInfoMapper.updateStatus(status, id);
    }

    @Override
    public UserInfo updatePassword(UserInfo userInfo) throws Exception {

        String pwd = userInfo.getPassword();
        String base64 = Base64Util.encryptBASE64(pwd.getBytes());
        userInfo.setPassword(base64);
        userInfoMapper.updatePassword(userInfo);
        return findUserDetailByUsername(userInfo.getUsername());
    }

    @Override
    public int findUserCountByUsername(String username) {
        return userInfoMapper.selectCountByUsername(username);
    }


    @Override
    public int findUserCountByName(String name, String id) {
        if (StringUtils.isEmpty(id)) {
            return userInfoMapper.selectCountByName(name);
        } else {
            UserInfo userInfo = userInfoMapper.findUserById(id);
            if (userInfo != null && name.equals(userInfo.getName())) {
                return 0;
            }
            return userInfoMapper.selectCountByName(name);
        }

    }

    @Override
    public int findUserCountByEmail(String email, String id) {
        if (StringUtils.isEmpty(id)) {
            return userInfoMapper.selectCountByEmail(email);
        } else {
            UserInfo userInfo = userInfoMapper.findUserById(id);
            if (userInfo != null && !StringUtils.isEmpty(userInfo.getEmail()) && email.equals(userInfo.getEmail())) {
                return 0;
            }
            return userInfoMapper.selectCountByEmail(email);
        }
    }

    @Override
    public void downloadWithSelection(HttpServletRequest request, HttpServletResponse response) {
        List<String> zhineng = dictService.findDictStrByParent("userinfo_classify");
        String[] str1 = zhineng.toArray(new String[0]);
        List<Department> departments = departmentService.findAll();
        Set<String> set = new HashSet<>();
        for (Department department : departments) {
            set.add(department.getName());
        }
        String[] str2 = set.toArray(new String[0]);
        //下拉框数据
        List<String[]> downData = new ArrayList<>();
        downData.add(str1);
        downData.add(str2);
        String[] downRows = {"5", "4"};
        String filePath = uploadPath + "/template/" + ExportConstant.USER_FILENAME;
        String desc = "填表说明：\n用户名、姓名、密码、所属分组为必填项;\n" +
                "身份证号、手机、Email请填写正确的格式;\n职能为多个请用英文逗号隔开";
        ExcelTemplate.createExcelTemplate(filePath, ExportTableEnum.user.nameZh, ExportConstant.USER_IMPORT_HEADER, desc, downData, downRows);
        ExcelTemplate.getExcel(filePath, ExportConstant.USER_FILENAME, response, request);
    }


    @Override
    public void export(ExportParam exportParam, HttpServletResponse response) {
        String fileName = exportParam.getFileName();
        List<UserExport> list = userInfoMapper.findAllExport();
        List<Dict> classifyList = dictService.findDictByParent("userinfo_classify");
        Map<String, String> classifyMap = convertToDictMap(classifyList);
        for (UserExport userExport : list) {
            String classifyIds = userExport.getClassifyName();
            if (!StringUtils.isEmpty(classifyIds)) {
                List<String> classify = Arrays.asList(classifyIds.split(","));
                String classifyName = convertIdToName(classifyMap, classify);
                userExport.setClassifyName(classifyName);
            }
        }
        exportWrapper.exportExcel(fileName.substring(0, fileName.lastIndexOf(".")), ExportTableEnum.user.nameZh, ExportConstant.USER_EXPORT_HEADER, list, response, ExcelExport.EXCEL_FILE_2007);
    }

    @Override
    public Map<String, Object> checkExcel(Map<String, List<Map<String, String>>> sheetList) throws Exception {
        Map<String, Object> result = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Map<String, String>> excelList = sheetList.get(ExportTableEnum.user.nameZh);
        if (excelList == null || excelList.size() == 0) {
            result.put("flag", false);
            result.put("error", "文件内容为空或导入的模板不正确");
            result.put("list", null);
            return result;
        }
        List<UserInfo> userInfos = new ArrayList<>();
        StringBuffer error = new StringBuffer();
        //获取分组数据
        List<Department> departments = departmentService.findAll();
        Map<String, Department> departMap = convertToDepartMap(departments);
        List<Dict> classifyList = dictMapper.findDictByParent("userinfo_classify");
        Map<String, String> classifyMap = converToDictMap(classifyList);
        Set<String> nameSet = new HashSet<>();
        List<UserInfo> userInfoList = userInfoMapper.findAll();
        List<String> nameList = new ArrayList<>();
        List<String> emailList = new ArrayList<>();
        List<String> list = new ArrayList<>();
        for (UserInfo userInfo : userInfoList) {
            nameList.add(userInfo.getUsername());
            String str = userInfo.getEmail();
            if (!StringUtils.isEmpty(str)) {
                emailList.add(str);
            }
            list.add(userInfo.getName());

        }
        Pattern patternUser = Pattern.compile("^[0-9a-zA-Z_]{1,30}$");
        Pattern patternIdNumber = Pattern.compile("(^\\d{15}$)|(^\\d{18}$)|(^\\d{17}(\\d|X|x)$)");
        Pattern patternPhone = Pattern.compile("^\\d{11,11}$");
        Pattern patternEmail = Pattern.compile("[a-zA-Z0-9_\\.-]+@([a-zA-Z0-9-]+\\.)+[a-zA-Z0-9]{2,4}");
        Set<String> emailSet = new HashSet<>();
        Set<String> set = new HashSet<>();
        for (int i = 0; i < excelList.size(); i++) {
            //名称非空以及重复校验
            //获取字典值对下拉框进行校验
            StringBuffer msg = new StringBuffer();
            String username = excelList.get(i).get("用户名");
            if (StringUtils.isEmpty(username) || StringUtils.isEmpty(username.trim())) {
                msg.append("用户名不能为空&nbsp;");
            } else {
                username = username.trim();
                //本身excel中是否有重复数据
                if (nameSet.contains(username)) {
                    msg.append("用户名在excel中有重复&nbsp;");
                } else {
                    //名称是否与数据库重复
                    if (nameList.contains(username)) {
                        msg.append("用户名在数据库中已存在&nbsp;");
                    } else {
                        if (!patternUser.matcher(username).matches()) {
                            msg.append("用户名必须为30位以内字母、数字、下划线&nbsp;");
                        }
                    }
                }
                nameSet.add(username);
            }
            String name = excelList.get(i).get("姓名");
            if (StringUtils.isEmpty(name) || StringUtils.isEmpty(name.trim())) {
                msg.append("姓名不能为空&nbsp;");
            } else {
                name = name.trim();
                if (name.length() > 30) {
                    msg.append("姓名长度必须为30以内&nbsp;");
                } else {
                    if (set.contains(name)) {
                        msg.append("姓名在excel中有重复&nbsp;");
                    } else {
                        if (list.contains(name)) {
                            msg.append("姓名在数据库已存在&nbsp");
                        }
                    }
                    set.add(name);
                }
            }
            String password = excelList.get(i).get("密码");
            if (StringUtils.isEmpty(password)) {
                msg.append("密码不能为空&nbsp;");
            } else {
                if (!patternUser.matcher(password).matches()) {
                    msg.append("密码必须为30位的字母、数字、下划线&nbsp;");
                } else {
                    password = Base64Util.encryptBASE64(password.getBytes());
                }
            }
            String departmentName = excelList.get(i).get("所属分组");
            String departmentId = "";
            String simpleName = excelList.get(i).get("简称");
            Department department;
            if (!StringUtils.isEmpty(departmentName)) {
                if (!departMap.containsKey(departmentName)) {
                    msg.append("所属分组不存在&nbsp;");
                } else {
                    department = departMap.get(departmentName);
                    departmentId = department.getId();
                }
            } else {
                msg.append("所属分组为空&nbsp;");
            }
            String classifyName = excelList.get(i).get("职能");
            classifyName = StringUtils.isEmpty(classifyName) ? "" : classifyName.trim();
            List<String> classify = extracted(classifyMap, msg, classifyName, "职能不存在&nbsp;");
            String idNumber = excelList.get(i).get("身份证号");
            idNumber = StringUtils.isEmpty(idNumber) ? "" : idNumber.trim();
            if (!StringUtils.isEmpty(idNumber) && (!patternIdNumber.matcher(idNumber).matches())) {
                msg.append("身份证号格式不正确&nbsp;");
            }
            String phone = excelList.get(i).get("手机");
            phone = StringUtils.isEmpty(phone) ? "" : phone.trim();
            if (!StringUtils.isEmpty(phone) && (!patternPhone.matcher(phone).matches())) {
                msg.append("手机必须为11位数字&nbsp;");
            }
            String email = excelList.get(i).get("Email");
            email = StringUtils.isEmpty(email) ? "" : email.trim();
            if (!StringUtils.isEmpty(email)) {
                if (!patternEmail.matcher(email).matches()) {
                    msg.append("Email格式不正确&nbsp;");
                } else {
                    if (emailSet.contains(email)) {
                        msg.append("Email在excel中有重复数据&nbsp;");
                    } else if (emailList.contains(email)) {
                        msg.append("Email在数据库已存在&nbsp;");
                    }
                    emailSet.add(email);
                }

            }
            String remarks = excelList.get(i).get("备注");
            if (msg.length() > 0) {
                String tip = msg.toString();
                String suffix = "&nbsp;";
                if (tip.endsWith(suffix)) {
                    tip.substring(0, tip.length() - suffix.length());
                }
                error.append("第").append(i + 3).append("行:").append(tip).append("<br>");
            } else {
                UserInfo userInfo = new UserInfo();
                userInfo.setId(IdUtils.getUUID());
                userInfo.setName(name);
                userInfo.setUsername(username);
                userInfo.setDepartment(departmentId);
                userInfo.setPassword(password);
                userInfo.setSimpleName(simpleName);
                userInfo.setPhone(phone);
                userInfo.setEmail(email);
                userInfo.setStatus(1);
                userInfo.setClassifyId(classify);
                userInfo.setIdNumber(idNumber);
                userInfo.setRemarks(remarks);
                userInfos.add(userInfo);
            }
        }
        result.put("flag", userInfos.size() > 0);
        result.put("error", error);
        result.put("list", userInfos);
        result.put("failed", excelList.size() - userInfos.size());
        return result;
    }


    private List<String> extracted(Map<String, String> classifyMap, StringBuffer msg, String classify, String tip) {
        List<String> list = new ArrayList<>();
        if (org.junit.platform.commons.util.StringUtils.isNotBlank(classify)) {
            String[] arr = classify.replaceAll("，", ",").split(",");
            for (String str : arr) {
                if (classifyMap.containsKey(str)) {
                    list.add(classifyMap.get(str));
                }
            }
            if (list.size() == 0) {
                msg.append(tip);
            }

        }
        return list;
    }

    private Map<String, String> convertToDictMap(List<Dict> list) {
        Map<String, String> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (Dict dict : list) {
            map.put(dict.getId(), dict.getName());
        }
        return map;
    }

    private Map<String, String> converToDictMap(List<Dict> list) {
        Map<String, String> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (Dict dict : list) {
            map.put(dict.getName(), dict.getId());
        }
        return map;
    }

    @Override
    public List<UserInfo> findUsersByParentId(String parentId) {
        return userInfoMapper.findUsersByParentId(parentId);
    }

    @Override
    public UserInfo findUserById(String id) {
        UserInfo userInfo = userInfoMapper.findUserById(id);
        List<String> list = userInfoMapper.findRoleNames(id);
        String roles = "";
        if (list != null && list.size() > 0) {
            roles = String.join(",", list);
        }
        userInfo.setRoleNames(roles);
        return userInfo;
    }

    @Override
    public Map<String, List<UserInfo>> loadUsersByAbc() {
        List<UserInfo> list = userInfoMapper.findAll();
        return pinyinUtil.sort(list);
    }


    @Override
    public void updateUserLoginIpAndToken(String username, String ip, String token) {
        userInfoMapper.updateUserLoginInfo(username, ip, token);
    }

    @Override
    public UserInfo findUserByLogin(String login) {
        List<UserInfo> userInfos = userInfoMapper.findUserByLogin(login);
        if (userInfos != null && userInfos.size() == 1) {
            return userInfos.get(0);
        }
        return null;
    }

    @Override
    public List<UserInfo> findUsersByClassify(String company, List<String> classifyList) {
        return userInfoMapper.findUsersByClassify(company, classifyList);
    }

    @Override
    public List<UserInfo> findUsersByDepartAndClassify(String departId, String classify) {
        return userInfoMapper.findUsersByDepartAndClassify(departId, classify);
    }

    @Override
    public List<UserInfo> findUsersByDepartAndClassify(String departId, List<String> classify) {
        return userInfoMapper.findUsersByDepartAndClassifies(departId, classify);
    }

    @Override
    public UserInfo findUserByUsername(String username) {
        List<UserInfo> userInfos = userInfoMapper.findUserByUsername(username);
        if (userInfos != null && userInfos.size() == 1) {
            return userInfos.get(0);
        }
        return null;
    }

    @Override
    public UserInfo findUserDetailByUsername(String username) {
        UserInfo userInfo = findUserByLogin(username);
        if (userInfo != null) {
            List<MenuPermit> permits = roleInfoService.findPermitsByUserId(userInfo.getId());
            Map<String, Integer> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
            Set<Integer> set = new HashSet<>();
            Set<Integer> picSet = new HashSet<>();
            Set<Integer> videoSet = new HashSet<>();
            Set<Integer> stageSet = new HashSet<>();
            for (MenuPermit menuPermit : permits) {
                String id = menuPermit.getMenuId();
                Integer maxPermit = 0;
                if (map.containsKey(id)) {
                    maxPermit = map.get(id);
                }
                int view = menuPermit.getView() ? 1 : 0;
                int viewAll = menuPermit.getViewall() ? 2 : 0;
                int edit = menuPermit.getEdit() ? 3 : 0;
                int delete = menuPermit.getDelete() ? 4 : 0;
                Integer[] numbers = {view, viewAll, edit, delete};
                int max = Collections.max(Arrays.asList(numbers));
                map.put(id, maxPermit < max ? max : maxPermit);
                if ("customer".equals(id)) {
                    set.addAll(new HashSet<>(Arrays.asList(numbers)));
                } else if ("picture".equals(id)) {
                    picSet.addAll(new HashSet<>(Arrays.asList(numbers)));
                } else if ("video".equals(id)) {
                    videoSet.addAll(new HashSet<>(Arrays.asList(numbers)));
                } else if ("stage".equals(id)) {
                    stageSet.addAll(new HashSet<>(Arrays.asList(numbers)));
                }
            }
            set.remove(0);
            picSet.remove(0);
            videoSet.remove(0);
            userInfo.setCustomerPermits(set);
            userInfo.setPicturePermits(picSet);
            userInfo.setVideoPermits(videoSet);
            userInfo.setMenuPermits(map);
            userInfo.setStagePermits(stageSet);
            List<String> roles = userInfoMapper.findRolesByUserId(userInfo.getId());
            userInfo.setRoles(roles);
            return userInfo;
        }
        return null;
    }

    private Map<String, Department> convertToDepartMap(List<Department> departments) {
        Map<String, Department> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (Department department : departments) {
            map.put(department.getName(), department);
        }
        return map;
    }

}
