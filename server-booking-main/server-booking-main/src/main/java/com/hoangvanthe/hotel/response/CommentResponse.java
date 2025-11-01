package com.hoangvanthe.hotel.response;

import java.util.List;
import java.util.Date;

import org.apache.tomcat.util.codec.binary.Base64;

import com.hoangvanthe.hotel.model.Room;
import com.hoangvanthe.hotel.model.User;

import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Data
@Getter
@Setter
@NoArgsConstructor
public class CommentResponse {
    private Long id;
    private Long userId;
    private Long roomId;
    private String content;
    private Double rating;
    private String imageUrl; // Lưu URL ảnh thay vì base64
    private Date createdDate;
    private List<RoomResponse> roomInfo;
    private List<UserResponse> userInfo;


    public CommentResponse(Long id, User user, Room room, String content, Double rating, String imageUrl, Date createdDate, List<RoomResponse> roomInfo, List<UserResponse> userInfo) {
        this.id = id;
        this.userId = user.getId();
        this.roomId = room.getId();
        this.content = content;
        this.rating = rating;
        this.imageUrl = imageUrl;
        this.createdDate = createdDate;
        this.roomInfo = roomInfo;
        this.userInfo = userInfo;
    }


    public CommentResponse(Long id, User user, Room room, String content, Double rating, String imageUrl, Date createdDate) {
        this.id = id;
        this.userId = user.getId();
        this.roomId = room.getId();
        this.content = content;
        this.rating = rating;
        this.imageUrl = imageUrl;
        this.createdDate = createdDate;
    }

}

