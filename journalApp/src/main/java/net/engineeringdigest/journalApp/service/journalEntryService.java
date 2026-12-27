package net.engineeringdigest.journalApp.service;

import net.engineeringdigest.journalApp.entity.JournalEntry;
import net.engineeringdigest.journalApp.entity.User;
import net.engineeringdigest.journalApp.repository.journalEntryRepo;
import org.bson.types.ObjectId;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.logging.Logger;

@Component
public class journalEntryService {

    @Autowired
    private journalEntryRepo journalEntryRepository;

    @Autowired
    private UserEntryService userService;




    @Transactional //it runs all the code line make it transaction otherwise rollback
    public  void saveEntry(JournalEntry journalEntry, String  userName){
        try{
            User user = userService.findByUserName(userName);
            journalEntry.setDate(LocalDateTime.now());
            JournalEntry saved = journalEntryRepository.save(journalEntry);
            user.getJournalEntries().add(saved);
            userService.saveUser(user);
        }catch(Exception e){

            throw new RuntimeException("An error occured while saving your entry.",e);
        }
    }

    public  void saveEntry(JournalEntry journalEntry){

        journalEntryRepository.save(journalEntry);
    }

    public List<JournalEntry> getAll(){
        return journalEntryRepository.findAll();
    }

    public Optional<JournalEntry> findById(ObjectId id){
        return journalEntryRepository.findById(id);
    }
   @Transactional
    public boolean deleteBYId(ObjectId id, String userName){
       boolean removed = false;
        try {
           User user = userService.findByUserName(userName);
           removed = user.getJournalEntries().removeIf(x -> x.getId().equals(id));
           if (removed) {
               userService.saveUser(user);
               journalEntryRepository.deleteById(id);
           }
       } catch (Exception e) {
           System.out.println(e);
           throw new RuntimeException("An error occured while deleting this entry.",e);
       }
        return removed;
    }
//    public List<JournalEntry> findByUserName(String userName){
//
//    }
}
