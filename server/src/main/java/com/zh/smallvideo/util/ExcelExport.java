package com.zh.smallvideo.util;

import org.apache.poi.hssf.usermodel.*;
import org.apache.poi.hssf.util.HSSFColor;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.xssf.streaming.SXSSFWorkbook;
import org.apache.poi.xssf.usermodel.*;
import java.io.OutputStream;
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.text.SimpleDateFormat;
import java.util.Collection;
import java.util.Date;
import java.util.Iterator;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * excel 导出
 */
public class ExcelExport<T> {

    //2007版本以上
    public final static String EXCEL_FILE_2007 = "2007";


    @SuppressWarnings({"unchecked", "rawtypes"})
    public void exportExcel2007(String title, String[] headers, Collection<T> dataSet, OutputStream outputStream, String pattern) throws Exception {
        XSSFWorkbook workbook2 = new XSSFWorkbook();
        SXSSFWorkbook workbook = new SXSSFWorkbook(workbook2);
        Sheet sheet = workbook.createSheet(title);
        sheet.setDefaultColumnWidth(25);
        CellStyle style = workbook.createCellStyle();
        style.setBorderBottom(BorderStyle.THIN);
        style.setBorderLeft(BorderStyle.THIN);
        style.setBorderRight(BorderStyle.THIN);
        style.setBorderTop(BorderStyle.THIN);
        style.setAlignment(HorizontalAlignment.CENTER);
        Font font = workbook.createFont();
        font.setBold(true);
        font.setFontName("宋体");
        font.setFontHeightInPoints((short) 11);
        style.setFont(font);
        CellStyle style2 = workbook.createCellStyle();
        style2.setBorderTop(BorderStyle.THIN);
        style2.setBorderRight(BorderStyle.THIN);
        style2.setBorderLeft(BorderStyle.THIN);
        style2.setBorderBottom(BorderStyle.THIN);
        style2.setAlignment(HorizontalAlignment.CENTER);
        style2.setVerticalAlignment(VerticalAlignment.CENTER);

        Font font2 = workbook.createFont();
        style2.setFont(font2);

        Row row = sheet.createRow(0);
        row.setHeight((short) 500);
        Cell cellHeader;
        for (int i = 0; i < headers.length; i++) {
            cellHeader = row.createCell(i);
            cellHeader.setCellStyle(style);
            cellHeader.setCellValue(new XSSFRichTextString(headers[i]));
        }

        Iterator<T> it = dataSet.iterator();
        int index = 0;
        T t;
        Field[] fields;
        Field field;
        XSSFRichTextString richTextString;
        Pattern p = Pattern.compile("^(\\-|\\+)?\\d+(\\.\\d+)?$");
        Matcher matcher;
        Pattern phonePattern = Pattern.compile("^1[3456789]\\d{9}$");
        Matcher phoneMatcher;
        Pattern idNoPattern = Pattern.compile("(^\\d{18}$)|(^\\d{17}(\\d|X|x)$)");
        Matcher idNoMatcher;
        Pattern bankPattern = Pattern.compile("^([1-9])(\\d{15}|\\d{18})$");
        Matcher bankMatcher;
        String fieldName;
        String getMethodName;
        Cell cell;
        Class cls;
        Method getMethod;
        Object value;
        String textValue;
        SimpleDateFormat dateFormat = new SimpleDateFormat(pattern);
        while (it.hasNext()) {
            index++;
            row = sheet.createRow(index);
            t = it.next();
            fields = t.getClass().getDeclaredFields();
            for (int i = 0; i < fields.length; i++) {
                cell = row.createCell(i);
                cell.setCellStyle(style2);
                field = fields[i];
                fieldName = field.getName();
                getMethodName = "get" + fieldName.substring(0, 1).toUpperCase() + fieldName.substring(1);
                cls = t.getClass();
                getMethod = cls.getMethod(getMethodName);
                value = getMethod.invoke(t);
                textValue = null;
                if (value instanceof Integer) {
                    cell.setCellValue((Integer) value);
                } else if (value instanceof Float) {
                    textValue = String.valueOf(value);
                    cell.setCellValue(textValue);
                } else if (value instanceof Double) {
                    textValue = String.valueOf(value);
                    cell.setCellValue(textValue);
                } else if (value instanceof Long) {
                    textValue = String.valueOf(value);
                    cell.setCellValue(textValue);
                }
                if (value instanceof Boolean) {
                    textValue = "是";
                    if (!(Boolean) value) {
                        textValue = "否";
                    }
                } else if (value instanceof Date) {
                    textValue = dateFormat.format((Date) value);
                } else {
                    if (value != null) {
                        textValue = value.toString();
                    }
                }
                if (textValue != null) {
                    matcher = p.matcher(textValue);
                    phoneMatcher = phonePattern.matcher(textValue);
                    idNoMatcher = idNoPattern.matcher(textValue);
                    bankMatcher = bankPattern.matcher(textValue);
                    if (matcher.matches() && !phoneMatcher.matches() && !idNoMatcher.matches() && !bankMatcher.matches()) {
                        cell.setCellValue(Double.parseDouble(textValue));
                    } else {
                        richTextString = new XSSFRichTextString(textValue);
                        cell.setCellValue(richTextString);
                    }
                }

            }
        }
        workbook.write(outputStream);

    }

}
