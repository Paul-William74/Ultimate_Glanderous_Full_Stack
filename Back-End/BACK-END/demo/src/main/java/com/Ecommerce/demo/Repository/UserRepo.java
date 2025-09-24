package com.Ecommerce.demo.Repository;

import com.Ecommerce.demo.Model.User.USER_TYPE;
import com.Ecommerce.demo.Model.User.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepo extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);
    List<User> findByUserType(USER_TYPE userType);
}
