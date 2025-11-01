package com.hoangvanthe.hotel.controller;

import java.util.List;

import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.hoangvanthe.hotel.exception.ResourceNotFoundException;
import com.hoangvanthe.hotel.model.Comment;
import com.hoangvanthe.hotel.model.Room;
import com.hoangvanthe.hotel.model.User;
import com.hoangvanthe.hotel.response.CommentResponse;
import com.hoangvanthe.hotel.response.RoomResponse;
import com.hoangvanthe.hotel.response.UserResponse;
import com.hoangvanthe.hotel.service.CommentService;
import com.hoangvanthe.hotel.service.RoomService;
import com.hoangvanthe.hotel.service.UserService;
import com.hoangvanthe.hotel.service.CloudinaryService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/comments")
@RequiredArgsConstructor
public class CommentController {

    private final CommentService commentService;

    private final UserService userService;

    private final RoomService roomService;

    private final CloudinaryService cloudinaryService;

    @PostMapping("/add-comment")
    public ResponseEntity<CommentResponse> addComment(
            @RequestParam(value = "image", required = false) MultipartFile image,
            @RequestParam("userId") Long userId,
            @RequestParam("roomId") Long roomId,
            @RequestParam("rating") Double rating,
            @RequestParam("content") String content) throws Exception {

        Comment savedComment = image != null && !image.isEmpty()
                ? commentService.addNewComment(image, userId, roomId, rating, content)
                : commentService.addNewCommentWithoutImage(userId, roomId, rating, content);

        CommentResponse response = new CommentResponse(
                savedComment.getId(), savedComment.getUser(),
                savedComment.getRoom(), savedComment.getContent(),
                savedComment.getRating(), savedComment.getImageUrl(), savedComment.getCreatedDate());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/all-comments")
    public ResponseEntity<List<CommentResponse>> getAllComments() {
        List<Comment> comments = commentService.getAllComments();
        List<CommentResponse> commentResponses = comments.stream()
                .map(this::getCommentResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(commentResponses);
    }

    @DeleteMapping("/delete-comment/{id}")
    @PreAuthorize("hasRole('ROLE_ADMIN') or (hasRole('ROLE_USER') and #email == authentication.principal.username)")
    public ResponseEntity<String> deleteComment(@PathVariable("id") Long id, @RequestParam("email") String email) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String currentUserEmail = authentication.getName(); // Lấy email của người dùng hiện tại

            // Kiểm tra xem email của người dùng hiện tại có khớp với email truyền vào không
            if (!currentUserEmail.equals(email)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body("You do not have permission to delete this comment");
            }

            commentService.deleteComment(id);
            return ResponseEntity.ok("Comment deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error deleting comment: " + e.getMessage());
        }
    }

    @PutMapping("/update-comment/{id}")
    public ResponseEntity<CommentResponse> updateComment(
            @PathVariable Long id,
            @RequestParam(required = false) MultipartFile image,
            @RequestParam(required = false) String content,
            @RequestParam(required = false) Double rating) throws Exception {

        String imageUrl = null;

        if (image != null && !image.isEmpty()) {
            // Sử dụng phương thức uploadFile từ CloudinaryService
            imageUrl = cloudinaryService.uploadFile(image);
        }

        // Cập nhật comment với URL ảnh mới (nếu có)
        Comment updatedComment = commentService.updateComment(id, content, rating, imageUrl);
        CommentResponse commentResponse = getCommentResponse(updatedComment);
        return ResponseEntity.ok(commentResponse);
    }

    @GetMapping("/room/{roomId}")
    public ResponseEntity<List<CommentResponse>> getCommentsByRoomId(@PathVariable Long roomId) {
        List<Comment> comments = commentService.getCommentsByRoomId(roomId);
        if (comments.isEmpty()) {
            throw new ResourceNotFoundException("Comment not found");
        }
        List<CommentResponse> commentResponses = comments.stream()
                .map(this::getCommentResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(commentResponses);
    }

    @DeleteMapping("/delete/comment/{id}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<String> deleteComment(@PathVariable("id") Long id) {
        try {
            commentService.deleteComment(id);
            return ResponseEntity.ok("Comment deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error deleting comment: " + e.getMessage());
        }
    }

    private List<Room> getRoomByRoomId(Long id) {
        return roomService.getRoomByRoomId(id);
    }

    private List<User> getUserByUserId(Long id) {
        return userService.getUserByUserId(id);
    }

    private CommentResponse getCommentResponse(Comment comment) {
        List<Room> rooms = getRoomByRoomId(comment.getRoom().getId());
        List<RoomResponse> roomInfo = rooms
                .stream()
                .map(room -> new RoomResponse(room.getId(),
                        room.getName(), room.getDescription(),
                        room.getRoomType(), room.getRoomPrice()))
                .toList();

        List<User> users = getUserByUserId(comment.getUser().getId());
        List<UserResponse> userInfo = users
                .stream()
                .map(user -> new UserResponse(user.getId(),
                        user.getFirstName(),
                        user.getLastName(), user.getEmail()))
                .toList();

        // Sử dụng imageUrl thay vì byte[]
        String photoUrl = comment.getImageUrl();

        return new CommentResponse(comment.getId(), comment.getUser(), comment.getRoom(), comment.getContent(),
                comment.getRating(), photoUrl, comment.getCreatedDate(), roomInfo, userInfo);
    }

}
