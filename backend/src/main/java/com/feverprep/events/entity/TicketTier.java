package com.feverprep.events.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.UUID;

@Entity
@Table(name = "ticket_tier")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TicketTier {
    @Id
    @GeneratedValue
    private UUID id;

    private String name;
    private Double price;
    private Integer availableCount;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "event_id")
    private Event event;
}