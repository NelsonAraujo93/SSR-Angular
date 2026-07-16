package com.feverprep.events.dto;

import com.feverprep.events.entity.EventCategory;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public record EventDetailDto(
    UUID id,
    String title,
    EventCategory category,
    LocalDateTime startDateTime,
    LocalDateTime endDateTime,
    String city,
    String description,
    String imageUrl,
    Double minPrice,
    String currency,
    VenueDto venue,
    List<TicketTierDto> ticketTiers
) {}