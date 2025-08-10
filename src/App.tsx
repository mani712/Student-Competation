import React, { useState } from 'react';
import { AlertCircle, CheckCircle, User, MapPin, Phone, Mail, GraduationCap, Settings } from 'lucide-react';
import RegistrationReceipt from './components/RegistrationReceipt';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import { AdminUser } from './types/Student';
import { saveAdminSession, getAdminSession, clearAdminSession } from './utils/auth';
import { addStudentRegistration } from './utils/mockData';

interface FormData {
  name: string;
  fatherName: string;
  motherName: string;
  category: string;
  gender: string;
  handicapStatus: string;
  handicapDetails: string;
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
}

interface FormErrors {
  [key: string]: string;
}

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir',
  'Ladakh', 'Puducherry', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Lakshadweep', 'Andaman and Nicobar Islands'
];

const DISTRICTS = [
  'Agra', 'Ahmedabad', 'Allahabad', 'Amritsar', 'Aurangabad', 'Bangalore', 'Bareilly',
  'Belgaum', 'Bhiwandi', 'Bhopal', 'Bhubaneswar', 'Bikaner', 'Chandigarh', 'Chennai',
  'Coimbatore', 'Delhi', 'Dhanbad', 'Durg', 'Faridabad', 'Firozabad', 'Ghaziabad',
  'Gurgaon', 'Guwahati', 'Gwalior', 'Hyderabad', 'Indore', 'Jabalpur', 'Jaipur',
  'Jalandhar', 'Jammu', 'Jamnagar', 'Jamshedpur', 'Jodhpur', 'Kanpur', 'Kochi',
  'Kolkata', 'Kota', 'Lucknow', 'Ludhiana', 'Madurai', 'Mangalore', 'Meerut',
  'Mumbai', 'Mysore', 'Nagpur', 'Nashik', 'Navi Mumbai', 'Noida', 'Patna',
  'Pune', 'Raipur', 'Rajkot', 'Ranchi', 'Salem', 'Surat', 'Thane', 'Thiruvananthapuram',
  'Tiruchirappalli', 'Udaipur', 'Vadodara', 'Varanasi', 'Vijayawada', 'Visakhapatnam'
];

function App() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    fatherName: '',
    motherName: '',
    category: '',
    gender: '',
    handicapStatus: '',
    handicapDetails: '',
    interestedForApplication: '',
    examLanguage: '',
    address: '',
    district: '',
    pincode: '',
    state: '',
    aadharNumber: '',
    mobileNumber: '',
    emailId: '',
    qualification: '',
    schoolCollegeName: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(null);

  // Check for existing admin session on component mount
  React.useEffect(() => {
    const adminSession = getAdminSession();
    if (adminSession) {
      setCurrentAdmin(adminSession);
      setShowAdminPanel(true);
    }
  }, []);

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'name':
      case 'fatherName':
      case 'motherName':
      case 'schoolCollegeName':
        return value.trim().length < 2 ? 'This field must be at least 2 characters long' : '';
      
      case 'aadharNumber':
        return !/^\d{12}$/.test(value.replace(/\s/g, '')) ? 'Aadhar number must be exactly 12 digits' : '';
      
      case 'mobileNumber':
        return !/^[6-9]\d{9}$/.test(value) ? 'Mobile number must be 10 digits starting with 6-9' : '';
      
      case 'emailId':
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Please enter a valid email address' : '';
      
      case 'pincode':
        return !/^\d{6}$/.test(value) ? 'Pincode must be exactly 6 digits' : '';
      
      case 'address':
        return value.trim().length < 10 ? 'Address must be at least 10 characters long' : '';
      
      case 'category':
      case 'gender':
      case 'handicapStatus':
      case 'interestedForApplication':
      case 'district':
      case 'state':
      case 'qualification':
        return !value ? 'Please select an option' : '';
      
      case 'examLanguage':
        return !value ? 'Please select an exam language' : '';
      
      case 'handicapDetails':
        return formData.handicapStatus === 'Yes' && !value.trim() ? 'Please provide handicap details' : '';
      
      default:
        return '';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Format Aadhar number with spaces
    let formattedValue = value;
    if (name === 'aadharNumber') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3').substr(0, 14);
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: formattedValue
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key as keyof FormData]);
      if (error) {
        newErrors[key] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('=== STUDENT REGISTRATION FORM DATA ===');
      console.log('Personal Information:', {
        name: formData.name,
        fatherName: formData.fatherName,
        motherName: formData.motherName,
        category: formData.category,
        gender: formData.gender,
        handicapStatus: formData.handicapStatus,
        handicapDetails: formData.handicapDetails || 'N/A'
      });
      
      console.log('Application Details:', {
        interestedForApplication: formData.interestedForApplication,
        examLanguage: formData.examLanguage,
        qualification: formData.qualification,
        schoolCollegeName: formData.schoolCollegeName
      });
      
      console.log('Contact Information:', {
        address: formData.address,
        district: formData.district,
        state: formData.state,
        pincode: formData.pincode,
        mobileNumber: formData.mobileNumber,
        emailId: formData.emailId,
        aadharNumber: formData.aadharNumber
      });
      
      setIsSubmitted(true);
      
      // Generate receipt data
      const currentDate = new Date();
      const registrationNumber = `NEB${currentDate.getFullYear()}${String(currentDate.getMonth() + 1).padStart(2, '0')}${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`;
      const transactionId = `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`;
      
      const receipt = {
        registrationNumber,
        registrationDate: currentDate.toLocaleDateString('en-IN', { 
          day: '2-digit', 
          month: '2-digit', 
          year: 'numeric' 
        }),
        registrationTime: currentDate.toLocaleTimeString('en-IN', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: true 
        }),
        candidateName: formData.name,
        fatherName: formData.fatherName,
        address: formData.address,
        district: formData.district,
        state: formData.state,
        pincode: formData.pincode,
        mobileNumber: formData.mobileNumber,
        amountPaid: '1,500.00',
        transactionId,
        paymentDate: currentDate.toLocaleDateString('en-IN', { 
          day: '2-digit', 
          month: '2-digit', 
          year: 'numeric' 
        }),
        paymentTime: currentDate.toLocaleTimeString('en-IN', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: true 
        })
      };
      
      setReceiptData(receipt);
      
      // Save student data to localStorage for admin panel
      const studentData = {
        id: Date.now().toString(),
        registrationNumber: receipt.registrationNumber,
        registrationDate: receipt.registrationDate,
        registrationTime: receipt.registrationTime,
        name: formData.name,
        fatherName: formData.fatherName,
        motherName: formData.motherName,
        category: formData.category,
        gender: formData.gender,
        handicapStatus: formData.handicapStatus,
        handicapDetails: formData.handicapDetails,
        interestedForApplication: formData.interestedForApplication,
        examLanguage: formData.examLanguage,
        address: formData.address,
        district: formData.district,
        pincode: formData.pincode,
        state: formData.state,
        aadharNumber: formData.aadharNumber,
        mobileNumber: formData.mobileNumber,
        emailId: formData.emailId,
        qualification: formData.qualification,
        schoolCollegeName: formData.schoolCollegeName,
        paymentStatus: 'Successful' as const,
        amountPaid: receipt.amountPaid,
        transactionId: receipt.transactionId,
        paymentDate: receipt.paymentDate,
        paymentTime: receipt.paymentTime
      };
      
      addStudentRegistration(studentData);
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      fatherName: '',
      motherName: '',
      category: '',
      gender: '',
      handicapStatus: '',
      handicapDetails: '',
      interestedForApplication: '',
      examLanguage: '',
      address: '',
      district: '',
      pincode: '',
      state: '',
      aadharNumber: '',
      mobileNumber: '',
      emailId: '',
      qualification: '',
      schoolCollegeName: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  const handleViewReceipt = () => {
    setShowReceipt(true);
  };

  const handleCloseReceipt = () => {
    setShowReceipt(false);
  };

  const handleAdminLogin = (admin: AdminUser) => {
    setCurrentAdmin(admin);
    setShowAdminPanel(true);
    saveAdminSession(admin);
  };

  const handleAdminLogout = () => {
    setCurrentAdmin(null);
    setShowAdminPanel(false);
    clearAdminSession();
  };

  const toggleAdminPanel = () => {
    if (currentAdmin) {
      setShowAdminPanel(!showAdminPanel);
    } else {
      setShowAdminPanel(true);
    }
  };

  // Show admin panel if logged in
  if (showAdminPanel && currentAdmin) {
    return <AdminDashboard admin={currentAdmin} onLogout={handleAdminLogout} />;
  }

  // Show admin login if panel is requested but not logged in
  if (showAdminPanel && !currentAdmin) {
    return <AdminLogin onLogin={handleAdminLogin} />;
  }

  const renderError = (fieldName: string) => {
    if (errors[fieldName]) {
      return (
        <div className="flex items-center gap-1 text-red-600 text-sm mt-1">
          <AlertCircle size={14} />
          <span>{errors[fieldName]}</span>
        </div>
      );
    }
    return null;
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Registration Successful!</h2>
          <p className="text-gray-600 mb-6">
            Your application has been submitted successfully. Please check the console for the submitted data.
          </p>
          <div className="space-y-4">
            <button
              onClick={handleViewReceipt}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 mb-3"
            >
              View Registration Receipt
            </button>
            <button
              onClick={resetForm}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              Submit Another Application
            </button>
            <button
              onClick={toggleAdminPanel}
              className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <Settings className="w-4 h-4" />
              Admin Panel
            </button>
          </div>
        </div>
        
        {/* Registration Receipt Modal */}
        {showReceipt && receiptData && (
          <RegistrationReceipt 
            receiptData={receiptData} 
            onClose={handleCloseReceipt}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Admin Panel Access Button */}
        <div className="flex justify-end mb-4">
          <button
            onClick={toggleAdminPanel}
            className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 text-sm"
          >
            <Settings className="w-4 h-4" />
            Admin Panel
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-6">
            <h1 className="text-3xl font-bold text-white mb-2">Student Competition Registration</h1>
            <p className="text-blue-100">Please fill in all required information accurately</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            {/* Personal Information Section */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-6">
                <User className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-semibold text-gray-900">Personal Information</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.name ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {renderError('name')}
                </div>

                <div>
                  <label htmlFor="fatherName" className="block text-sm font-medium text-gray-700 mb-2">
                    Father's Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fatherName"
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.fatherName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter father's name"
                  />
                  {renderError('fatherName')}
                </div>

                <div>
                  <label htmlFor="motherName" className="block text-sm font-medium text-gray-700 mb-2">
                    Mother's Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="motherName"
                    name="motherName"
                    value={formData.motherName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.motherName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter mother's name"
                  />
                  {renderError('motherName')}
                </div>

                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.category ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Category</option>
                    <option value="General">General</option>
                    <option value="OBC">OBC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="EWS">EWS</option>
                  </select>
                  {renderError('category')}
                </div>

                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.gender ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {renderError('gender')}
                </div>

                <div>
                  <label htmlFor="handicapStatus" className="block text-sm font-medium text-gray-700 mb-2">
                    Handicap Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="handicapStatus"
                    name="handicapStatus"
                    value={formData.handicapStatus}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.handicapStatus ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Status</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                  {renderError('handicapStatus')}
                </div>
              </div>

              {formData.handicapStatus === 'Yes' && (
                <div className="mt-6">
                  <label htmlFor="handicapDetails" className="block text-sm font-medium text-gray-700 mb-2">
                    Handicap Details <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="handicapDetails"
                    name="handicapDetails"
                    value={formData.handicapDetails}
                    onChange={handleInputChange}
                    rows={3}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.handicapDetails ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Please provide details about your handicap"
                  />
                  {renderError('handicapDetails')}
                </div>
              )}
            </div>

            {/* Application Details Section */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-semibold text-gray-900">Application Details</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="interestedForApplication" className="block text-sm font-medium text-gray-700 mb-2">
                    Interested for Application <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="interestedForApplication"
                    name="interestedForApplication"
                    value={formData.interestedForApplication}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.interestedForApplication ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Interest</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                    <option value="Maybe">Maybe</option>
                  </select>
                  {renderError('interestedForApplication')}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Exam Language <span className="text-red-500">*</span>
                  </label>
                  <div className="space-y-2">
                    {['English', 'Hindi', 'Regional Language'].map(lang => (
                      <label key={lang} className="flex items-center">
                        <input
                          type="radio"
                          name="examLanguage"
                          value={lang}
                          checked={formData.examLanguage === lang}
                          onChange={handleInputChange}
                          className="mr-2 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{lang}</span>
                      </label>
                    ))}
                  </div>
                  {renderError('examLanguage')}
                </div>

                <div>
                  <label htmlFor="qualification" className="block text-sm font-medium text-gray-700 mb-2">
                    Qualification <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="qualification"
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.qualification ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Qualification</option>
                    <option value="10th">10th</option>
                    <option value="12th">12th</option>
                    <option value="Graduate">Graduate</option>
                    <option value="Post Graduate">Post Graduate</option>
                    <option value="Other">Other</option>
                  </select>
                  {renderError('qualification')}
                </div>

                <div>
                  <label htmlFor="schoolCollegeName" className="block text-sm font-medium text-gray-700 mb-2">
                    School/College Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="schoolCollegeName"
                    name="schoolCollegeName"
                    value={formData.schoolCollegeName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.schoolCollegeName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter school/college name"
                  />
                  {renderError('schoolCollegeName')}
                </div>
              </div>
            </div>

            {/* Contact Information Section */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-6">
                <MapPin className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-semibold text-gray-900">Contact Information</h2>
              </div>
              
              <div className="grid grid-cols-1 gap-6 mb-6">
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows={4}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.address ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your complete address"
                  />
                  {renderError('address')}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <div>
                  <label htmlFor="district" className="block text-sm font-medium text-gray-700 mb-2">
                    District <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="district"
                    name="district"
                    value={formData.district}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.district ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select District</option>
                    {DISTRICTS.map(district => (
                      <option key={district} value={district}>{district}</option>
                    ))}
                  </select>
                  {renderError('district')}
                </div>

                <div>
                  <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                    State <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.state ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                  {renderError('state')}
                </div>

                <div>
                  <label htmlFor="pincode" className="block text-sm font-medium text-gray-700 mb-2">
                    Pincode <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    id="pincode"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.pincode ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="123456"
                    maxLength={6}
                  />
                  {renderError('pincode')}
                </div>

                <div>
                  <label htmlFor="aadharNumber" className="block text-sm font-medium text-gray-700 mb-2">
                    Aadhar Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="aadharNumber"
                    name="aadharNumber"
                    value={formData.aadharNumber}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.aadharNumber ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="1234 5678 9012"
                    maxLength={14}
                  />
                  {renderError('aadharNumber')}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="mobileNumber" className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="w-4 h-4 inline mr-1" />
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="mobileNumber"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.mobileNumber ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="9876543210"
                    maxLength={10}
                  />
                  {renderError('mobileNumber')}
                </div>

                <div>
                  <label htmlFor="emailId" className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="w-4 h-4 inline mr-1" />
                    Email ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="emailId"
                    name="emailId"
                    value={formData.emailId}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.emailId ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="example@email.com"
                  />
                  {renderError('emailId')}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-8 py-4 rounded-lg font-semibold text-white transition-all duration-200 ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 hover:scale-105 shadow-lg hover:shadow-xl'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Submitting...
                  </div>
                ) : (
                  'Submit Registration'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      
      {/* Registration Receipt Modal */}
      {showReceipt && receiptData && (
        <RegistrationReceipt 
          receiptData={receiptData} 
          onClose={handleCloseReceipt}
        />
      )}
    </div>
  );
}

export default App;