package com.feverprep.events.controller;

import com.feverprep.events.dto.EventDetailDto;
import com.feverprep.events.dto.EventListResponseDto;
import com.feverprep.events.entity.EventCategory;
import com.feverprep.events.service.EventService;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.UUID;

@RestController
@RequestMapping("/events")
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    @GetMapping
    public EventListResponseDto listEvents(
        @RequestParam(required = false) String city,
        @RequestParam(required = false) EventCategory category,
        @RequestParam(required = false) LocalDate dateFrom,
        @RequestParam(required = false) LocalDate dateTo,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "20") int pageSize,
        @RequestParam(defaultValue = "date_asc") String sort
    ) {
        return eventService.listEvents(city, category, dateFrom, dateTo, page, pageSize, sort);
    }

    @GetMapping("/{eventId}")
    public EventDetailDto getEventById(@PathVariable UUID eventId) {
        return eventService.getEventById(eventId);
    }
}