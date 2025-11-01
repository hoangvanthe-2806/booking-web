package com.hoangvanthe.hotel.service.impl;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.SQLException;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import javax.sql.rowset.serial.SerialBlob;
import javax.sql.rowset.serial.SerialException;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.hoangvanthe.hotel.exception.InternalServerException;
import com.hoangvanthe.hotel.exception.ResourceNotFoundException;
import com.hoangvanthe.hotel.model.Room;
import com.hoangvanthe.hotel.repository.RoomRepository;
import com.hoangvanthe.hotel.service.CloudinaryService;
import com.hoangvanthe.hotel.service.RoomService;

import lombok.RequiredArgsConstructor;
@Service
@RequiredArgsConstructor
public class RoomServiceImpl implements RoomService {
    private final RoomRepository roomRepository;
    private final CloudinaryService cloudinaryService;


    @Override
    public Room addNewRoom(MultipartFile file, String roomType, BigDecimal roomPrice, String name, String description) throws IOException {
        Room room = new Room();
        room.setRoomType(roomType);
        room.setRoomPrice(roomPrice);
        room.setName(name);
        room.setDescription(description);

        if (!file.isEmpty()) {
            String photoUrl = cloudinaryService.uploadFile(file);
            room.setPhotoUrl(photoUrl);
        }
        
        return roomRepository.save(room);
    }

    @Override
    public List<String> getAllRoomTypes() {
        return roomRepository.findDistinctRoomTypes();
    }

    @Override
    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    @Override
    public void deleteRoom(Long roomId) {
        Optional<Room> theRoom = roomRepository.findById(roomId);
        theRoom.ifPresent(room -> roomRepository.deleteById(roomId));
    }

    @Override
    public Room updateRoom(Long roomId, String name, String description, String roomType, BigDecimal roomPrice, MultipartFile photo) throws IOException {
        Room room = roomRepository.findById(roomId).orElseThrow(() -> new ResourceNotFoundException("Room not found"));
        if (name != null) room.setName(name);
        if (description != null) room.setDescription(description);
        if (roomType != null) room.setRoomType(roomType);
        if (roomPrice != null) room.setRoomPrice(roomPrice);
        
        if (photo != null && !photo.isEmpty()) {
            String photoUrl = cloudinaryService.uploadFile(photo);
            room.setPhotoUrl(photoUrl);
        }

        return roomRepository.save(room);
    }

    @Override
    public Optional<Room> getRoomById(Long roomId) {
        return roomRepository.findById(roomId);
    }

    @Override
    public List<Room> getAvailableRooms(LocalDate checkInDate, LocalDate checkOutDate, String roomType) {
        return roomRepository.findAvailableRoomsByDatesAndType(checkInDate, checkOutDate, roomType);
    }

    @Override
    public Room findById(Long id) {
        return roomRepository.findById(id).orElseThrow(() -> new RuntimeException("Room not found with id: " + id));
    }

    @Override
    public List<Room> getRoomByRoomId(Long id) {
        return roomRepository.findRoomById(id);
    }

}