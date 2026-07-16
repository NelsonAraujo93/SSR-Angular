package com.feverprep.events.controller;

import com.feverprep.events.dto.EventDetailDto;
import com.feverprep.events.entity.EventCategory;
import com.feverprep.events.exception.EventNotFoundException;
import com.feverprep.events.service.EventService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(EventController.class)
class EventControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private EventService eventService;

    @Test
    void shouldReturn404WithProblemShapeWhenEventNotFound() throws Exception {
        UUID missingId = UUID.randomUUID();
        when(eventService.getEventById(missingId)).thenThrow(new EventNotFoundException(missingId));

        mockMvc.perform(get("/events/{id}", missingId))
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.status").value(404))
            .andExpect(jsonPath("$.title").value("Not Found"));
    }

    @Test
    void shouldReturnEventDetailWhenFound() throws Exception {
        UUID id = UUID.randomUUID();
        var dto = new EventDetailDto(
            id, "Test Event", EventCategory.MUSIC, LocalDateTime.now(), null,
            "Valencia", "desc", null, 20.0, "EUR", null, List.of()
        );
        when(eventService.getEventById(id)).thenReturn(dto);

        mockMvc.perform(get("/events/{id}", id))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.title").value("Test Event"));
    }
}