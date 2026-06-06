export interface PropertyDetails {
  price?: number;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
  location?: string;
}

export interface Property {
  id: string;
  databaseId?: number;
  title: string;
  content?: string;
  featuredImage?: {
    node: {
      localFile: {
        childImageSharp: {
          fluid: {
            src: string;
          };
        };
      };
    };
  };
}

export interface Enquiry {
  id: number;
  name: string;
  email: string;
  phone: string;
  propertyId: string;
  message: string;
  status: 'pending' | 'processed' | 'failed';
  createdAt: string;
}

export interface EnquiryFormData {
  name: string;
  email: string;
  phone: string;
  propertyId: string;
  message: string;
}

export interface EnquiryResponse {
  success: boolean;
  message?: string;
  data?: {
    id: number;
    status: string;
    createdAt: string;
  };
  error?: string;
}

export interface EnquiriesResponse {
  success: boolean;
  data: Enquiry[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface EnquiryFilters {
  status?: string;
  propertyId?: string;
  page?: number;
  limit?: number;
}