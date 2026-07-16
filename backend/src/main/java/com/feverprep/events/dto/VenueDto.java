package com.feverprep.events.dto;

import java.util.UUID;

public record VenueDto(
    UUID id, String name, String address, String city,
    Integer capacity, Double latitude, Double longitude
) {}