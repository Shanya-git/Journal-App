package net.engineeringdigest.journalApp.controller;

import net.engineeringdigest.journalApp.entity.User;
import net.engineeringdigest.journalApp.repository.userRepository;
import net.engineeringdigest.journalApp.service.UserEntryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;


@RestController//all method inside the controller class should be public so that they can be acccessed and invoked by the spring framework or external http request
@RequestMapping("/user")//iss puri class pe mapping kr dega
public class UserController{
    @Autowired
    private UserEntryService userService;
//    @GetMapping
//    public List<User> getAllUsers(){
//        return userService.getAll();
//    }
//    @PostMapping
//   public void createUser(@RequestBody User user){
//        userService.saveEntry(user);
//   }
@Autowired
private userRepository userRepo;

   @PutMapping
    public ResponseEntity<?> updateUser(@RequestBody User user){
      Authentication authentication= SecurityContextHolder.getContext().getAuthentication();
      String userName = authentication.getName();
      // System.out.println("Logged in username = " + userName);

       User userInDb = userService.findByUserName(userName);
      // System.out.println("User from DB = " + userInDb);
                   userInDb.setUserName(user.getUserName());
            userInDb.setPassword(user.getPassword());
            userService.saveNewEntry(userInDb);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
   }

   @DeleteMapping
   public ResponseEntity<?> deleteUser(@RequestBody User user){
       Authentication authentication= SecurityContextHolder.getContext().getAuthentication();
      userRepo.deleteByUserName(authentication.getName());

       return new ResponseEntity<>(HttpStatus.NO_CONTENT);
   }
}