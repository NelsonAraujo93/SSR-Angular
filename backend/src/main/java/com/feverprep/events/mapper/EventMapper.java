package com.feverprep.events.mapper;

import com.feverprep.events.dto.*;
import com.feverprep.events.entity.Event;
import com.feverprep.events.entity.TicketTier;
import com.feverprep.events.entity.Venue;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class EventMapper {

    public EventSummaryDto toSummaryDto(Event event) {
        return new EventSummaryDto(
            event.getId(),
            event.getTitle(),
            event.getCategory(),
            event.getStartDateTime(),
            event.getCity(),
            event.getVenue() != null ? event.getVenue().getName() : null,
            minPrice(event),
            event.getCurrency(),
            event.getImageUrl()
        );
    }

    public EventDetailDto toDetailDto(Event event) {
        return new EventDetailDto(
            event.getId(),
            event.getTitle(),
            event.getCategory(),
            event.getStartDateTime(),
            event.getEndDateTime(),
            event.getCity(),
            event.getDescription(),
            event.getImageUrl(),
            minPrice(event),
            event.getCurrency(),
            toVenueDto(event.getVenue()),
            event.getTicketTiers() == null ? List.of() :
                event.getTicketTiers().stream().map(this::toTicketTierDto).toList()
        );
    }

    private VenueDto toVenueDto(Venue venue) {
        if (venue == null) return null;
        return new VenueDto(
            venue.getId(), venue.getName(), venue.getAddress(), venue.getCity(),
            venue.getCapacity(), venue.getLatitude(), venue.getLongitude()
        );
    }

    private TicketTierDto toTicketTierDto(TicketTier tier) {
        return new TicketTierDto(tier.getName(), tier.getPrice(), tier.getAvailableCount());
    }

    // Single-responsibility note: this derivation belongs on the mapper,
    // not scattered in the controller or repeated in a query — one place
    // to change if "min price" logic ever gets more complex (e.g. excluding
    // sold-out tiers).
    private Double minPrice(Event event) {
        if (event.getTicketTiers() == null || event.getTicketTiers().isEmpty()) return null;
        return event.getTicketTiers().stream()
            .map(TicketTier::getPrice)
            .min(Double::compareTo)
            .orElse(null);
    }
}