package com.zh.smallvideo.mapper;


import com.zh.smallvideo.entity.ParamSetting;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ParamSettingMapper {

    List<ParamSetting> findList();

    int update(ParamSetting paramSetting);
}
