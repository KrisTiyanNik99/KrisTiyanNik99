package com.example.demopegasystem.web;

import com.example.demopegasystem.config.PegaGeneratorConfig;
import com.example.demopegasystem.models.PegaFieldDefinition;
import com.example.demopegasystem.models.PegaFieldType;
import com.example.demopegasystem.services.PegaEntityBuilder;
import com.example.demopegasystem.util.FileUtil;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@Validated
public class ApiController {

    private final PegaEntityBuilder builder;
    private final PegaGeneratorConfig config;

    public ApiController(PegaEntityBuilder builder, PegaGeneratorConfig config) {
        this.builder = builder;
        this.config = config;
    }

    @GetMapping("/entities")
    public List<String> listEntities() {
        return FileUtil.listJavaFiles(config.getBaseDir());
    }

    @GetMapping(value = "/entities/{name}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getEntity(@PathVariable("name") String name) {
        String path = config.getBaseDir() + name + ".java";
        String code = FileUtil.readFile(path);
        if (code == null || code.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(new Object() {
            public final String entityName = name;
            public final String source = code;
        });
    }

    public record FieldDto(@NotBlank String name, @NotBlank String type) {}

    public record GenerateRequest(@NotBlank String entityName, @NotEmpty List<@Valid FieldDto> fields, boolean overwrite) {}

    @PostMapping(value = "/generate", consumes = MediaType.APPLICATION_JSON_VALUE)
    public void generate(@Valid @RequestBody GenerateRequest request) {
        List<PegaFieldDefinition> defs = request.fields().stream()
                .map(f -> new PegaFieldDefinition(f.name(), PegaFieldType.valueOf(f.type())))
                .toList();
        builder.generateEntity(request.entityName(), defs, request.overwrite());
    }

    @PostMapping(value = "/preview", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.TEXT_PLAIN_VALUE)
    public String preview(@Valid @RequestBody GenerateRequest request) {
        List<PegaFieldDefinition> defs = request.fields().stream()
                .map(f -> new PegaFieldDefinition(f.name(), PegaFieldType.valueOf(f.type())))
                .toList();
        return builder.previewEntity(request.entityName(), defs);
    }
}
