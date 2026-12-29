package com.burhan.bobcsp.config;

import com.burhan.bobcsp.entity.BankingService;
import com.burhan.bobcsp.entity.Notice;
import com.burhan.bobcsp.entity.RequestStatus;
import com.burhan.bobcsp.entity.ServiceRequest;
import com.burhan.bobcsp.repository.BankingServiceRepository;
import com.burhan.bobcsp.repository.NoticeRepository;
import com.burhan.bobcsp.repository.ServiceRequestRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final BankingServiceRepository serviceRepository;
    private final NoticeRepository noticeRepository;
    private final ServiceRequestRepository requestRepository;

    public DataSeeder(BankingServiceRepository serviceRepository,
                      NoticeRepository noticeRepository,
                      ServiceRequestRepository requestRepository) {
        this.serviceRepository = serviceRepository;
        this.noticeRepository = noticeRepository;
        this.requestRepository = requestRepository;
    }

    @Override
    public void run(String... args) {
        if (serviceRepository.count() == 0) {
            List<BankingService> services = List.of(
                new BankingService(
                    "ACC_PMJDY",
                    "Zero-Balance Account Opening",
                    "Accounts & KYC",
                    "Open a new Bank of Baroda Savings or PMJDY account instantly with e-KYC.",
                    "Hassle-free biometric e-KYC account opening for individuals, students, and families with RuPay Debit Card eligibility and passbook support.",
                    "Same Day (15–20 mins)",
                    "Free Account Opening",
                    "Aadhaar Card, PAN Card (optional for basic account), Passport-size Photo, Active Mobile Number",
                    "UserPlus",
                    true,
                    1
                ),
                new BankingService(
                    "AEPS_CASH",
                    "Cash Withdrawal & Deposit (AEPS)",
                    "Cash & AEPS",
                    "Secure biometric cash withdrawal and deposit using only your Aadhaar number.",
                    "Withdraw or deposit cash from any Aadhaar-linked bank account safely with instant printed receipt and SMS alert.",
                    "Instant",
                    "As per Bank norms",
                    "Aadhaar Number, Linked Bank Name, Biometric Thumb Verification",
                    "Banknote",
                    true,
                    2
                ),
                new BankingService(
                    "BAL_MINI",
                    "Balance Enquiry & Mini Statement",
                    "Cash & AEPS",
                    "Check your live bank balance and last 10 transactions with instant slip.",
                    "Quickly verify account balance, government subsidy credits, pension deposits, or recent transactions via fingerprint authentication.",
                    "Instant",
                    "No Charge",
                    "Aadhaar Number or Account Number, Biometric Verification",
                    "Receipt",
                    false,
                    3
                ),
                new BankingService(
                    "DMT_TRANSFER",
                    "Domestic Money Transfer",
                    "Transfers & Bills",
                    "Send money to any bank account across India quickly and securely.",
                    "Fast NEFT/IMPS remittances to family, business partners, or suppliers across all major Indian banks with instant transaction confirmation.",
                    "Instant (IMPS / NEFT)",
                    "Minimal Bank Charge",
                    "Sender Mobile Number, Beneficiary Account Number, IFSC Code, Name",
                    "Send",
                    true,
                    4
                ),
                new BankingService(
                    "AADHAAR_SEED",
                    "Aadhaar Linking & DBT Seeding",
                    "Accounts & KYC",
                    "Link Aadhaar for LPG, PM-KISAN, scholarship, and direct benefit transfers.",
                    "Update or verify your NPCI/DBT Aadhaar seeding so government welfare payments and scholarships arrive directly in your Bank of Baroda account.",
                    "1–2 Working Days",
                    "Free Service",
                    "Original Aadhaar Card, BOB Passbook, Registered Mobile Number",
                    "Fingerprint",
                    true,
                    5
                ),
                new BankingService(
                    "KYC_UPDATE",
                    "Re-KYC & Mobile Number Update",
                    "Accounts & KYC",
                    "Keep your account active by updating KYC details and mobile alerts.",
                    "Complete pending Bank of Baroda Re-KYC, address verification, nomination registration, or mobile number linking assistance.",
                    "1–3 Working Days",
                    "Free Assistance",
                    "Aadhaar Card, PAN Card, Bank Passbook, Passport Photo",
                    "ShieldCheck",
                    false,
                    6
                ),
                new BankingService(
                    "PMJJBY_INS",
                    "PMJJBY Life Insurance",
                    "Insurance & Pension",
                    "Rs. 2 Lakh life cover at just Rs. 436 per year under Govt. of India scheme.",
                    "Pradhan Mantri Jeevan Jyoti Bima Yojana offers affordable renewable 1-year term life insurance protection for Bank of Baroda account holders aged 18–50.",
                    "Same Day Enrollment",
                    "Rs. 436 / year",
                    "BOB Savings Account, Aadhaar Card, Nominee Details",
                    "HeartHandshake",
                    true,
                    7
                ),
                new BankingService(
                    "PMSBY_INS",
                    "PMSBY Accident Insurance",
                    "Insurance & Pension",
                    "Rs. 2 Lakh accidental death & disability cover for just Rs. 20 per year.",
                    "Pradhan Mantri Suraksha Bima Yojana provides essential annual accidental insurance coverage for individuals aged 18–70 with auto-debit convenience.",
                    "Same Day Enrollment",
                    "Rs. 20 / year",
                    "BOB Savings Account, Aadhaar Card, Nominee Name & Age",
                    "Shield",
                    false,
                    8
                ),
                new BankingService(
                    "APY_PENSION",
                    "Atal Pension Yojana (APY)",
                    "Insurance & Pension",
                    "Guaranteed monthly pension of Rs. 1,000 to Rs. 5,000 after age 60.",
                    "Secure your retirement with a government-backed pension plan tailored for citizens aged 18–40 with flexible monthly auto-debit options.",
                    "Same Day Enrollment",
                    "As per chosen pension tier",
                    "BOB Savings Account, Aadhaar Card, Mobile Number, Nominee Details",
                    "Landmark",
                    true,
                    9
                ),
                new BankingService(
                    "FD_RD_HELP",
                    "Fixed & Recurring Deposits (FD/RD)",
                    "Insurance & Pension",
                    "Guidance and enrollment support for safe Bank of Baroda FD & RD plans.",
                    "Start disciplined monthly savings with Recurring Deposits or grow lump-sum funds securely with competitive Bank of Baroda Fixed Deposit rates.",
                    "Same Day Guidance",
                    "Zero Commission",
                    "BOB Account Number, Aadhaar/PAN Card, Desired Tenure & Amount",
                    "PiggyBank",
                    false,
                    10
                ),
                new BankingService(
                    "BILL_PAY",
                    "Electricity & Utility Bill Payments",
                    "Transfers & Bills",
                    "Pay electricity, water, gas, mobile recharge, and FASTag bills instantly.",
                    "Skip long queues with BBPS-powered bill payments and immediate digital + printed payment confirmations.",
                    "Instant",
                    "Standard BBPS Fee",
                    "Consumer Number / Bill ID, Registered Mobile Number",
                    "Zap",
                    false,
                    11
                ),
                new BankingService(
                    "PASSBOOK_RUPAY",
                    "Passbook Print & RuPay Card Help",
                    "Accounts & KYC",
                    "Passbook update assistance, cheque book & RuPay card request support.",
                    "Get help tracking passbook entries, applying for a new/replacement RuPay ATM card, or raising basic account service requests smoothly.",
                    "15 mins / As per Bank",
                    "Minimal / Bank Norm",
                    "BOB Passbook, Aadhaar Card, Registered Mobile Number",
                    "CreditCard",
                    false,
                    12
                )
            );
            serviceRepository.saveAll(services);
            log.info("Seeded {} Bank of Baroda CSP services.", services.size());
        }

        if (noticeRepository.count() == 0) {
            List<Notice> notices = List.of(
                new Notice(
                    "Aadhaar DBT & Re-KYC Assistance Camp",
                    "Bring your Aadhaar Card, Passbook, and active mobile number Monday to Saturday (9:30 AM – 6:30 PM) for fast e-KYC and PM-KISAN seeding support.",
                    "CAMP"
                ),
                new Notice(
                    "PMJJBY & PMSBY Annual Renewal Reminder",
                    "Ensure sufficient balance in your Bank of Baroda savings account for uninterrupted Rs. 2 Lakh life & accident insurance coverage.",
                    "IMPORTANT"
                ),
                new Notice(
                    "Zero-Fee Instant Balance & Mini Statement",
                    "Verify pension, scholarship, and subsidy credits anytime using biometric AEPS authentication right at our CSP counter.",
                    "UPDATE"
                )
            );
            noticeRepository.saveAll(notices);
            log.info("Seeded {} notices.", notices.size());
        }

        if (requestRepository.count() == 0) {
            ServiceRequest demo1 = new ServiceRequest();
            demo1.setReferenceCode("BOB-CSP-2026-1001");
            demo1.setCustomerName("Imran Hossain");
            demo1.setPhoneNumber("9832012345");
            demo1.setVillageOrArea("Station Road");
            demo1.setServiceTitle("Zero-Balance Account Opening");
            demo1.setPreferredDate("2026-12-30");
            demo1.setPreferredSlot("10:00 AM – 12:00 PM");
            demo1.setMessage("Need to open a new savings account with Aadhaar e-KYC.");
            demo1.setStatus(RequestStatus.READY);
            demo1.setAdminRemarks("Documents verified. Please visit with original Aadhaar & phone.");

            ServiceRequest demo2 = new ServiceRequest();
            demo2.setReferenceCode("BOB-CSP-2026-1002");
            demo2.setCustomerName("Rima Das");
            demo2.setPhoneNumber("9733098765");
            demo2.setVillageOrArea("College Para");
            demo2.setServiceTitle("Aadhaar Linking & DBT Seeding");
            demo2.setPreferredDate("2026-12-30");
            demo2.setPreferredSlot("02:00 PM – 04:00 PM");
            demo2.setMessage("Scholarship DBT seeding check required.");
            demo2.setStatus(RequestStatus.COMPLETED);
            demo2.setAdminRemarks("NPCI seeding submitted successfully.");

            requestRepository.saveAll(List.of(demo1, demo2));
            log.info("Seeded 2 demo service requests.");
        }
    }
}
