package com.feverprep.events.repository;

import com.feverprep.events.entity.Event;
import com.feverprep.events.entity.EventCategory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDateTime;
import java.util.UUID;

public interface EventRepository extends JpaRepository<Event, UUID> {

    @Query("""
        SELECT e FROM Event e
        WHERE (:city IS NULL OR e.city = :city)
        AND (:category IS NULL OR e.category = :category)
        AND (:dateFrom IS NULL OR e.startDateTime >= :dateFrom)
        AND (:dateTo IS NULL OR e.startDateTime <= :dateTo)
        """)
    Page<Event> search(
        String city,
        EventCategory category,
        LocalDateTime dateFrom,
        LocalDateTime dateTo,
        Pageable pageable
    );
}