package com.project.enquete.core.enquete_platform.dto.response;

import com.project.enquete.core.enquete_platform.model.User;

import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record PollResponseDTO(
        UUID id,
        String question,
        Instant createdAt,
        Instant expiresAt,
        String timeLeft,
        List<OptionResponseDTO> options,
        int totalVotes,
        String createdBy,
        String visibility,
        UUID userId,
        Long userVoteOptionId,
        boolean userAlreadyVoted,
        boolean isExpired,
        List<Long> winnerOptionIds
        ) {

    public PollResponseDTO{
        totalVotes = options.stream().mapToInt(OptionResponseDTO::votes).sum();
    }

}
