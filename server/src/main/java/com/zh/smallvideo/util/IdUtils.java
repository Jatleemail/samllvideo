package com.zh.smallvideo.util;

import java.util.UUID;

public class IdUtils {

    public static String getUUID() {
        return UUID.randomUUID().toString().replace("-", "");
    }

    public static void main(String[] args) {
        for (int i = 0; i < 100; i++) {
            System.out.println(getUUID());
        }
    }

}
