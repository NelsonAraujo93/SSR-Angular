package com.feverprep.events.dto;

import com.feverprep.events.entity.EventCategory;
import java.time.LocalDateTime;
import java.util.UUID;

public record EventSummaryDto(
    UUID id,
    String title,
    EventCategory category,
    LocalDateTime startDateTime,
    String city,
    String venueName,
    Double minPrice,
    String currency,
    String imageUrl
) {}