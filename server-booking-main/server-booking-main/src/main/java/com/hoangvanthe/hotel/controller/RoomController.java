package com.hoangvanthe.hotel.controller;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.time.*;

import javax.sql.rowset.serial.SerialBlob;
import javax.sql.rowset.serial.SerialException;

import org.apache.tomcat.util.codec.binary.Base64;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.hoangvanthe.hotel.exception.PhotoRetrievalException;
import com.hoangvanthe.hotel.exception.ResourceNotFoundException;
import com.hoangvanthe.hotel.model.BookedRoom;
import com.hoangvanthe.hotel.model.Gallery;
import com.hoangvanthe.hotel.model.Room;
import com.hoangvanthe.hotel.response.BookingResponse;
import com.hoangvanthe.hotel.response.GalleryResponse;
import com.hoangvanthe.hotel.response.RoomResponse;
import com.hoangvanthe.hotel.service.GalleryService;
import com.hoangvanthe.hotel.service.RoomService;
import com.hoangvanthe.hotel.service.impl.BookedRoomServiceImpl;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequiredArgsConstructor
@RequestMapping("/rooms")
public class RoomController {

    private final RoomService roomService;

    private final BookedRoomServiceImpl bookingService;

    private final GalleryService galleryService;

    @PostMapping("/add/new-room")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<RoomResponse> addNewRoom(
            @RequestParam("photo") MultipartFile photo,
            @RequestParam("roomType") String roomType,
            @RequestParam("roomPrice") BigDecimal roomPrice,
            @RequestParam("name") String name,
            @RequestParam("description") String description) throws IOException, SerialException, SQLException {
        Room savedRoom = roomService.addNewRoom(photo, roomType, roomPrice, name, description);
        RoomResponse response = new RoomResponse(
                savedRoom.getId(),
                savedRoom.getName(),
                savedRoom.getDescription(),
                savedRoom.getRoomType(),
                savedRoom.getRoomPrice(),
                savedRoom.getPhotoUrl()
        );
        return ResponseEntity.ok(response);
    }

    @GetMapping("/room/types")
    public List<String> getRoomTypes() {
        return roomService.getAllRoomTypes();
    }

    @GetMapping("/all-rooms")
    public ResponseEntity<List<RoomResponse>> getAllRooms() {
        List<Room> rooms = roomService.getAllRooms();
        List<RoomResponse> roomResponses = rooms.stream()
                .map(this::getRoomWithBooking)
                .collect(Collectors.toList());
        return ResponseEntity.ok(roomResponses);
    }

    @DeleteMapping("/delete/room/{roomId}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<Void> deleteRoom(@PathVariable Long roomId) {
        roomService.deleteRoom(roomId);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/update/{roomId}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<RoomResponse> updateRoom(
            @PathVariable Long roomId,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String description,
            @RequestParam(required = false) String roomType,
            @RequestParam(required = false) BigDecimal roomPrice,
            @RequestParam(required = false) MultipartFile photo) throws IOException {

        Room updatedRoom = roomService.updateRoom(roomId, name, description, roomType, roomPrice, photo);
        RoomResponse roomResponse = new RoomResponse(
                updatedRoom.getId(),
                updatedRoom.getName(),
                updatedRoom.getDescription(),
                updatedRoom.getRoomType(),
                updatedRoom.getRoomPrice(),
                updatedRoom.getPhotoUrl()
        );
        return ResponseEntity.ok(roomResponse);
    }

    @GetMapping("/room/{roomId}")
    public ResponseEntity<Optional<RoomResponse>> getRoomById(@PathVariable Long roomId) {
        Optional<Room> theRoom = roomService.getRoomById(roomId);
        return theRoom.map(room -> {
            RoomResponse roomResponse = getRoomWithGallery(room);
            return ResponseEntity.ok(Optional.of(roomResponse));
        }).orElseThrow(() -> new ResourceNotFoundException("Room not found"));
    }

    @GetMapping("/available-rooms")
    public ResponseEntity<List<RoomResponse>> getAvailableRooms(
            @RequestParam("checkInDate") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkInDate,
            @RequestParam("checkOutDate") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOutDate,
            @RequestParam("roomType") String roomType) {

        List<Room> availableRooms = roomService.getAvailableRooms(checkInDate, checkOutDate, roomType);
        List<RoomResponse> roomResponses = availableRooms.stream()
                .map(room -> new RoomResponse(
                        room.getId(),
                        room.getName(),
                        room.getDescription(),
                        room.getRoomType(),
                        room.getRoomPrice(),
                        room.getPhotoUrl()
                ))
                .collect(Collectors.toList());
        return roomResponses.isEmpty() ? ResponseEntity.noContent().build() : ResponseEntity.ok(roomResponses);
    }

    private RoomResponse getRoomWithBooking(Room room) {
        // Lấy tất cả các booking của phòng
        List<BookedRoom> bookings = getAllBookingsByRoomId(room.getId());
        List<BookingResponse> bookingInfo = bookings
                .stream()
                .map(booking -> new BookingResponse(booking.getBookingId(),
                        booking.getCheckInDate(),
                        booking.getCheckOutDate(), booking.getBookingConfirmationCode()))
                .collect(Collectors.toList());


        // Trả về RoomResponse với thông tin phòng, ảnh và booking
        return new RoomResponse(
                room.getId(),
                room.getName(),
                room.getDescription(),
                room.getRoomType(),
                room.getRoomPrice(),
                room.isBooked(),
                room.getPhotoUrl(), // Lấy URL từ Cloudinary
                null, bookingInfo
        );
    }
    private RoomResponse getRoomWithGallery(Room room) {
        // Lấy tất cả các gallery ảnh của phòng
        List<Gallery> galleries = getAllGalleriesByRoomId(room.getId());
        List<GalleryResponse> images = galleries.stream()
        .map(gallery -> {
            byte[] photoBytes = null;
            Blob photoBlob = gallery.getImage();
            if (photoBlob != null) {
                try {
                    photoBytes = photoBlob.getBytes(1, (int) photoBlob.length());
                } catch (SQLException e) {
                    throw new PhotoRetrievalException("Error retrieving gallery photo");
                }
            }
            return new GalleryResponse(
                    gallery.getId(),
                    photoBytes,
                    gallery.getRoom());
        })
        .collect(Collectors.toList());

        // Trả về RoomResponse với thông tin phòng, ảnh và booking
        return new RoomResponse(
                room.getId(),
                room.getName(),
                room.getDescription(),
                room.getRoomType(),
                room.getRoomPrice(),
                room.isBooked(),
                room.getPhotoUrl(), // Lấy URL từ Cloudinary
                images, null
        );
    }
    private List<Gallery> getAllGalleriesByRoomId(Long id) {
        return galleryService.getAllGalleriesByRoomId(id);
    }

    private List<BookedRoom> getAllBookingsByRoomId(Long roomId) {
        return bookingService.getAllBookingsByRoomId(roomId);
    }
}
