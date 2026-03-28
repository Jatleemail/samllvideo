package com.zh.smallvideo.mapper;

import com.zh.smallvideo.entity.Channel;
import com.zh.smallvideo.entity.ChannelExport;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface ChannelMapper {

    /**
     * 按条件分页查询
     *
     * @param name
     * @param pageIndex
     * @param pageSize
     * @return
     */
    List<Channel> findChannelsByCondition(@Param("name") String name,
                                          @Param("pageIndex") int pageIndex,
                                          @Param("pageSize") int pageSize);

    /**
     * 按条件查询总数
     *
     * @param name
     * @return
     */
    int findChannelCountByCondition(@Param("name") String name);

    /**
     * 单个添加
     *
     * @param channel
     * @return
     */
    int addOneInstance(Channel channel);

    /**
     * 修改
     *
     * @param channel
     * @return
     */
    int updateById(Channel channel);

    /**
     * 批量添加
     *
     * @param list
     * @return
     */
    int batchInsert(@Param("list") List<Channel> list);

    /**
     * 单个删除
     *
     * @param id
     * @return
     */
    int delete(@Param("id") String id);

    /**
     * 查询所有
     *
     * @return
     */
    List<Channel> findAll();

    int findChannelCountByName(@Param("mediaName") String mediaName, @Param("lineName") String lineName);

    List<ChannelExport> findAllExport();

    List<String> findAllName();


}
