package com.example.demopegasystem.web;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ViewController {

    @GetMapping({"/", "/studio"})
    public String home() {
        return "index";
    }
}
