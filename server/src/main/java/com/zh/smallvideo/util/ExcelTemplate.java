package com.zh.smallvideo.util;

import org.apache.commons.codec.binary.Base64;
import org.apache.poi.hssf.usermodel.DVConstraint;
import org.apache.poi.hssf.usermodel.HSSFDataValidation;
import org.apache.poi.hssf.util.HSSFColor;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.ss.util.CellRangeAddressList;
import org.apache.poi.xssf.usermodel.*;
import org.springframework.util.StringUtils;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.awt.Color;
import java.io.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * 生成带下拉框模板
 */
public class ExcelTemplate {


    /**
     * @param @param filePath  Excel文件路径
     * @param @param handers   Excel列标题(数组)
     * @param @param downData  下拉框数据(数组)
     * @param @param downRows  下拉列的序号(数组,序号从0开始)
     * @return void
     * @throws
     * @Title: createExcelTemplate
     * @Description: 生成Excel导入模板
     */
    public static void createExcelTemplate(String filePath, String sheetName, String[] handers, String desc,
                                           List<String[]> downData, String[] downRows) {

        XSSFWorkbook wb = new XSSFWorkbook();
        //新建sheet
        XSSFSheet sheet1 = wb.createSheet(sheetName);
        sheet1.setDefaultColumnWidth(40);
        sheet1.setDefaultRowHeight((short) 500);

        //说明文字样式
        XSSFRow rowFirst = sheet1.createRow(0);
        int height = desc.split("\n").length;
        rowFirst.setHeight((short) (height * 300));
        XSSFCell cell0 = rowFirst.createCell(0);
        cell0.setCellValue(desc);
        XSSFCellStyle cellStyle = wb.createCellStyle();
        cellStyle.setBorderBottom(BorderStyle.THIN);
        cellStyle.setBorderLeft(BorderStyle.THIN);
        cellStyle.setBorderRight(BorderStyle.THIN);
        cellStyle.setBorderTop(BorderStyle.THIN);
        cellStyle.setAlignment(HorizontalAlignment.LEFT);
        cellStyle.setWrapText(true);
        cellStyle.setVerticalAlignment(VerticalAlignment.CENTER);

        XSSFFont font = wb.createFont();
        font.setBold(true);
        font.setFontName("宋体");
        font.setColor(new XSSFColor(Color.black));
        font.setFontHeightInPoints((short) 11);
        cellStyle.setFont(font);
        cell0.setCellStyle(cellStyle);

        XSSFCellStyle style2 = wb.createCellStyle();
        style2.setFont(font);
        style2.setAlignment(HorizontalAlignment.JUSTIFY);
        cell0.setCellStyle(style2);

        //表头样式
        XSSFCellStyle style = wb.createCellStyle();
        style.setBorderBottom(BorderStyle.THIN);
        style.setBorderLeft(BorderStyle.THIN);
        style.setBorderRight(BorderStyle.THIN);
        style.setBorderTop(BorderStyle.THIN);
        style.setAlignment(HorizontalAlignment.CENTER);
        style.setVerticalAlignment(VerticalAlignment.CENTER);

        XSSFFont font1 = wb.createFont();
        font1.setBold(true);
        font1.setFontName("宋体");
        font1.setColor(new XSSFColor(Color.BLACK));
        font1.setFontHeightInPoints((short) 11);
        style.setFont(font1);

        XSSFRow secondRow = sheet1.createRow(1);
        secondRow.setHeight((short) 500);

        XSSFDataFormat format = wb.createDataFormat();
        XSSFCellStyle dateStyle = wb.createCellStyle();
        dateStyle.setDataFormat(format.getFormat("yyyy/MM/dd"));

        XSSFDataFormat textFormat = wb.createDataFormat();
        XSSFCellStyle textStyle = wb.createCellStyle();
        textStyle.setDataFormat(textFormat.getFormat("@"));

        //写标题
        for (int i = 0; i < handers.length; i++) {
            XSSFCell cell = secondRow.createCell(i);
            sheet1.setColumnWidth(i, 4000);
            cell.setCellStyle(style);
            cell.setCellValue(handers[i]);
            if (handers[i].contains("日期") || handers[i].contains("时间")) {
                sheet1.setDefaultColumnStyle(i, dateStyle);
            } else {
                sheet1.setDefaultColumnStyle(i, textStyle);
            }
        }
        for (int r = 0; r < downRows.length; r++) {
            int cellnum = Integer.parseInt(downRows[r]);
            setLongXSSFValidation(wb, downData.get(r), sheet1, 50000, cellnum);
        }

        CellRangeAddress region = new CellRangeAddress(0, 0, 0, handers.length - 1);
        sheet1.addMergedRegion(region);
        try {
            File f = new File(filePath);
            if (!f.getParentFile().exists()) {
                f.getParentFile().mkdirs();
            }
            if (!f.exists()) {
                f.createNewFile();
            }
            FileOutputStream out = new FileOutputStream(f);
            out.flush();
            wb.write(out);
            out.close();
        } catch (FileNotFoundException e) {
            e.printStackTrace();
        } catch (IOException e) {
            e.printStackTrace();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public static void getExcel(String url, String fileName, HttpServletResponse response, HttpServletRequest request) {

        try {

            //1.设置文件ContentType类型，这样设置，会自动判断下载文件类型
            response.setContentType("multipart/form-data");

            //2.设置文件头：最后一个参数是设置下载文件名
            response.setHeader("Content-disposition", "attachment; filename=\""
                    + encodeChineseDownloadFileName(request, fileName + ".xlsx") + "\"");
            //通过文件路径获得File对象
            File file = new File(url);
            FileInputStream in = new FileInputStream(file);
            //3.通过response获取OutputStream对象(out)
            OutputStream out = new BufferedOutputStream(response.getOutputStream());
            int b;
            byte[] buffer = new byte[2048];
            while ((b = in.read(buffer)) != -1) {
                out.write(buffer, 0, b);
            }

            in.close();
            out.flush();
            out.close();

        } catch (IOException e) {
            e.printStackTrace();
        }
    }


    private static String encodeChineseDownloadFileName(HttpServletRequest request, String pFileName)
            throws UnsupportedEncodingException {

        String filename;
        String agent = request.getHeader("USER-AGENT");

        if (null != agent) {
            if (-1 != agent.indexOf("Firefox")) {
                filename = "=?UTF-8?B?" + (new String(Base64.encodeBase64(pFileName.getBytes("UTF-8")))) + "?=";
            } else if (-1 != agent.indexOf("Chrome")) {
                filename = new String(pFileName.getBytes(), "ISO8859-1");
            } else {//IE7+
                filename = java.net.URLEncoder.encode(pFileName, "UTF-8");
                filename = StringUtils.replace(filename, "+", "%20");
            }
        } else {
            filename = pFileName;
        }

        return filename;
    }

    public static void createExcelTemplateWithCascade(String filePath, String sheetName, String[] handers, String desc,
                                                      List<String[]> downData, String[] downRows,
                                                      String[] keyColumns, String[] valusColumns,
                                                      List<Map<String, List<String>>> cascads, char[] keyIndexArr) {

        XSSFWorkbook wb = new XSSFWorkbook();
        //新建sheet
        XSSFSheet sheet1 = wb.createSheet(sheetName);
        sheet1.setDefaultColumnWidth(40);
        sheet1.setDefaultRowHeight((short) 500);
        //说明文字样式
        XSSFRow rowFirst = sheet1.createRow(0);
        int height = desc.split("\n").length;
        rowFirst.setHeight((short) (height * 300));
        XSSFCell cell0 = rowFirst.createCell(0);
        cell0.setCellValue(desc);
        XSSFCellStyle cellStyle = wb.createCellStyle();
        cellStyle.setBorderBottom(BorderStyle.THIN);
        cellStyle.setBorderLeft(BorderStyle.THIN);
        cellStyle.setBorderRight(BorderStyle.THIN);
        cellStyle.setBorderTop(BorderStyle.THIN);
        cellStyle.setAlignment(HorizontalAlignment.LEFT);
        cellStyle.setWrapText(true);
        cellStyle.setVerticalAlignment(VerticalAlignment.CENTER);

        XSSFFont font = wb.createFont();
        font.setBold(true);
        font.setFontName("宋体");
        font.setColor(new XSSFColor(Color.black));
        font.setFontHeightInPoints((short) 11);
        cellStyle.setFont(font);
        cell0.setCellStyle(cellStyle);

        XSSFCellStyle style2 = wb.createCellStyle();
        style2.setFont(font);
        style2.setAlignment(HorizontalAlignment.JUSTIFY);
        cell0.setCellStyle(style2);

        //表头样式
        XSSFCellStyle style = wb.createCellStyle();
        style.setBorderBottom(BorderStyle.THIN);
        style.setBorderLeft(BorderStyle.THIN);
        style.setBorderRight(BorderStyle.THIN);
        style.setBorderTop(BorderStyle.THIN);
        style.setAlignment(HorizontalAlignment.CENTER);
        style.setVerticalAlignment(VerticalAlignment.CENTER);

        XSSFFont font1 = wb.createFont();
        font1.setBold(true);
        font1.setFontName("宋体");
        font1.setColor(new XSSFColor(Color.BLACK));
        font1.setFontHeightInPoints((short) 11);
        style.setFont(font1);

        XSSFRow secondRow = sheet1.createRow(1);
        secondRow.setHeight((short) 500);

        XSSFDataFormat format = wb.createDataFormat();
        XSSFCellStyle dateStyle = wb.createCellStyle();
        dateStyle.setDataFormat(format.getFormat("yyyy/MM/dd"));

        XSSFDataFormat textFormat = wb.createDataFormat();
        XSSFCellStyle textStyle = wb.createCellStyle();
        textStyle.setDataFormat(textFormat.getFormat("@"));

        //写标题
        for (int i = 0; i < handers.length; i++) {
            XSSFCell cell = secondRow.createCell(i);
            sheet1.setColumnWidth(i, 4000);
            cell.setCellStyle(style);
            cell.setCellValue(handers[i]);
            if (handers[i].contains("日期") || handers[i].contains("时间")) {
                sheet1.setDefaultColumnStyle(i, dateStyle);
            } else {
                sheet1.setDefaultColumnStyle(i, textStyle);
            }

        }

        if (keyColumns.length > 0 && valusColumns.length > 0 && cascads.size() > 0) {
            for (int i = 0; i < keyColumns.length; i++) {
                char keyIndex = keyIndexArr[i];
                int valNum = Integer.parseInt(valusColumns[i]);
                Map<String, List<String>> cascadeMap = cascads.get(i);
                setCascadeXSSFValidation(wb, sheet1, 50000, keyIndex, valNum, cascadeMap);
            }

        }
        for (int r = 0; r < downRows.length; r++) {
            int cellnum = Integer.parseInt(downRows[r]);
            setLongXSSFValidation(wb, downData.get(r), sheet1, 50000, cellnum);
        }

        //合并单元格
        CellRangeAddress region = new CellRangeAddress(0, 0, 0, handers.length - 1);
        sheet1.addMergedRegion(region);
        try {
            File f = new File(filePath);
            if (!f.getParentFile().exists()) {
                f.getParentFile().mkdirs();
            }
            if (!f.exists()) {
                f.createNewFile();
            }
            FileOutputStream out = new FileOutputStream(f);
            out.flush();
            wb.write(out);
            out.close();
        } catch (FileNotFoundException e) {
            e.printStackTrace();
        } catch (IOException e) {
            e.printStackTrace();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    private static void setCascadeXSSFValidation(XSSFWorkbook workbook, XSSFSheet sheet, int endRow, char keyIndex, int valNum, Map<String, List<String>> cascadeMap) {

        String hiddenName = "hidden" + workbook.getNumberOfSheets();
        //1.创建隐藏的sheet页。
        XSSFSheet hiddenSheet = workbook.createSheet(hiddenName);
        int sheetIndex = workbook.getSheetIndex(hiddenName);
        int rowIndex = 0;
        for (Map.Entry<String, List<String>> entry : cascadeMap.entrySet()) {
            String parent = entry.getKey();
            List<String> children = entry.getValue();
            int columnIndex = 0;
            XSSFRow row = hiddenSheet.createRow(rowIndex++);
            XSSFCell cell;

            for (String child : children) {
                cell = row.createCell(columnIndex++);
                cell.setCellValue(child);
            }
            String lastChildrenColumn = "";
            if (children.size() > 0) {
                if (children.size() >= 1 && children.size() <= 26) {
                    lastChildrenColumn = doHandle(children.size());
                } else {
                    int chuNum = children.size() / 26;
                    int yuNum = children.size() % 26;
                    lastChildrenColumn += doHandle(chuNum);
                    lastChildrenColumn += doHandle(yuNum);
                }
            } else {
                lastChildrenColumn = doHandle(1);
            }
            createName(workbook, parent, String.format(hiddenName + "!$A$%s:$%s$%s", rowIndex, lastChildrenColumn, rowIndex));

            DataValidationHelper helper = sheet.getDataValidationHelper();
            DataValidationConstraint constraint = helper.createFormulaListConstraint("INDIRECT($" + keyIndex + "1)");
            CellRangeAddressList addressList = new CellRangeAddressList(0, endRow, valNum, valNum);
            DataValidation dataValidation = helper.createValidation(constraint, addressList);
            if (dataValidation instanceof XSSFDataValidation) {
                // 数据校验
                dataValidation.setSuppressDropDownArrow(true);
                dataValidation.setShowErrorBox(true);
                dataValidation.createErrorBox("Error", "请选择或输入有效的选项!");
            } else {
                dataValidation.setSuppressDropDownArrow(false);
            }
            sheet.addValidationData(dataValidation);
        }
        // 设置hiddenSheet隐藏
        workbook.setSheetHidden(sheetIndex, true);
    }

    private static String doHandle(final int num) {
        String[] charArr = {"A", "B", "C", "D", "E", "F", "G", "H", "I", "J",
                "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V",
                "W", "X", "Y", "Z"};
        return charArr[num - 1].toString();
    }

    private static void setLongXSSFValidation(XSSFWorkbook workbook, String[] deptList, XSSFSheet sheet, int endRow, int cellNum) {
        String hiddenName = "hidden" + workbook.getNumberOfSheets();
        //1.创建隐藏的sheet页。
        XSSFSheet hidden = workbook.createSheet(hiddenName);
        int sheetIndex = workbook.getSheetIndex(hidden);
        //2.循环赋值（为了防止下拉框的行数与隐藏域的行数相对应，将隐藏域加到结束行之后）
        for (int i = 0, length = deptList.length; i < length; i++) {
            hidden.createRow(endRow + i).createCell(cellNum).setCellValue(deptList[i]);
        }
        Name category1Name = workbook.createName();
        category1Name.setNameName(hiddenName);
        //3 A1:A代表隐藏域创建第N列createCell(N)时。以A1列开始A行数据获取下拉数组
        category1Name.setRefersToFormula(hiddenName + "!A1:A" + (deptList.length + endRow));
        DataValidationHelper helper = sheet.getDataValidationHelper();
        DataValidationConstraint constraint = helper.createFormulaListConstraint(hiddenName);
        CellRangeAddressList addressList = new CellRangeAddressList(1, endRow, cellNum, cellNum);
        DataValidation dataValidation = helper.createValidation(constraint, addressList);
        if (dataValidation instanceof XSSFDataValidation) {
            // 数据校验
            dataValidation.setSuppressDropDownArrow(true);
            dataValidation.setShowErrorBox(true);
            dataValidation.createErrorBox("Error", "请选择或输入有效的选项!");
        } else {
            dataValidation.setSuppressDropDownArrow(false);
        }
        // 作用在目标sheet上
        sheet.addValidationData(dataValidation);
        // 设置hiddenSheet隐藏
        workbook.setSheetHidden(sheetIndex, true);
    }


    private static Name createName(XSSFWorkbook workbook, String nameName, String formula) {
        Name name = workbook.createName();
        name.setNameName(nameName);
        name.setRefersToFormula(formula);
        return name;
    }


    /**
     * 不可数字开头
     *
     * @param name
     * @return
     */
    static String formatNameName(String name) {
        name = name.replaceAll(" ", "").replaceAll("-", "_").replaceAll(":", ".");
        if (Character.isDigit(name.charAt(0))) {
            name = "_" + name;
        }

        return name;
    }

}
