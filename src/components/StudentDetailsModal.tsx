import React from 'react';
import { X, User, MapPin, Phone, Mail, GraduationCap, CreditCard, Calendar, FileText } from 'lucide-react';
import { Student } from '../types/Student';

interface StudentDetailsModalProps {
  student: Student;
  onClose: () => void;
}

const StudentDetailsModal: React.FC<StudentDetailsModalProps> = ({ student, onClose }) => {
  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'Successful':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Failed':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Student Details</h2>
            <p className="text-gray-600">Registration Number: {student.registrationNumber}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          {/* Registration Info */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Registration Information</h3>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Registration Date</label>
                  <p className="text-gray-900">{student.registrationDate}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Registration Time</label>
                  <p className="text-gray-900">{student.registrationTime}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
                <p className="text-gray-900 font-semibold">{student.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Father's Name</label>
                <p className="text-gray-900">{student.fatherName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Mother's Name</label>
                <p className="text-gray-900">{student.motherName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Category</label>
                <p className="text-gray-900">{student.category}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Gender</label>
                <p className="text-gray-900">{student.gender}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Handicap Status</label>
                <p className="text-gray-900">{student.handicapStatus}</p>
              </div>
              {student.handicapStatus === 'Yes' && student.handicapDetails && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-600 mb-1">Handicap Details</label>
                  <p className="text-gray-900 bg-yellow-50 p-3 rounded-lg">{student.handicapDetails}</p>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Aadhar Number</label>
                <p className="text-gray-900 font-mono">{student.aadharNumber}</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-600 mb-1">Address</label>
                <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">{student.address}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">District</label>
                <p className="text-gray-900">{student.district}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">State</label>
                <p className="text-gray-900">{student.state}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Pincode</label>
                <p className="text-gray-900">{student.pincode}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1 flex items-center gap-1">
                  <Phone className="w-4 h-4" />
                  Mobile Number
                </label>
                <p className="text-gray-900">+91 {student.mobileNumber}</p>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-600 mb-1 flex items-center gap-1">
                  <Mail className="w-4 h-4" />
                  Email ID
                </label>
                <p className="text-gray-900">{student.emailId}</p>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Academic Information</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Qualification</label>
                <p className="text-gray-900">{student.qualification}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">School/College Name</label>
                <p className="text-gray-900">{student.schoolCollegeName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Interested for Application</label>
                <p className="text-gray-900">{student.interestedForApplication}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Exam Language</label>
                <p className="text-gray-900">{student.examLanguage}</p>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Payment Information</h3>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Payment Status</label>
                  <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full border ${getPaymentStatusColor(student.paymentStatus)}`}>
                    {student.paymentStatus}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Amount Paid</label>
                  <p className="text-gray-900 font-semibold">
                    {student.amountPaid ? `₹ ${student.amountPaid}` : 'N/A'}
                  </p>
                </div>
                {student.transactionId && (
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Transaction ID</label>
                    <p className="text-gray-900 font-mono text-sm bg-white p-2 rounded border">
                      {student.transactionId}
                    </p>
                  </div>
                )}
                {student.paymentDate && (
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Payment Date & Time</label>
                    <p className="text-gray-900">{student.paymentDate} at {student.paymentTime}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDetailsModal;