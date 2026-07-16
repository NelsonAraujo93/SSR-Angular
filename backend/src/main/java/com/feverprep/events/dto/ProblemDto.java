package com.feverprep.events.dto;

public record ProblemDto(String type, String title, int status, String detail, String instance) {
    public static ProblemDto of(int status, String title, String detail) {
        return new ProblemDto("about:blank", title, status, detail, null);
    }
}