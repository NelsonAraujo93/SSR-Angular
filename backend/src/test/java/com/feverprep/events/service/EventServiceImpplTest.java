package com.feverprep.events.service;

import com.feverprep.events.entity.Event;
import com.feverprep.events.entity.EventCategory;
import com.feverprep.events.exception.EventNotFoundException;
import com.feverprep.events.mapper.EventMapper;
import com.feverprep.events.repository.EventRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EventServiceImplTest {

    @Mock
    private EventRepository eventRepository;

    private EventServiceImpl eventService;

    @BeforeEach
    void setUp() {
        // Explicit construction instead of @InjectMocks: EventMapper is a
        // real (non-mocked) collaborator here since it's pure/stateless —
        // @InjectMocks only wires fields annotated @Mock/@Spy, so a plain
        // field like a real EventMapper silently gets passed as null.
        // Wiring it by hand avoids that class of bug entirely.
        eventService = new EventServiceImpl(eventRepository, new EventMapper());
    }

    @Test
    void shouldThrowNotFoundWhenEventDoesNotExist() {
        UUID missingId = UUID.randomUUID();
        when(eventRepository.findById(missingId)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> eventService.getEventById(missingId))
            .isInstanceOf(EventNotFoundException.class)
            .hasMessageContaining(missingId.toString());
    }

    @Test
    void shouldReturnEventDetailWhenEventExists() {
        UUID id = UUID.randomUUID();
        Event event = Event.builder()
            .id(id)
            .title("Test Event")
            .category(EventCategory.MUSIC)
            .city("Valencia")
            .currency("EUR")
            .build();

        when(eventRepository.findById(id)).thenReturn(Optional.of(event));

        var result = eventService.getEventById(id);

        assertThat(result.title()).isEqualTo("Test Event");
        assertThat(result.category()).isEqualTo(EventCategory.MUSIC);
    }
}