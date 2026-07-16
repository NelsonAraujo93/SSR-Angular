package com.feverprep.events.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.UUID;

@Entity
@Table(name = "venue")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Venue {
    @Id
    private UUID id;
    private String name;
    private String address;
    private String city;
    private Integer capacity;
    private Double latitude;
    private Double longitude;
}