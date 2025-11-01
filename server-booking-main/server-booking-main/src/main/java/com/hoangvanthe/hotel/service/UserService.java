package com.hoangvanthe.hotel.service;

import com.hoangvanthe.hotel.model.User;

import java.util.*;

public interface UserService {
    
    User registerUser(User user);
    List<User> getUsers();
    void deleteUser(String email);
    User getUser(String email);
    User findById(Long userId);
    List<User> getUserByUserId(Long id);

}
