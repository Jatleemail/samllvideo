package com.zh.smallvideo.util;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletResponse;

import java.net.URLEncoder;
import java.util.Collection;

@Service
public class ExcelExportWrapper<T> extends ExcelExport<T> {

    private static final Logger logger = LoggerFactory.getLogger(ExcelExportWrapper.class);

    public void exportExcel(String fileName, String title, String[] headers, Collection<T> dataSet, HttpServletResponse response, String version) {
        try {
            response.setContentType("application/vnd.ms-excel");
            response.addHeader("Content-Disposition", "attachment;filename=" + URLEncoder.encode(fileName, "UTF-8") + ".xlsx");
            exportExcel2007(title, headers, dataSet, response.getOutputStream(), "yyyy-MM-dd HH:mm:ss");
        } catch (Exception e) {
            logger.error("导出excel异常：{}",e);
        }

    }
}
