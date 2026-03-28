package com.zh.smallvideo.entity;

public class PieData {

    /**
     * { value: 12, name: "剪辑人1", itemStyle: "#1ab394" },
     */

    private double value;

    private String name;

    private String itemStyle;

    public PieData() {
    }

    public PieData(double value, String name) {
        this.value = value;
        this.name = name;
    }

    public double getValue() {
        return value;
    }

    public void setValue(double value) {
        this.value = value;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getItemStyle() {
        return itemStyle;
    }

    public void setItemStyle(String itemStyle) {
        this.itemStyle = itemStyle;
    }
}
