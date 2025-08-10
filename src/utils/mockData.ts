import { Student, AdminUser } from '../types/Student';

// Mock admin users
export const adminUsers: AdminUser[] = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'superadmin', password: 'super123', role: 'super_admin' }
];

// Mock student data
export const mockStudents: Student[] = [
  {
    id: '1',
    registrationNumber: 'NEB202401001',
    registrationDate: '15/01/2024',
    registrationTime: '10:30 AM',
    name: 'Rahul Kumar Singh',
    fatherName: 'Rajesh Kumar Singh',
    motherName: 'Sunita Singh',
    category: 'General',
    gender: 'Male',
    handicapStatus: 'No',
    interestedForApplication: 'Yes',
    examLanguage: 'English',
    address: '123 MG Road, Civil Lines',
    district: 'Delhi',
    pincode: '110001',
    state: 'Delhi',
    aadharNumber: '1234 5678 9012',
    mobileNumber: '9876543210',
    emailId: 'rahul.singh@email.com',
    qualification: 'Graduate',
    schoolCollegeName: 'Delhi University',
    paymentStatus: 'Successful',
    amountPaid: '1,500.00',
    transactionId: 'TXN1705312200001',
    paymentDate: '15/01/2024',
    paymentTime: '10:25 AM'
  },
  {
    id: '2',
    registrationNumber: 'NEB202401002',
    registrationDate: '16/01/2024',
    registrationTime: '02:15 PM',
    name: 'Priya Sharma',
    fatherName: 'Suresh Sharma',
    motherName: 'Meera Sharma',
    category: 'OBC',
    gender: 'Female',
    handicapStatus: 'No',
    interestedForApplication: 'Yes',
    examLanguage: 'Hindi',
    address: '456 Park Street, Sector 12',
    district: 'Gurgaon',
    pincode: '122001',
    state: 'Haryana',
    aadharNumber: '2345 6789 0123',
    mobileNumber: '9765432109',
    emailId: 'priya.sharma@email.com',
    qualification: '12th',
    schoolCollegeName: 'DAV Public School',
    paymentStatus: 'Successful',
    amountPaid: '1,500.00',
    transactionId: 'TXN1705398600002',
    paymentDate: '16/01/2024',
    paymentTime: '02:10 PM'
  },
  {
    id: '3',
    registrationNumber: 'NEB202401003',
    registrationDate: '17/01/2024',
    registrationTime: '11:45 AM',
    name: 'Amit Patel',
    fatherName: 'Kiran Patel',
    motherName: 'Nisha Patel',
    category: 'General',
    gender: 'Male',
    handicapStatus: 'Yes',
    handicapDetails: 'Visual impairment - 40%',
    interestedForApplication: 'Yes',
    examLanguage: 'English',
    address: '789 Gandhi Nagar, Block A',
    district: 'Ahmedabad',
    pincode: '380001',
    state: 'Gujarat',
    aadharNumber: '3456 7890 1234',
    mobileNumber: '9654321098',
    emailId: 'amit.patel@email.com',
    qualification: 'Post Graduate',
    schoolCollegeName: 'Gujarat University',
    paymentStatus: 'Successful',
    amountPaid: '1,500.00',
    transactionId: 'TXN1705485000003',
    paymentDate: '17/01/2024',
    paymentTime: '11:40 AM'
  },
  {
    id: '4',
    registrationNumber: 'NEB202401004',
    registrationDate: '18/01/2024',
    registrationTime: '09:20 AM',
    name: 'Sneha Reddy',
    fatherName: 'Venkat Reddy',
    motherName: 'Lakshmi Reddy',
    category: 'SC',
    gender: 'Female',
    handicapStatus: 'No',
    interestedForApplication: 'Maybe',
    examLanguage: 'Regional Language',
    address: '321 Jubilee Hills, Road No. 45',
    district: 'Hyderabad',
    pincode: '500033',
    state: 'Telangana',
    aadharNumber: '4567 8901 2345',
    mobileNumber: '9543210987',
    emailId: 'sneha.reddy@email.com',
    qualification: 'Graduate',
    schoolCollegeName: 'Osmania University',
    paymentStatus: 'Pending',
    amountPaid: '0.00',
    transactionId: '',
    paymentDate: '',
    paymentTime: ''
  },
  {
    id: '5',
    registrationNumber: 'NEB202401005',
    registrationDate: '19/01/2024',
    registrationTime: '03:30 PM',
    name: 'Arjun Gupta',
    fatherName: 'Mohan Gupta',
    motherName: 'Sita Gupta',
    category: 'EWS',
    gender: 'Male',
    handicapStatus: 'No',
    interestedForApplication: 'Yes',
    examLanguage: 'English',
    address: '654 Lajpat Nagar, Main Market',
    district: 'Delhi',
    pincode: '110024',
    state: 'Delhi',
    aadharNumber: '5678 9012 3456',
    mobileNumber: '9432109876',
    emailId: 'arjun.gupta@email.com',
    qualification: '10th',
    schoolCollegeName: 'Kendriya Vidyalaya',
    paymentStatus: 'Failed',
    amountPaid: '0.00',
    transactionId: 'TXN1705658200005',
    paymentDate: '19/01/2024',
    paymentTime: '03:25 PM'
  },
  {
    id: '6',
    registrationNumber: 'NEB202401006',
    registrationDate: '20/01/2024',
    registrationTime: '01:15 PM',
    name: 'Kavya Nair',
    fatherName: 'Ravi Nair',
    motherName: 'Priya Nair',
    category: 'General',
    gender: 'Female',
    handicapStatus: 'No',
    interestedForApplication: 'Yes',
    examLanguage: 'English',
    address: '987 Marine Drive, Fort Area',
    district: 'Mumbai',
    pincode: '400001',
    state: 'Maharashtra',
    aadharNumber: '6789 0123 4567',
    mobileNumber: '9321098765',
    emailId: 'kavya.nair@email.com',
    qualification: 'Graduate',
    schoolCollegeName: 'Mumbai University',
    paymentStatus: 'Successful',
    amountPaid: '1,500.00',
    transactionId: 'TXN1705744500006',
    paymentDate: '20/01/2024',
    paymentTime: '01:10 PM'
  }
];

// Function to get all students (simulating API call)
export const getAllStudents = (): Promise<Student[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Get students from localStorage if available, otherwise use mock data
      const storedStudents = localStorage.getItem('registeredStudents');
      if (storedStudents) {
        try {
          const parsed = JSON.parse(storedStudents);
          resolve([...mockStudents, ...parsed]);
        } catch (error) {
          resolve(mockStudents);
        }
      } else {
        resolve(mockStudents);
      }
    }, 500);
  });
};

// Function to add a new student registration
export const addStudentRegistration = (student: Student): void => {
  const storedStudents = localStorage.getItem('registeredStudents');
  let students: Student[] = [];
  
  if (storedStudents) {
    try {
      students = JSON.parse(storedStudents);
    } catch (error) {
      students = [];
    }
  }
  
  students.push(student);
  localStorage.setItem('registeredStudents', JSON.stringify(students));
};

// Function to authenticate admin
export const authenticateAdmin = (username: string, password: string): AdminUser | null => {
  return adminUsers.find(user => user.username === username && user.password === password) || null;
};