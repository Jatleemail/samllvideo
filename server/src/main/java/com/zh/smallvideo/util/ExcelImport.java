package com.zh.smallvideo.util;


import com.zh.smallvideo.common.CommonConst;
import com.zh.smallvideo.common.ExportTableEnum;
import org.apache.poi.hssf.usermodel.*;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.xssf.usermodel.XSSFCell;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import java.io.IOException;
import java.io.InputStream;
import java.text.SimpleDateFormat;
import java.util.*;

public class ExcelImport {


    public static Map<String, List<Map<String, String>>> importExcel(String module, String originalFilename, InputStream inputStream) throws IOException {
        if (originalFilename.endsWith("xls")) {
            return readXls01(inputStream);
        } else if (originalFilename.endsWith("xlsx")) {
            String sheetName = ExportTableEnum.findZhByName(module);
            return readXlsx01(inputStream, sheetName);
        }
        return null;
    }

    private static Map<String, List<Map<String, String>>> readXlsx(InputStream inputStream) throws IOException {
        XSSFWorkbook xssfWorkbook = new XSSFWorkbook(inputStream);
        Map<String, List<Map<String, String>>> sheetMap = new LinkedHashMap<>();
        for (int numSheet = 0; numSheet < xssfWorkbook.getNumberOfSheets(); numSheet++) {
            XSSFSheet xssfSheet = xssfWorkbook.getSheetAt(numSheet);
            if (xssfSheet == null) {
                continue;
            }
            List<Map<String, String>> dataList = new ArrayList<>();
            List<String> titleList = null;
            int lastRowNum = xssfSheet.getLastRowNum();
            outerLoop:
            for (int rowNum = 0; rowNum <= lastRowNum; rowNum++) {
                XSSFRow xssfRow = xssfSheet.getRow(rowNum);
                if (xssfRow != null) {
                    if (titleList == null) {
                        titleList = new ArrayList<>();
                        for (int num = 0; num < xssfRow.getLastCellNum(); num++) {
                            titleList.add(getValue(xssfRow.getCell(num)));
                        }
                        continue;
                    }
                    Map<String, String> dataMap = new HashMap<>(CommonConst.MAP_INT_SIZE);
                    for (int num = 0; num < xssfRow.getLastCellNum(); num++) {
                        String value = getValue(xssfRow.getCell(num));
                        dataMap.put(titleList.get(num), value);
                    }
                    dataList.add(dataMap);
                }
            }
            sheetMap.put(xssfSheet.getSheetName(), dataList);
        }
        return sheetMap;
    }

    private static Map<String, List<Map<String, String>>> readXlsx01(InputStream inputStream, String sheetName) throws IOException {
        XSSFWorkbook xssfWorkbook = new XSSFWorkbook(inputStream);
        Map<String, List<Map<String, String>>> sheetMap = new LinkedHashMap<>();

        XSSFSheet xssfSheet = xssfWorkbook.getSheet(sheetName);
        if (xssfSheet != null) {
            List<Map<String, String>> dataList = new ArrayList<>();
            List<String> titleList = null;
            int lastRowNum = xssfSheet.getLastRowNum();
            outerLoop:
            for (int rowNum = 1; rowNum <= lastRowNum; rowNum++) {
                XSSFRow xssfRow = xssfSheet.getRow(rowNum);
                if (xssfRow != null) {
                    if (titleList == null) {
                        titleList = new ArrayList<>();
                        for (int num = 0; num < xssfRow.getLastCellNum(); num++) {
                            titleList.add(getValue(xssfRow.getCell(num)));
                        }
                        continue;
                    }
                    Map<String, String> dataMap = new HashMap<>(CommonConst.MAP_INT_SIZE);
                    for (int num = 0; num < xssfRow.getLastCellNum(); num++) {
                        String value = getValue(xssfRow.getCell(num));
                        dataMap.put(titleList.get(num), value);
                    }
                    dataList.add(dataMap);
                }
            }
            sheetMap.put(xssfSheet.getSheetName(), dataList);
        }
        return sheetMap;
    }

    private static String getValue(XSSFCell cell) {
        if (cell != null) {
            if (cell.getCellType() == Cell.CELL_TYPE_BOOLEAN) {
                return String.valueOf(cell.getBooleanCellValue());
            } else if (cell.getCellType() == Cell.CELL_TYPE_NUMERIC) {
                double value = cell.getNumericCellValue();
                if (HSSFDateUtil.isCellDateFormatted(cell)) {
                    SimpleDateFormat simpleDateFormat = new SimpleDateFormat("yyyy-MM-dd");
                    return simpleDateFormat.format(HSSFDateUtil.getJavaDate(value).getTime());
                } else if (String.valueOf(value).endsWith(".0")) {
                    return String.valueOf((long) value);
                } else {
                    return String.valueOf(value);
                }
            } else {
                return String.valueOf("".equals(cell.getStringCellValue()) ? " " : cell.getStringCellValue());
            }
        } else {
            return "";
        }
    }

    private static Map<String, List<Map<String, String>>> readXls(InputStream inputStream) throws IOException {
        HSSFWorkbook hssfWorkbook = new HSSFWorkbook(inputStream);
        Map<String, List<Map<String, String>>> sheetMap = new LinkedHashMap<>();
        for (int numSheet = 0; numSheet < hssfWorkbook.getNumberOfSheets(); numSheet++) {
            HSSFSheet hssfSheet = hssfWorkbook.getSheetAt(numSheet);
            if (hssfSheet == null) {
                continue;
            }
            List<Map<String, String>> dataList = new ArrayList<>();
            List<String> titleList = null;
            int lastRowNum = hssfSheet.getLastRowNum();
            outerLoop:
            for (int rowNum = 0; rowNum <= lastRowNum; rowNum++) {
                HSSFRow hssfRow = hssfSheet.getRow(rowNum);
                if (hssfRow != null) {
                    if (titleList == null) {
                        titleList = new ArrayList<>();
                        for (int num = 0; num < hssfRow.getLastCellNum(); num++) {
                            titleList.add(getValue(hssfRow.getCell(num)));
                        }
                        continue;
                    }
                    Map<String, String> dataMap = new HashMap<>(CommonConst.MAP_INT_SIZE);
                    for (int num = 0; num < hssfRow.getLastCellNum(); num++) {
                        String value = getValue(hssfRow.getCell(num));

                        dataMap.put(titleList.get(num), value);
                    }
                    dataList.add(dataMap);
                }
            }
            sheetMap.put(hssfSheet.getSheetName(), dataList);
        }
        return sheetMap;
    }


    private static Map<String, List<Map<String, String>>> readXls01(InputStream inputStream) throws IOException {
        HSSFWorkbook hssfWorkbook = new HSSFWorkbook(inputStream);
        Map<String, List<Map<String, String>>> sheetMap = new LinkedHashMap<>();
        for (int numSheet = 0; numSheet < hssfWorkbook.getNumberOfSheets(); numSheet++) {
            HSSFSheet hssfSheet = hssfWorkbook.getSheetAt(numSheet);
            if (hssfSheet == null) {
                continue;
            }
            List<Map<String, String>> dataList = new ArrayList<>();
            List<String> titleList = null;
            int lastRowNum = hssfSheet.getLastRowNum();
            outerLoop:
            for (int rowNum = 1; rowNum <= lastRowNum; rowNum++) {
                HSSFRow hssfRow = hssfSheet.getRow(rowNum);
                if (hssfRow != null) {
                    if (titleList == null) {
                        titleList = new ArrayList<>();
                        for (int num = 0; num < hssfRow.getLastCellNum(); num++) {
                            titleList.add(getValue(hssfRow.getCell(num)));
                        }
                        continue;
                    }
                    Map<String, String> dataMap = new HashMap<>(CommonConst.MAP_INT_SIZE);
                    for (int num = 0; num < hssfRow.getLastCellNum(); num++) {
                        String value = getValue(hssfRow.getCell(num));

                        dataMap.put(titleList.get(num), value);
                    }
                    dataList.add(dataMap);
                }
            }
            sheetMap.put(hssfSheet.getSheetName(), dataList);
        }
        return sheetMap;
    }


    private static String getValue(HSSFCell cell) {
        if (cell != null) {
            if (cell.getCellType() == Cell.CELL_TYPE_BOOLEAN) {
                return String.valueOf(cell.getBooleanCellValue());
            } else if (cell.getCellType() == Cell.CELL_TYPE_NUMERIC) {
                double value = cell.getNumericCellValue();
                if (HSSFDateUtil.isCellDateFormatted(cell)) {
                    SimpleDateFormat simpleDateFormat = new SimpleDateFormat("yyyy-MM-dd");
                    return simpleDateFormat.format(HSSFDateUtil.getJavaDate(value).getTime());
                } else if (String.valueOf(value).endsWith(".0")) {
                    return String.valueOf((long) value);
                } else {
                    return String.valueOf(value);
                }
            } else {
                return String.valueOf("".equals(cell.getStringCellValue()) ? " " : cell.getStringCellValue());
            }
        } else {
            return "";
        }
    }

}
