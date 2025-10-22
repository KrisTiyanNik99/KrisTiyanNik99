package com.example.demopegasystem.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

@Configuration
public class PegaGeneratorConfig {

    @Value("${pega.generator.base-dir:./src/main/java/com/example/demopegasystem/models/}")
    private String baseDir;

    @Value("${pega.generator.package-name:com.example.demopegasystem.models}")
    private String packageName;

    public String getBaseDir() {
        return baseDir.endsWith("/") ? baseDir : baseDir + "/";
    }

    public String getPackageName() {
        return packageName;
    }
}
