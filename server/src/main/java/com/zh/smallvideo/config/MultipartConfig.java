package com.zh.smallvideo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.multipart.commons.CommonsMultipartResolver;

@Configuration
public class MultipartConfig {

    @Bean(name = "multipartResolver")
    public CommonsMultipartResolver multipartResolver() {
        CommonsMultipartResolver resolver = new CommonsMultipartResolver();
        resolver.setDefaultEncoding("UTF-8");
        resolver.setMaxUploadSize(50L * 1024 * 1024); // 50 MB total
        resolver.setMaxUploadSizePerFile(10L * 1024 * 1024); // 10 MB per file
        resolver.setMaxInMemorySize(4096);
        return resolver;
    }
}
