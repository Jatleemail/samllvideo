package com.zh.smallvideo.service.impl;

import com.zh.smallvideo.common.*;
import com.zh.smallvideo.entity.Channel;
import com.zh.smallvideo.entity.ChannelExport;
import com.zh.smallvideo.mapper.ChannelMapper;
import com.zh.smallvideo.mapper.CustomerMapper;
import com.zh.smallvideo.mapper.PictureMapper;
import com.zh.smallvideo.mapper.VideoMapper;
import com.zh.smallvideo.service.ChannelService;
import com.zh.smallvideo.util.ExcelExport;
import com.zh.smallvideo.util.ExcelExportWrapper;
import com.zh.smallvideo.util.ExcelTemplate;
import com.zh.smallvideo.util.IdUtils;
import org.junit.platform.commons.util.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.util.*;
import java.util.regex.Pattern;

@Service
public class ChannelServiceImpl implements ChannelService {

    @Value("${uploadPath}")
    private String uploadPath;

    @Autowired
    private ChannelMapper channelMapper;

    @Autowired
    private CustomerMapper customerMapper;

    @Autowired
    private ExcelExportWrapper exportWrapper;

    @Autowired
    private PictureMapper pictureMapper;

    @Autowired
    private VideoMapper videoMapper;

    @Override
    public Map<String, Object> findListByCondition(int pageIndex, int pageSize, String name) {
        List<Channel> list = channelMapper.findChannelsByCondition(name, pageIndex, pageSize);
        int totalCount = channelMapper.findChannelCountByCondition(name);
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        map.put("list", list);
        map.put("totalCount", totalCount);
        return map;
    }

    @Override
    public void addChannel(Channel channel) {
        String id = IdUtils.getUUID();
        channel.setId(id);
        channelMapper.addOneInstance(channel);
    }

    @Override
    public void updateChannel(Channel channel) {
        channelMapper.updateById(channel);
    }

    @Override
    public int findChannelCountByCondition(String name) {
        return channelMapper.findChannelCountByCondition(name);
    }

    @Override
    public void importData(List<Channel> list) {
        channelMapper.batchInsert(list);
    }

    @Override
    public Map<String, Object> checkExcel(Map<String, List<Map<String, String>>> sheetList) throws Exception {
        Map<String, Object> result = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Map<String, String>> excelList = sheetList.get(ExportTableEnum.channel.nameZh);
        if (excelList == null || excelList.size() == 0) {
            result.put("flag", false);
            result.put("error", "文件内容为空或导入的模板不正确");
            result.put("list", null);
            return result;
        }
        List<Channel> channels = channelMapper.findAll();
        Set<String> channelSet = converToChannelSet(channels);
        List<Channel> channelList = new ArrayList<>();
        StringBuffer error = new StringBuffer();
        Set<String> names = new HashSet<>();
        Pattern pattern = Pattern.compile("^[\\u4E00-\\u9FA5A-Za-z0-9-]+$");
        StringBuilder msg;
        Channel channel;
        for (int i = 0; i < excelList.size(); i++) {
            //名称非空以及重复校验
            //获取字典值对下拉框进行校验
            msg = new StringBuilder();
            String mediaName = excelList.get(i).get("媒体简称");
            if (StringUtils.isBlank(mediaName)) {
                msg.append("媒体简称不能为空&nbsp;");
            } else {
                if (!pattern.matcher(mediaName).matches()) {
                    msg.append("媒体简称仅允许输入中文、英文、数字、-&nbsp;");
                }
            }
            String lineName = excelList.get(i).get("媒体采购产品");
            if (StringUtils.isBlank(lineName)) {
                msg.append("媒体采购产品不能为空&nbsp;");
            } else {
                if (!pattern.matcher(lineName).matches()) {
                    msg.append("媒体采购产品仅允许输入中文、英文、数字、下划线、-&nbsp;");
                }
            }
            if (!StringUtils.isBlank(mediaName) & !StringUtils.isBlank(lineName)) {
                String name = mediaName + lineName;
                if (names.contains(name)) {
                    msg.append("媒体简称+采购产品在excel中有重复数据&nbsp;");
                } else {
                    if (channelSet.contains(name)) {
                        msg.append("媒体简称+采购产品在数据库中已存在&nbsp;");
                    }
                }
                names.add(name);
            }
            if (msg.length() > 0) {
                String tip = msg.toString();
                String suffix = "&nbsp;";
                if (tip.endsWith(suffix)) {
                    tip.substring(0, tip.length() - suffix.length());
                }
                error.append("第").append(i + 3).append("行:").append(tip).append("<br>");
            } else {
                channel = new Channel();
                channel.setId(IdUtils.getUUID());
                channel.setLineName(lineName);
                channel.setMediaName(mediaName);
                channelList.add(channel);
            }
        }
        result.put("flag", channelList.size() > 0);
        result.put("error", error);
        result.put("list", channelList);
        result.put("failed", excelList.size() - channelList.size());
        return result;
    }

    private Set<String> converToChannelSet(List<Channel> channels) {
        Set<String> set = new HashSet<>();
        for (Channel channel : channels) {
            set.add(channel.getMediaName() + channel.getLineName());
        }
        return set;
    }

    @Override
    public void downloadTemplate(HttpServletRequest request, HttpServletResponse response) {
        String filePath = uploadPath + "/template/" + ExportConstant.CHANNEL_FILENAME;
        String desc = "填表说明：\n媒体简称和采购产品均必填;";
        ExcelTemplate.createExcelTemplate(filePath, ExportTableEnum.channel.nameZh, ExportConstant.CHANNEL_COLUMN_HEADER, desc, new ArrayList<>(), new String[0]);
        ExcelTemplate.getExcel(filePath, ExportConstant.CHANNEL_FILENAME, response, request);
    }

    @Override
    public void export(ExportParam exportParam, HttpServletResponse response) {
        String fileName = exportParam.getFileName();
        List<ChannelExport> list = channelMapper.findAllExport();
        exportWrapper.exportExcel(fileName.substring(0, fileName.lastIndexOf(".")), ExportTableEnum.channel.nameZh, ExportConstant.CHANNEL_COLUMN_HEADER, list, response, ExcelExport.EXCEL_FILE_2007);
    }

    @Override
    public List<Channel> findAll() {
        return channelMapper.findAll();
    }

    @Override
    public RespBean deleteById(String id) {
        int customerCount = customerMapper.findCountByChannel(id);
        int pictureCount = pictureMapper.findCountByChannel(id);
        int videoCount = videoMapper.findCountByChannel(id);
        if (customerCount > 0 || pictureCount > 0 || videoCount > 0) {
            return RespBean.succ("exist", null);
        } else {
            channelMapper.delete(id);
            return RespBean.succ(null);
        }
    }

    @Override
    public int findChannelCountByName(String media, String line) {
        return channelMapper.findChannelCountByName(media, line);
    }

    @Override
    public Map<String, List<String>> getChannelStringListMap() {
        List<Channel> channelList = findAll();
        return convertToChannelStrMap(channelList);
    }

    @Override
    public Map<String, List<Channel>> getChannelMapList() {
        List<Channel> channels = findAll();
        return convertToChannelMap(channels);
    }

    private Map<String, List<Channel>> convertToChannelMap(List<Channel> channelOption) {
        Map<String, List<Channel>> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (Channel channel : channelOption) {
            String mediaName = channel.getMediaName();
            List<Channel> list = new ArrayList<>();
            if (map.containsKey(mediaName)) {
                list = map.get(mediaName);
            }
            list.add(channel);
            map.put(mediaName, list);
        }
        return map;
    }

    private Map<String, List<String>> convertToChannelStrMap(List<Channel> channelOption) {
        Map<String, List<String>> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (Channel channel : channelOption) {
            String mediaName = channel.getMediaName();
            mediaName = formatName(mediaName);
            List<String> list = new ArrayList<>();
            if (map.containsKey(mediaName)) {
                list = map.get(mediaName);
            }
            list.add(channel.getLineName());
            map.put(mediaName, list);
        }
        return map;
    }

    private String formatName(String name) {
        name = name.replaceAll("-", "_");
        if (Character.isDigit(name.charAt(0))) {
            name = "_" + name;
        }
        return name;
    }
}
