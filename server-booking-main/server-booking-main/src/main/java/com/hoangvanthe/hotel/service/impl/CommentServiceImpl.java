package com.hoangvanthe.hotel.service.impl;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.hoangvanthe.hotel.exception.ResourceNotFoundException;
import com.hoangvanthe.hotel.model.Comment;
import com.hoangvanthe.hotel.model.Room;
import com.hoangvanthe.hotel.model.User;
import com.hoangvanthe.hotel.repository.CommentRepository;
import com.hoangvanthe.hotel.repository.RoomRepository;
import com.hoangvanthe.hotel.repository.UserRepository;
import com.hoangvanthe.hotel.service.CloudinaryService;
import com.hoangvanthe.hotel.service.CommentService;


import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CommentServiceImpl implements CommentService {

    private final CommentRepository commentRepository;

    private final UserRepository userRepository;

    private final RoomRepository roomRepository;

    private final CloudinaryService cloudinaryService;

    @Override
    public Comment addNewComment(MultipartFile image, Long userId, Long roomId, Double rating, String content)
            throws Exception {
        Comment comment = new Comment();

        User user = userRepository.findById(userId).orElseThrow(() -> new Exception("User not found"));
        Room room = roomRepository.findById(roomId).orElseThrow(() -> new Exception("Room not found"));

        comment.setUser(user);
        comment.setRoom(room);
        comment.setRating(rating);
        comment.setContent(content);

        if (image != null && !image.isEmpty()) {
            String imageUrl = cloudinaryService.uploadFile(image); // Upload và lấy URL
            comment.setImageUrl(imageUrl);
        }

        return commentRepository.save(comment);
    }

    @Override
    public Comment addNewCommentWithoutImage(Long userId, Long roomId, Double rating, String content) throws Exception {
        Comment comment = new Comment();

        User user = userRepository.findById(userId).orElseThrow(() -> new Exception("User not found"));
        Room room = roomRepository.findById(roomId).orElseThrow(() -> new Exception("Room not found"));

        comment.setUser(user);
        comment.setRoom(room);
        comment.setRating(rating);
        comment.setContent(content);
        return commentRepository.save(comment);
    }

    @Override
    public List<Comment> getAllComments() {
        return commentRepository.findAll();
    }

    @Override
    public void deleteComment(Long id) {
        Optional<Comment> theComment = commentRepository.findById(id);
        if (theComment.isPresent()) {
            commentRepository.deleteById(id);
        }
    }

    @Override
    public Comment updateComment(Long id, String content, Double rating, String imageUrl) {
        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Comment not found"));

        if (content != null)
            comment.setContent(content);
        if (rating != null)
            comment.setRating(rating);
        if (imageUrl != null)
            comment.setImageUrl(imageUrl); // Lưu URL ảnh mới nếu có

        return commentRepository.save(comment);
    }

    @Override
    public List<Comment> getCommentsByRoomId(Long roomId) {
        return commentRepository.findByRoomId(roomId);
    }

    @Override
    public Comment findById(Long id) {
        return commentRepository.findById(id).orElse(null);
    }

}
