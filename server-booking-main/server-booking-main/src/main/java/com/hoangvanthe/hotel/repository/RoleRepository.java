package com.hoangvanthe.hotel.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hoangvanthe.hotel.model.Role;
import java.util.*;

public interface RoleRepository extends JpaRepository<Role,Long>{

    Optional<Role> findByName(String role);

    boolean existsByName(String roleName);

}
