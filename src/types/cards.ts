export interface CardRecord {
  id: string;
  fullName: string;
  jobTitle: string | null;
  companyName: string | null;
  email: string | null;
  phone: string | null;
  website: string | null;
  address: string | null;
  notes: string | null;
  tags: string[];
  colorTheme: string | null;
  createdAt: string;
  updatedAt: string;
  images: string[];
}

export interface CardListResponse {
  cards: CardRecord[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  companies: { name: string | null; count: number }[];
}
