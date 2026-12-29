package com.burhan.bobcsp.repository;

import com.burhan.bobcsp.entity.BankingService;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BankingServiceRepository extends JpaRepository<BankingService, Long> {
    List<BankingService> findByActiveTrueOrderByDisplayOrderAscIdAsc();
    List<BankingService> findByActiveTrueAndCategoryIgnoreCaseOrderByDisplayOrderAscIdAsc(String category);
}
