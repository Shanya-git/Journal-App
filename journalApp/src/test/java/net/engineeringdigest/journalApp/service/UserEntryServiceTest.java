package net.engineeringdigest.journalApp.service;

import net.engineeringdigest.journalApp.repository.userRepository;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvFileSource;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

@SpringBootTest
public class UserEntryServiceTest {

    @Autowired
    private userRepository userRepo;
    @Disabled
    @Test
    public void testFindByUserName() {
        //userRepo.findByUserName(UserName);
//        assertEquals(4, 2 + 1);
        assertNotNull( userRepo.findByUserName("shiv"));
    }
    @ParameterizedTest
    @CsvSource({
            "1,1,2",
            "2,10,12",
            "3,1,2"
    })
    public void test(int a, int b, int expected){
        assertEquals(expected,a+b);
    }
}
