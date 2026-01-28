package com.project.enquete.core.enquete_platform.service;

import com.project.enquete.core.enquete_platform.dto.request.OptionDTO;
import com.project.enquete.core.enquete_platform.dto.request.PollDTO;
import com.project.enquete.core.enquete_platform.dto.request.VoteDTO;
import com.project.enquete.core.enquete_platform.model.Option;
import com.project.enquete.core.enquete_platform.model.Poll;
import com.project.enquete.core.enquete_platform.model.TimeUnit;
import com.project.enquete.core.enquete_platform.model.User;
import com.project.enquete.core.enquete_platform.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
@RequiredArgsConstructor
public class DemoUserEnvironmentService {

    private final PollService pollService;
    private final UserRepository userRepository;

    public User createTemporaryUser(){
        cleanupOldDemoUsers();

        String randomUserId = UUID.randomUUID().toString().substring(0, 5);
        User user = new User();
        user.setUsername("user " + randomUserId);
        user.setEmail("demo_" + randomUserId + "@test.com");
        user.setPassword("demo123");
        user.setDemoUser(true);

        userRepository.save(user);

        return user;
    }

    public Poll createSamplePoll() {
        OptionDTO option1 = new OptionDTO("Java", null);
        OptionDTO option2 = new OptionDTO("JavaScript", null);
        OptionDTO option3 = new OptionDTO("Python", null);

        PollDTO dto = new PollDTO(
                "Qual sua linguagem de programação favorita?",
                -1,
                TimeUnit.MINUTES,
                List.of(option1, option2, option3),
                "private"
        );
        return pollService.createDemoPoll(dto);
    }

    public void voteSamplePoll(Poll poll) {
        Option firstOption = poll.getOptions().get(0);

        VoteDTO voteDTO = new VoteDTO(firstOption.getId());

        pollService.addVote(voteDTO);
    }

    public void cleanupOldDemoUsers() {
        Instant deleteTime = Instant.now().minus(2, ChronoUnit.MINUTES);
        userRepository.deleteByDemoUserTrueAndCreatedAtBefore(deleteTime);
    }
}