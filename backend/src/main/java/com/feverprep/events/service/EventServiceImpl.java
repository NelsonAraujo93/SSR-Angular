package com.feverprep.events.service;

import com.feverprep.events.dto.EventDetailDto;
import com.feverprep.events.dto.EventListResponseDto;
import com.feverprep.events.dto.PaginationDto;
import com.feverprep.events.entity.Event;
import com.feverprep.events.entity.EventCategory;
import com.feverprep.events.exception.EventNotFoundException;
import com.feverprep.events.mapper.EventMapper;
import com.feverprep.events.repository.EventRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;
    private final EventMapper eventMapper;

    public EventServiceImpl(EventRepository eventRepository, EventMapper eventMapper) {
        this.eventRepository = eventRepository;
        this.eventMapper = eventMapper;
    }

    @Override
    public EventListResponseDto listEvents(
        String city, EventCategory category, LocalDate dateFrom, LocalDate dateTo,
        int page, int pageSize, String sort
    ) {
        Pageable pageable = PageRequest.of(page, pageSize, resolveSort(sort));

        LocalDateTime from = dateFrom != null ? dateFrom.atStartOfDay() : null;
        LocalDateTime to = dateTo != null ? dateTo.atTime(23, 59, 59) : null;

        Page<Event> result = eventRepository.search(city, category, from, to, pageable);

        var items = result.getContent().stream().map(eventMapper::toSummaryDto).toList();
        var pagination = new PaginationDto(
            result.getNumber(), result.getSize(), result.getTotalElements(), result.getTotalPages()
        );

        return new EventListResponseDto(items, pagination);
    }

    @Override
    public EventDetailDto getEventById(UUID id) {
        Event event = eventRepository.findById(id)
            .orElseThrow(() -> new EventNotFoundException(id));
        return eventMapper.toDetailDto(event);
    }

    // Isolated so it's independently unit-testable and easy to extend
    // (e.g. popularity_desc needs a real metric later — one place to change).
    private Sort resolveSort(String sort) {
      String defaultSort = "startDateTime";
        return switch (sort == null ? "date_asc" : sort) {
            case "date_desc" -> Sort.by(defaultSort).descending();
            case "price_asc" -> Sort.by(defaultSort).ascending(); // placeholder — see note below
            case "popularity_desc" -> Sort.by(defaultSort).descending(); // placeholder — see note below
            default -> Sort.by(defaultSort).ascending();
        };
    }
}