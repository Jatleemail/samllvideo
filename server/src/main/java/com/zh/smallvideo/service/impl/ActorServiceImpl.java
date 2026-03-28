package com.zh.smallvideo.service.impl;

import com.zh.smallvideo.common.*;
import com.zh.smallvideo.entity.*;
import com.zh.smallvideo.mapper.ActorMapper;
import com.zh.smallvideo.service.ActorService;
import com.zh.smallvideo.service.DictService;
import com.zh.smallvideo.service.FileService;
import com.zh.smallvideo.util.*;
import org.junit.platform.commons.util.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class ActorServiceImpl implements ActorService {

    @Value("${uploadPath}")
    private String uploadPath;

    @Autowired
    private DictService dictService;

    @Autowired
    private ActorMapper actorMapper;

    @Autowired
    private ExcelExportWrapper exportWrapper;

    @Autowired
    private FileService fileService;

    @Override
    public Map<String, Object> findSelectItems() {
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Dict> typeList = dictService.findDictByParent(CommonConst.DICT_ACTOR_TYPE);
        List<Dict> hangyeList = dictService.findDictByParent(CommonConst.DICT_ACTOR_HANGYE);
        List<Dict> leixingList = dictService.findDictByParent(CommonConst.DICT_ACTOR_LEIXING);
        List<Dict> jueseList = dictService.findDictByParent(CommonConst.DICT_ACTOR_JUESE);
        List<Dict> ageList = dictService.findDictByParent(CommonConst.DICT_ACTOR_AGE);
        List<Dict> cardTypeList = dictService.findDictByParent(CommonConst.DICT_CARD_TYPE);
        map.put("actorTypeOption", typeList);
        map.put("hangyeOption", hangyeList);
        map.put("leixingOption", leixingList);
        map.put("jueseOption", jueseList);
        map.put("ageLevelOption", ageList);
        map.put("cardTypeOption", cardTypeList);
        return map;
    }


    @Override
    public Map<String, Object> findListByCondition(int pageIndex, int pageSize, String field, String value, ActorParam actorParam) {
        List<Actor> list;
        int count = 0;
        String ageParam = actorParam.getAgeLevel();
        if (!StringUtils.isBlank(field)) {
            if ("ageLevel".equals(field) || "hangye".equals(field)) {
                list = actorMapper.findAll();
            } else {
                list = actorMapper.findByCondition(pageIndex, pageSize, field, value, actorParam);
                count = actorMapper.findCountByCondition(field, value, actorParam);
            }
        } else {
            if (!StringUtils.isBlank(ageParam)) {
                list = actorMapper.findAllByCondition(actorParam);
            } else {
                list = actorMapper.findByCondition(pageIndex, pageSize, field, value, actorParam);
                count = actorMapper.findCountByCondition(field, value, actorParam);
            }
        }
        List<Dict> hangyeList = dictService.findDictByParent(CommonConst.DICT_ACTOR_HANGYE);
        List<Dict> leixingList = dictService.findDictByParent(CommonConst.DICT_ACTOR_LEIXING);
        List<Dict> jueseList = dictService.findDictByParent(CommonConst.DICT_ACTOR_JUESE);
        Map<String, String> hangyeMap = convertToDictMap(hangyeList);
        Map<String, String> leixingMap = convertToDictMap(leixingList);
        Map<String, String> jueseMap = convertToDictMap(jueseList);
        List<Actor> filterList = new ArrayList<>();
        for (Actor actor : list) {
            String ageLevel = actor.getAgeLevelName();
            String hy = actor.getHangyeName();
            if (!StringUtils.isBlank(hy)) {
                actor.setHangye(Arrays.asList(hy.split(",")));
            }
            String lx = actor.getLeixingName();
            if (!StringUtils.isBlank(lx)) {
                actor.setLeixing(Arrays.asList(lx.split(",")));
            }
            String js = actor.getJueseName();
            if (!StringUtils.isBlank(js)) {
                actor.setJuese(Arrays.asList(js.split(",")));
            }
            String hangye = convertIdToName(hangyeMap, actor.getHangye());
            String leixing = convertIdToName(leixingMap, actor.getLeixing());
            String juese = convertIdToName(jueseMap, actor.getJuese());
            actor.setHangyeName(hangye);
            actor.setJueseName(juese);
            actor.setLeixingName(leixing);
            int sex = actor.getActorSex();
            String sexName = sex == 1 ? "男" : "女";
            actor.setActorSexName(sexName);
            List<FileData> cardFiles = fileService.findFileListByRelateIdAndModule(actor.getId(), "actor_card");
            List<FileData> photoFiles = fileService.findFileListByRelateIdAndModule(actor.getId(), "actor_photo");
            List<FileData> videoFiles = fileService.findFileListByRelateIdAndModule(actor.getId(), "actor_video");
            actor.setCardFiles(cardFiles);
            actor.setPhotoFiles(photoFiles);
            actor.setVideoFiles(videoFiles);
            if (!StringUtils.isBlank(field)) {
                if (!StringUtils.isBlank(value)) {
                    //过滤年龄段
                    if ("ageLevel".equals(field) && ageLevel != null && ageLevel.contains(value)) {
                        filterList.add(actor);
                    } else if ("hangye".equals(field) && hangye != null && hangye.contains(value)) {
                        filterList.add(actor);
                    }
                } else {
                    filterList.add(actor);
                }
            } else {
                if (!StringUtils.isBlank(ageParam) && ageLevel != null && ageLevel.equals(ageParam)) {
                    filterList.add(actor);
                }
            }
        }
        if ((!StringUtils.isBlank(field) && "ageLevel".equals(field) || "hangye".equals(field)) || (!StringUtils.isBlank(ageParam))) {
            count = filterList.size();
            if (count > 0) {
                int totalPage = count % pageSize == 0 ? count / pageSize : count / pageSize + 1;
                // 当前第几页数据
                int currentPage = Math.min(totalPage, pageIndex);
                // 起始索引
                int fromIndex = pageSize * (currentPage - 1);
                // 结束索引
                int toIndex = Math.min(pageSize * currentPage, count);
                list = filterList.subList(fromIndex, toIndex);
            } else {
                list = filterList;
            }
        }
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        map.put("list", list);
        map.put("totalCount", count);
        return map;
    }

    @Override
    public int findCountByCondition(String field, String value, ActorParam actorParam) {
        return actorMapper.findCountByCondition(field, value, actorParam);
    }

    @Override
    public Map<String, Object> findSelectItems1() {
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Dict> hangyeOption = dictService.findDictByParent(CommonConst.DICT_ACTOR_HANGYE);
        List<Dict> ageOption = dictService.findDictByParent(CommonConst.DICT_ACTOR_AGE);
        map.put("ageOption", ageOption);
        map.put("hangyeOption", hangyeOption);
        return map;
    }


    @Override
    public void downloadTemplate(HttpServletRequest request, HttpServletResponse response) {
        List<String> ageList = dictService.findDictStrByParent(CommonConst.DICT_ACTOR_AGE);
        List<String> typeList = dictService.findDictStrByParent(CommonConst.DICT_ACTOR_TYPE);
        String[] str3 = typeList.toArray(new String[0]);
        //下拉框数据
        String[] str1 = new String[]{"男", "女"};
        String[] str2 = ageList.toArray(new String[0]);
        ArrayList<String[]> downDatas = new ArrayList<>();
        Collections.addAll(downDatas, str1, str2, str3);
        String[] downRows = {"2", "4", "6"};
        String filePath = uploadPath + "/template/" + ExportConstant.ACTOR_FILENAME;
        String desc = "填表说明：\n姓名、性别、年龄段、当前价位、类别、录入时间为必填项;\n" +
                "当前价位：请填写正整数;\n" +
                "Email、电话请填写正确的格式;\n" +
                "擅长行业：目前存在字典的数据[教育、金融、社交、小说、游戏],多个以英文逗号隔开,例如:教育,社交;\n" +
                "擅长类型：目前存在字典的数据[口播、情景剧]，多个以英文逗号隔开,例如:情景剧;\n" +
                "擅长角色: 目前存在字典的数据[初中生、初中生父亲、初中生母亲、大龄离异女、高中生、高中生母亲、教师]，多个以英文逗号隔开,例如:高中生,初中生;";
        ExcelTemplate.createExcelTemplate(filePath, ExportTableEnum.actor.nameZh, ExportConstant.ACTOR_IMPORT_HEADER, desc, downDatas, downRows);
        ExcelTemplate.getExcel(filePath, ExportConstant.ACTOR_FILENAME, response, request);
    }

    private String convertIdToName(Map<String, String> idMap, List<String> ids) {
        String result = "";
        if (ids != null && ids.size() > 0) {
            StringBuilder stringBuilder = new StringBuilder();
            for (String id : ids) {
                String name = idMap.get(id);
                if (StringUtils.isNotBlank(name)) {
                    stringBuilder.append(idMap.get(id)).append("，");
                }
            }
            if (StringUtils.isNotBlank(stringBuilder.toString())) {
                result = stringBuilder.substring(0, stringBuilder.lastIndexOf("，"));
            }
        }
        return result;
    }

    private Map<String, String> convertToDictMap(List<Dict> hangyeList) {
        return hangyeList.stream().collect(Collectors.toMap(Dict::getId, Dict::getName, (key1, key2) -> key2));
    }

    private Map<String, String> convertToDictNameMap(List<Dict> hangyeList) {
        return hangyeList.stream().collect(Collectors.toMap(Dict::getName, Dict::getId, (key1, key2) -> key2));
    }

    @Override
    public void addActor(Actor actor) {
        String id = IdUtils.getUUID();
        actor.setId(id);
        actorMapper.addOneInstance(actor);
        updateRelateFile(actor, id);
    }


    @Override
    public void updateActor(Actor actor) {
        actorMapper.updateById(actor);
        updateRelateFile(actor, actor.getId());
    }

    @Override
    public Map<String, Object> checkExcel(Map<String, List<Map<String, String>>> sheetList) {
        Map<String, Object> result = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Map<String, String>> excelList = sheetList.get(ExportTableEnum.actor.nameZh);
        if (excelList == null || excelList.size() == 0) {
            result.put("flag", false);
            result.put("error", "文件内容为空或导入的模板不正确");
            result.put("list", null);
            return result;
        }
        List<Dict> types = dictService.findDictByParent(CommonConst.DICT_CARD_TYPE);
        List<Dict> hangyeList = dictService.findDictByParent(CommonConst.DICT_ACTOR_HANGYE);
        List<Dict> leixingList = dictService.findDictByParent(CommonConst.DICT_ACTOR_LEIXING);
        List<Dict> jueseList = dictService.findDictByParent(CommonConst.DICT_ACTOR_JUESE);
        List<Dict> ageList = dictService.findDictByParent(CommonConst.DICT_ACTOR_AGE);
        Map<String, String> ageMap = convertToDictNameMap(ageList);
        Map<String, String> typeMap = convertToDictNameMap(types);
        Map<String, String> hangyeMap = convertToDictNameMap(hangyeList);
        Map<String, String> leixingMap = convertToDictNameMap(leixingList);
        Map<String, String> jueseMap = convertToDictNameMap(jueseList);
        Pattern patternIdNumber = Pattern.compile("(^\\d{18}$)|(^\\d{17}(\\d|X|x)$)");
        Pattern patternEmail = Pattern.compile("^[A-Za-z0-9\\u4e00-\\u9fa5]+@[a-zA-Z0-9_-]+(\\.[a-zA-Z0-9_-]+)+$");
        Pattern patternPrice = Pattern.compile("(^[1-9]\\d*$)");
        Pattern patternBank = Pattern.compile("^([1-9])(\\d{15}|\\d{18})$");
        StringBuffer error = new StringBuffer();
        List<Actor> list = new ArrayList<>();
        for (int i = 0; i < excelList.size(); i++) {
            //名称非空以及重复校验
            //获取字典值对下拉框进行校验
            StringBuffer msg = new StringBuffer();
            String actorName = excelList.get(i).get("姓名");
            if (StringUtils.isBlank(actorName)) {
                msg.append("演员姓名不能为空&nbsp;");
            }
            String displayName = excelList.get(i).get("艺名");
            String cardNum = excelList.get(i).get("身份证号码");
            String sexName = excelList.get(i).get("性别");
            String ageLevelName = excelList.get(i).get("年龄段");
            String ageLevel = "";
            if (!StringUtils.isBlank(ageLevelName)) {
                if (!ageMap.containsKey(ageLevelName)) {
                    msg.append("年龄段不存在&nbsp;");
                } else {
                    ageLevel = ageMap.get(ageLevelName);
                }
            } else {
                msg.append("年龄段为空&nbsp;");
            }
            int sexId = "男".equals(sexName) ? 1 : 2;
            if (!StringUtils.isBlank(cardNum)) {
                if (!patternIdNumber.matcher(cardNum).matches()) {
                    msg.append("身份证号码格式不正确&nbsp;");
                }
            }
            String price = excelList.get(i).get("当前价位");
            if (StringUtils.isBlank(price)) {
                msg.append("当前价位为空&nbsp;");
            } else {
                if (!patternPrice.matcher(price).matches()) {
                    msg.append("当前价位必须为正整数&nbsp;");
                }
            }
            String type = excelList.get(i).get("类别");
            String typeId = "";
            if (StringUtils.isBlank(type)) {
                msg.append("类别不能为空&nbsp;");
            } else {
                if (!typeMap.containsKey(type)) {
                    msg.append("类别不存在&nbsp;");
                } else {
                    typeId = typeMap.get(type);
                }
            }
            String companyName = excelList.get(i).get("公司名称");
            String bankNum = excelList.get(i).get("银行卡号");
            if (StringUtils.isNotBlank(bankNum) && !patternBank.matcher(bankNum).matches()) {
                msg.append("银行卡号格式不正确&nbsp;");
            }
            String bankDepart = excelList.get(i).get("开户行");
            String phone = excelList.get(i).get("电话");
            String email = excelList.get(i).get("EMAIL");
            if (StringUtils.isNotBlank(email) && !patternEmail.matcher(email).matches()) {
                msg.append("邮箱格式不正确&nbsp;");
            }
            String address = excelList.get(i).get("常住地址");
            String comment = excelList.get(i).get("使用评价");
            //"擅长行业","擅长类型","擅长角色",};
            String hangye = excelList.get(i).get("擅长行业");
            List<String> hylist = extracted(hangyeMap, msg, hangye, "擅长行业不存在&nbsp;");
            String leixing = excelList.get(i).get("擅长类型");
            List<String> lxlist = extracted(leixingMap, msg, leixing, "擅长类型不存在&nbsp;");
            String juese = excelList.get(i).get("擅长角色");
            List<String> jslist = extracted(jueseMap, msg, juese, "擅长角色不存在&nbsp;");
            String createTime = excelList.get(i).get("录入时间");
            createTime = StringUtils.isBlank(createTime) ? "" : createTime.trim();
            if (StringUtils.isBlank(createTime)) {
                createTime = DateUtils.parseDateToString(new Date(), "yyyy-MM-dd");
            } else {
                if (!checkDateFormat(createTime)) {
                    msg.append("录入时间必须填入正确的日期&nbsp;");
                }
            }
            if (msg.length() > 0) {
                String tip = msg.toString();
                String suffix = "&nbsp;";
                if (tip.endsWith(suffix)) {
                    tip.substring(0, tip.length() - suffix.length());
                }
                error.append("第").append(i + 3).append("行:").append(tip).append("<br>");
            } else {
                Actor actor = new Actor();
                actor.setId(IdUtils.getUUID());
                actor.setActorName(actorName);
                actor.setActorSex(sexId);
                actor.setDisplayName(displayName);
                actor.setActorType(typeId);
                actor.setCardNum(cardNum);
                actor.setPhone(phone);
                actor.setEmail(email);
                actor.setBankDepart(bankDepart);
                actor.setBankNum(bankNum);
                actor.setComment(comment);
                actor.setCompanyName(companyName);
                actor.setPrice(StringUtils.isBlank(price) ? 0 : Integer.parseInt(price));
                actor.setAddress(address);
                actor.setHangye(hylist);
                actor.setLeixing(lxlist);
                actor.setJuese(jslist);
                actor.setCreateTime(createTime);
                actor.setAgeLevel(ageLevel);
                list.add(actor);
            }
        }
        result.put("flag", list.size() > 0);
        result.put("error", error);
        result.put("list", list);
        result.put("failed", excelList.size() - list.size());
        return result;
    }

    private boolean checkDateFormat(String applyTime) {
        if (!StringUtils.isBlank(applyTime)) {
            SimpleDateFormat simpleDateFormat = new SimpleDateFormat("yyyy-MM-dd");
            try {
                simpleDateFormat.parse(applyTime);
            } catch (Exception e) {
                return false;
            }
        }
        return true;

    }

    @Override
    public void importData(List<Actor> actors) {
        actorMapper.batchInsert(actors);
    }

    @Override
    public void export(ExportParam exportParam, HttpServletResponse response) {
        String fileName = exportParam.getFileName();
        SearchParam searchParam = exportParam.getParam();
        ActorParam actorParam = exportParam.getActor();
        String field = searchParam.getField();
        String value = searchParam.getValue();
        List<ActorExport> list;
        String ageParam = actorParam.getAgeLevel();
        if (!StringUtils.isBlank(field)) {
            if ("ageLevel".equals(field) || "hangye".equals(field)) {
                list = actorMapper.findExportData(null, actorParam);
            } else {
                list = actorMapper.findExportData(searchParam, actorParam);
            }
        } else {
            if (!StringUtils.isBlank(ageParam)) {
                list = actorMapper.findExportData(null, actorParam);
            } else {
                list = actorMapper.findExportData(searchParam, actorParam);
            }
        }
        List<Dict> hangyeList = dictService.findDictByParent(CommonConst.DICT_ACTOR_HANGYE);
        List<Dict> leixingList = dictService.findDictByParent(CommonConst.DICT_ACTOR_LEIXING);
        List<Dict> jueseList = dictService.findDictByParent(CommonConst.DICT_ACTOR_JUESE);
        Map<String, String> hangyeMap = convertToDictMap(hangyeList);
        Map<String, String> leixingMap = convertToDictMap(leixingList);
        Map<String, String> jueseMap = convertToDictMap(jueseList);
        List<Dict> ageDict = dictService.findDictByParent(CommonConst.DICT_ACTOR_AGE);
        Map<String, String> ageMap = convertToDictMap(ageDict);
        List<ActorExport> filterList = new ArrayList<>();
        for (ActorExport actor : list) {
            String ageLevel = "";
            if (ageMap.containsKey(actor.getAgeLevel())) {
                ageLevel = ageMap.get(actor.getAgeLevel());
            }
            actor.setAgeLevel(ageLevel);
            String hy = actor.getHangyeName();
            String hangye = "";
            if (!StringUtils.isBlank(hy)) {
                hangye = convertIdToName(hangyeMap, Arrays.asList(hy.split(",")));
            }
            String lx = actor.getLeixingName();
            String leixing = "";
            if (!StringUtils.isBlank(lx)) {
                leixing = convertIdToName(leixingMap, Arrays.asList(lx.split(",")));
            }
            String js = actor.getJueseName();
            String juese = "";
            if (!StringUtils.isBlank(js)) {
                juese = convertIdToName(jueseMap, Arrays.asList(js.split(",")));
            }
            actor.setHangyeName(hangye);
            actor.setJueseName(juese);
            actor.setLeixingName(leixing);
            String sex = actor.getActorSexName();
            String sexName = "1".equals(sex) ? "男" : "女";
            actor.setActorSexName(sexName);
            if (!StringUtils.isBlank(field)) {
                if (!StringUtils.isBlank(value)) {
                    //过滤年龄段
                    if ("ageLevel".equals(field) && ageLevel.contains(value)) {
                        filterList.add(actor);
                    } else if ("hangye".equals(field) && hangye.contains(value)) {
                        filterList.add(actor);
                    }
                } else {
                    filterList.add(actor);
                }
            } else {
                if (!StringUtils.isBlank(ageParam) && ageLevel.equals(ageParam)) {
                    filterList.add(actor);
                }
            }
        }

        if ((!StringUtils.isBlank(field) && "hangye".equals(field) || "ageLevel".equals(field)) || (!StringUtils.isBlank(ageParam))) {
            list = filterList;
        }
        exportWrapper.exportExcel(fileName.substring(0, fileName.lastIndexOf(".")), ExportTableEnum.actor.nameZh, ExportConstant.ACTOR_EXPORT_HEADER, list, response, ExcelExport.EXCEL_FILE_2007);

    }

    @Override
    public int deleteById(String id) {
        return actorMapper.deleteById(id);
    }

    private void updateRelateFile(Actor actor, String id) {
        //更新图片信息
        List<FileData> all = new ArrayList<>();
        all.addAll(actor.getCardFiles());
        all.addAll(actor.getPhotoFiles());
        all.addAll(actor.getVideoFiles());
        if (all.size() > 0) {
            fileService.updateRelateId(id, all);
        }
    }

    private List<String> extracted(Map<String, String> hangyeMap, StringBuffer msg, String hangye, String tip) {
        List<String> list = new ArrayList<>();
        if (StringUtils.isNotBlank(hangye)) {
            String[] arr = hangye.replaceAll("，", ",").split(",");

            for (String str : arr) {
                if (hangyeMap.containsKey(str)) {
                    list.add(hangyeMap.get(str));
                }
            }
            if (list.size() == 0) {
                msg.append(tip);
            }

        }
        return list;
    }
}
