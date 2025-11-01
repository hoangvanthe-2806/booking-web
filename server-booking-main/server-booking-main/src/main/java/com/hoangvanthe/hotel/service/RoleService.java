package com.hoangvanthe.hotel.service;

import java.util.List;

import com.hoangvanthe.hotel.model.Role;
import com.hoangvanthe.hotel.model.User;

public interface RoleService {
    List<Role> getRoles();
    Role createRole(Role theRole);

    void deleteRole(Long id);
    Role findByName(String name);

    User removeUserFromRole(Long userId, Long roleId);
    User assignRoleToUser(Long userId, Long roleId);
    Role removeAllUsersFromRole(Long roleId);
}
