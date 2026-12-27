package net.engineeringdigest.journalApp.service;

import net.engineeringdigest.journalApp.repository.userRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.*;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;


public class UserServiceDetailsImpTest {
    @InjectMocks
    private UserServiceDetailsImp userServiceDetailsImp;

    @Mock
    private userRepository userRepo;

    @BeforeEach
        void setup(){
            MockitoAnnotations.initMocks(this);
        }

    @Test
    void loadUserBynameTest(){
       when(userRepo.findByUserName(ArgumentMatchers.anyString())).thenReturn( new net.engineeringdigest.journalApp.entity.User("shiv", "shiv"));
       UserDetails user = userServiceDetailsImp.loadUserByUsername("shiv");
        assertNotNull(user);
    }

}
