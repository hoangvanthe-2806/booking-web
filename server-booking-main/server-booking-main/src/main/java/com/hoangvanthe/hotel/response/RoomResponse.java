package com.hoangvanthe.hotel.response;

import java.math.*;
import java.util.*;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class RoomResponse {
    private Long id;
    private String name;
    private String description;
    private String roomType;
    private BigDecimal roomPrice;
    private boolean isBooked;
    private String photoUrl;
    private List<BookingResponse> bookings;
    private List<GalleryResponse> galleries;

    public RoomResponse(Long id, String name, String description, String roomType, BigDecimal roomPrice) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.roomType = roomType;
        this.roomPrice = roomPrice;
    }

    public RoomResponse(Long id, String name, String description, String roomType, BigDecimal roomPrice, String photoUrl) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.roomType = roomType;
        this.roomPrice = roomPrice;
        this.photoUrl = photoUrl;
    }

    public RoomResponse(Long id, String name, String description, String roomType, BigDecimal roomPrice,
            boolean isBooked,
            String photoUrl, List<GalleryResponse> galleries, List<BookingResponse> bookings) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.roomType = roomType;
        this.roomPrice = roomPrice;
        this.isBooked = isBooked;
        this.photoUrl = photoUrl;
        this.galleries = galleries;
        this.bookings = bookings;
    }

}
