export interface Student {
  id: string;
  registrationNumber: string;
  registrationDate: string;
  registrationTime: string;
  name: string;
  fatherName: string;
  motherName: string;
  category: string;
  gender: string;
  handicapStatus: string;
  handicapDetails?: string;
  interestedForApplication: string;
  examLanguage: string;
  address: string;
  district: string;
  pincode: string;
  state: string;
  aadharNumber: string;
  mobileNumber: string;
  emailId: string;
  qualification: string;
  schoolCollegeName: string;
  paymentStatus: 'Successful' | 'Pending' | 'Failed';
  amountPaid: string;
  transactionId: string;
  paymentDate: string;
  paymentTime: string;
}

export interface AdminUser {
  username: string;
  password: string;
  role: 'admin' | 'super_admin';
}

export interface FilterOptions {
  category?: string;
  gender?: string;
  state?: string;
  qualification?: string;
  paymentStatus?: string;
  dateFrom?: string;
  dateTo?: string;
  searchTerm?: string;
}