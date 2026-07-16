package com.feverprep.events.service;

import com.feverprep.events.dto.EventDetailDto;
import com.feverprep.events.dto.EventListResponseDto;
import com.feverprep.events.entity.EventCategory;

import java.time.LocalDate;
import java.util.UUID;

public interface EventService {
    EventListResponseDto listEvents(
        String city, EventCategory category, LocalDate dateFrom, LocalDate dateTo,
        int page, int pageSize, String sort
    );

    EventDetailDto getEventById(UUID id);
}