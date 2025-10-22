package com.example.demopegasystem.util;

import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.stream.Collectors;

public class FileUtil {
    public static void writeToFile(String absolutePath, String content) {
        try {
            File file = new File(absolutePath);
            File parent = file.getParentFile();
            if (parent != null && !parent.exists()) {
                if (!parent.mkdirs()) {
                    throw new IOException("Failed to create directories: " + parent.getAbsolutePath());
                }
            }
            try (FileWriter writer = new FileWriter(file)) {
                writer.write(content);
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to write file: " + absolutePath, e);
        }
    }

    public static List<String> listJavaFiles(String directory) {
        try {
            return Files.walk(Path.of(directory))
                    .filter(Files::isRegularFile)
                    .filter(p -> p.getFileName().toString().endsWith(".java"))
                    .map(p -> p.getFileName().toString().replace(".java", ""))
                    .collect(Collectors.toList());
        } catch (IOException e) {
            return List.of();
        }
    }

    public static String readFile(String absolutePath) {
        try {
            return Files.readString(Path.of(absolutePath));
        } catch (IOException e) {
            return "";
        }
    }
}
