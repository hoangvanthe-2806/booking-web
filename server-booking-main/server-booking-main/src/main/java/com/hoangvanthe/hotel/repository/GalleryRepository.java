package com.hoangvanthe.hotel.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hoangvanthe.hotel.model.Gallery;

public interface GalleryRepository extends JpaRepository<Gallery, Long> {

    List<Gallery> findByRoomId(Long roomId);
}
