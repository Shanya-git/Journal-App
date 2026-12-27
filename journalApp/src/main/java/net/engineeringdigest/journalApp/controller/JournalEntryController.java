//package net.engineeringdigest.journalApp.controller;
//
//import net.engineeringdigest.journalApp.entity.JournalEntry;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.ArrayList;
//import java.util.HashMap;
//import java.util.List;
//import java.util.Map;
//
//@RestController//all method inside the controller class should be public so that they can be acccessed and invoked by the spring framework or external http request
//@RequestMapping("/_journal")//iss puri class pe mapping kr dega
//public class JournalEntryController {
//
//    private Map<Long, JournalEntry> journalEntries=new HashMap<>();
//
//     @GetMapping("/abc")
//       public List<JournalEntry> getAll(){
//          return new ArrayList<>(journalEntries.values());
//       }
//
//       @PostMapping
//       public boolean createEntry(@RequestBody JournalEntry myEntry){
//            journalEntries.put(myEntry.getId(),myEntry);
//            return true;
//       }
//    @GetMapping("/id/{myid}")
//    public JournalEntry getJournalEntryByID(@PathVariable Long myid){
//        return journalEntries.get(myid);
//    }
//    @DeleteMapping("/id/{myid}")
//    public JournalEntry deleteJournalEntryByID(@PathVariable Long myid){
//        return journalEntries.remove(myid);
//    }
//    @PutMapping("/id/{id}")
//    public JournalEntry updateJournalEntryById(@PathVariable Long id,@RequestBody JournalEntry myEntry){
//         return journalEntries.put(id,myEntry);
//
//    }
//}
