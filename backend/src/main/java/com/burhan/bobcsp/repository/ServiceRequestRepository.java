package com.burhan.bobcsp.repository;

import com.burhan.bobcsp.entity.RequestStatus;
import com.burhan.bobcsp.entity.ServiceRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, Long> {
    Optional<ServiceRequest> findByReferenceCodeIgnoreCase(String referenceCode);
    List<ServiceRequest> findAllByOrderByCreatedAtDesc();
    List<ServiceRequest> findByStatusOrderByCreatedAtDesc(RequestStatus status);
    long countByStatus(RequestStatus status);
}
