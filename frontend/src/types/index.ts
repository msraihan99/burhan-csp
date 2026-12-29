export type RequestStatus = 'PENDING' | 'IN_REVIEW' | 'READY' | 'COMPLETED' | 'CANCELLED';

export interface BankingService {
  id: number;
  code: string;
  title: string;
  category: string;
  shortDescription: string;
  detailedDescription?: string;
  processingTime?: string;
  feeInfo?: string;
  requiredDocuments?: string;
  iconName?: string;
  featured: boolean;
  active: boolean;
  displayOrder: number;
}

export interface Notice {
  id: number;
  title: string;
  content: string;
  badge: string;
  active: boolean;
  createdAt: string;
}

export interface CspStats {
  totalServices: number;
  totalRequests: number;
  completedRequests: number;
  pendingRequests: number;
  activeNotices: number;
}

export interface CreateServiceRequestPayload {
  customerName: string;
  phoneNumber: string;
  email?: string;
  villageOrArea?: string;
  serviceId?: number | null;
  serviceTitle?: string;
  preferredDate?: string;
  preferredSlot?: string;
  message?: string;
}

export interface ServiceRequestItem {
  id: number;
  referenceCode: string;
  customerName: string;
  phoneNumber: string;
  email?: string | null;
  villageOrArea?: string | null;
  serviceId?: number | null;
  serviceTitle: string;
  preferredDate?: string | null;
  preferredSlot?: string | null;
  message?: string | null;
  status: RequestStatus;
  adminRemarks?: string | null;
  createdAt: string;
  updatedAt: string;
}
