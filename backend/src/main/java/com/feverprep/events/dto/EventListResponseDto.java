package com.feverprep.events.dto;

import java.util.List;

public record EventListResponseDto(List<EventSummaryDto> items, PaginationDto pagination) {}