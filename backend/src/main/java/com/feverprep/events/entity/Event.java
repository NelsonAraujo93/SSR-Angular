package com.feverprep.events.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "event")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Event {
    @Id
    private UUID id;

    private String title;

    @Enumerated(EnumType.STRING)
    private EventCategory category;

    private LocalDateTime startDateTime;
    private LocalDateTime endDateTime;
    private String city;
    private String description;
    private String imageUrl;
    private String currency;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "venue_id")
    private Venue venue;

    @OneToMany(mappedBy = "event", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<TicketTier> ticketTiers;
}