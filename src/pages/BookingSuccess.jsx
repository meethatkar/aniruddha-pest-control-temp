import React from 'react';
import { Link } from 'react-router-dom';

const BookingSuccess = () => {
  const serviceData = {
    id: "cockroach_control",
    title: "Cockroach Control",
    price: 1200,
    servicer_name: "kishor",
    img: "https://tse3.mm.bing.net/th/id/OIP.SUGBCGmnS8gkeI9Q-F906wHaE8?pid=Api&P=0&h=180",
    payment_type: "Cash on Service",
    selected_time: "Tomorrow, 10:00 AM"
  };

  const taxRate = 0.05;
  const taxAmount = serviceData.price * taxRate;
  const totalAmount = serviceData.price + taxAmount;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex justify-center items-center">
      <div className="max-w-3xl w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        
        {/* Success Header */}
        <div className="text-center">
          <i className="ri-checkbox-circle-fill text-6xl text-green-500 mb-4 inline-block"></i>
          <h2 className="text-3xl font-extrabold text-gray-900">Booking Confirmed!</h2>
          <p className="mt-2 text-sm text-gray-500">
            Your request for {serviceData.title} has been successfully placed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 border-t border-gray-100 pt-8">
          
          {/* Left Side: Service Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-800">Service Details</h3>
            <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-xl">
              <img 
                src={serviceData.img} 
                alt={serviceData.title} 
                className="h-16 w-16 rounded-lg object-cover shadow-sm"
              />
              <div>
                <p className="font-bold text-gray-900">{serviceData.title}</p>
                <p className="text-sm text-gray-500">Assigned: {serviceData.servicer_name}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-gray-600 text-sm">
                <i className="ri-calendar-2-line mr-3 text-lg text-blue-500"></i>
                <span>Date: Feb 21, 2026</span>
              </div>
              <div className="flex items-center text-gray-600 text-sm">
                <i className="ri-time-line mr-3 text-lg text-blue-500"></i>
                <span>Slot: {serviceData.selected_time}</span>
              </div>
              <div className="flex items-center text-gray-600 text-sm">
                <i className="ri-wallet-3-line mr-3 text-lg text-blue-500"></i>
                <span>Payment: {serviceData.payment_type}</span>
              </div>
            </div>
          </div>

          {/* Right Side: Billing Summary */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 h-fit">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Billing Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Service Charge</span>
                <span>₹{serviceData.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>GST (5%)</span>
                <span>₹{taxAmount.toFixed(2)}</span>
              </div>
              <div className="border-t border-dashed border-gray-300 pt-3 flex justify-between font-bold text-lg text-gray-900">
                <span>Total Amount</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row gap-4 pt-6">
          <button 
            className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
            onClick={() => window.print()}
          >
            <i className="ri-download-cloud-2-line"></i> Download Receipt
          </button>
          <Link
            to="/"
            className="flex-1 bg-white border border-gray-300 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
          >
            <i className="ri-home-4-line"></i> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;