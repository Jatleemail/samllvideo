package com.zh.smallvideo.util;

import com.zh.smallvideo.common.CommonConst;
import com.zh.smallvideo.entity.UserInfo;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
public class PinyinUtil {

    private char[] chartable = new char[]{'啊', '芭', '擦', '搭', '蛾', '发', '噶', '哈', '哈',
            '击', '喀', '垃', '妈', '拿', '哦', '啪', '期', '然',
            '撒', '塌', '她', '她', '挖', '昔', '压', '匝', '座'};
    private char[] alphatableb = new char[]{'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'};

    private char[] alphatables = new char[]{'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'};

    private int[] table = new int[27];

    {
        for (int i = 0; i < 27; ++i) {
            table[i] = gbValue(chartable[i]);
        }
    }

    public char char2Alpha(char ch, String type) {
        if ((ch >= 'a') && (ch <= 'z')) {
            return (char) (ch - 'a' + 'A');
        }
        if ((ch >= 'A') && (ch <= 'Z')) {
            return ch;
        }
        int gb = gbValue(ch);
        if (gb < table[0]) {
            return '0';
        }
        int i = 0;
        for (i = 0; i < 26; ++i) {
            if (match(i, gb)) {
                break;
            }
        }
        if (i >= 26) {
            return '0';
        }
        if ("b".equals(type)) {
            return this.alphatableb[i];
        }
        return this.alphatables[i];
    }

    public String string2AlphaFirst(String SourceStr, String type) {
        String result = "";
        try {
            result += char2Alpha(SourceStr.charAt(0), type);
        } catch (Exception e) {
            result = "";
        }
        return result;
    }

    private boolean match(int i, int gb) {
        if (gb < table[i]) {
            return false;
        }
        int j = i + 1;
        while ((j < 26) && (table[j] == this.table[i])) {
            ++j;
        }
        if (j == 26) {
            return gb <= table[j];
        }
        return gb < table[j];
    }

    private int gbValue(char ch) {
        String str = "";
        str += ch;
        try {
            byte[] bytes = str.getBytes("GBK");
            if (bytes.length < 2) {
                return 0;
            }
            return (bytes[0] << 8 & 0xFF00) + (bytes[1] & 0xFF);
        } catch (Exception e) {
            return 0;
        }

    }

    public Map<String, List<UserInfo>> sort(List<UserInfo> list) {
        Map<String, List<UserInfo>> map = new HashMap(CommonConst.MAP_INT_SIZE);
        List<UserInfo> arraylist = new ArrayList();
        String[] alphatableb = {"A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"};
        for (String a : alphatableb) {
            for (UserInfo userInfo : list) {
                String name = userInfo.getName();
                if (a.equals(string2AlphaFirst(name, "b"))) {
                    arraylist.add(userInfo);
                }
            }
            if (arraylist.size() > 0) {
                map.put(a, arraylist);
            }
            arraylist = new ArrayList();
        }
        return map;
    }
}
