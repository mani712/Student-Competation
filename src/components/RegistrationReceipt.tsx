import React from 'react';
import { Calendar, Clock, User, MapPin, Phone, CreditCard, FileText, Printer } from 'lucide-react';

interface ReceiptData {
  registrationNumber: string;
  registrationDate: string;
  registrationTime: string;
  candidateName: string;
  fatherName: string;
  address: string;
  district: string;
  state: string;
  pincode: string;
  mobileNumber: string;
  amountPaid: string;
  transactionId: string;
  paymentDate: string;
  paymentTime: string;
}

interface RegistrationReceiptProps {
  receiptData: ReceiptData;
  onClose: () => void;
}

const RegistrationReceipt: React.FC<RegistrationReceiptProps> = ({ receiptData, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Action Buttons - Hidden in print */}
        <div className="flex justify-end gap-3 p-4 border-b print:hidden">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Printer size={16} />
            Print Receipt
          </button>
          <button
            onClick={onClose}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>

        {/* Receipt Content */}
        <div className="p-8 print:p-6" id="receipt-content">
          {/* Header Section */}
          <div className="border-b-2 border-blue-600 pb-6 mb-8">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">National Education Board</h1>
                    <p className="text-sm text-gray-600">Student Competition Authority</p>
                  </div>
                </div>
                <h2 className="text-xl font-semibold text-blue-700 mt-4">
                  REGISTRATION CONFIRMATION RECEIPT
                </h2>
              </div>
              
              {/* Candidate Photo Placeholder */}
              <div className="w-24 h-32 border-2 border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 ml-6">
                <div className="text-center">
                  <User className="w-8 h-8 text-gray-400 mx-auto mb-1" />
                  <span className="text-xs text-gray-500">Candidate Photo</span>
                </div>
              </div>
            </div>
            
            {/* Registration Date and Time */}
            <div className="flex items-center gap-6 mt-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Registration Date: {receiptData.registrationDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Time: {receiptData.registrationTime}</span>
              </div>
            </div>
          </div>

          {/* Registration Number - Prominently Displayed */}
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-8">
            <div className="text-center">
              <p className="text-sm font-medium text-blue-800 mb-1">CANDIDATE REGISTRATION NUMBER</p>
              <p className="text-3xl font-bold text-blue-900 tracking-wider">
                {receiptData.registrationNumber}
              </p>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Candidate Details Section */}
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-600" />
                  Candidate Information
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
                    <p className="text-base font-semibold text-gray-900">{receiptData.candidateName}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Father's Name</label>
                    <p className="text-base text-gray-900">{receiptData.fatherName}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1 flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      Mobile Number
                    </label>
                    <p className="text-base text-gray-900">+91 {receiptData.mobileNumber}</p>
                  </div>
                </div>
              </div>

              {/* Address Section */}
              <div>
                <h4 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Complete Address
                </h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="space-y-1 text-sm text-gray-700 leading-relaxed">
                    <p>{receiptData.address}</p>
                    <p>{receiptData.district}, {receiptData.state}</p>
                    <p>PIN: {receiptData.pincode}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Information Section */}
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-green-600" />
                  Payment Information
                </h3>
                
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-green-800">Payment Status</span>
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        PAYMENT SUCCESSFUL
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm font-medium text-gray-600">Amount Paid</span>
                      <span className="text-lg font-bold text-gray-900">₹ {receiptData.amountPaid}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm font-medium text-gray-600">Transaction ID</span>
                      <span className="text-sm font-mono text-gray-900 bg-gray-100 px-2 py-1 rounded">
                        {receiptData.transactionId}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm font-medium text-gray-600">Payment Date</span>
                      <span className="text-sm text-gray-900">{receiptData.paymentDate}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm font-medium text-gray-600">Payment Time</span>
                      <span className="text-sm text-gray-900">{receiptData.paymentTime}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Important Instructions */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-yellow-800 mb-2">Important Instructions</h4>
                <ul className="text-xs text-yellow-700 space-y-1">
                  <li>• Keep this receipt safe for future reference</li>
                  <li>• Bring a printed copy on the examination day</li>
                  <li>• Registration number is required for all communications</li>
                  <li>• Contact support for any queries or corrections</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer Section */}
          <div className="border-t-2 border-gray-200 pt-6 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Contact Information</h4>
                <p>Email: support@nationaleducationboard.org</p>
                <p>Phone: +91-11-2345-6789</p>
                <p>Website: www.nationaleducationboard.org</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Office Address</h4>
                <p>National Education Board</p>
                <p>123 Education Complex, Sector 15</p>
                <p>New Delhi - 110001, India</p>
              </div>
            </div>
            
            <div className="text-center mt-6 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                This is a computer-generated receipt and does not require a signature.
                <br />
                Generated on {receiptData.registrationDate} at {receiptData.registrationTime}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationReceipt;