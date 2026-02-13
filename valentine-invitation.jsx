import React, { useState } from 'react';
import { Heart } from 'lucide-react';

export default function ValentineInvitation() {
  const [showInvitation, setShowInvitation] = useState(false);
  const [noClicked, setNoClicked] = useState(false);

  const handleNo = () => {
    setNoClicked(true);
  };

  const handleYes = () => {
    setShowInvitation(true);
  };

  if (showInvitation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-pink-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-pink-500 to-red-500 p-8 text-center">
            <Heart className="w-16 h-16 text-white mx-auto mb-4 animate-pulse" fill="white" />
            <h1 className="text-3xl font-bold text-white mb-2">You said Yes! 💕</h1>
            <p className="text-pink-100">I can't wait to celebrate with you!</p>
          </div>
          
          <div className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Valentine's Lunch</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-red-500 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-pink-50 to-red-50 rounded-2xl p-6 border-2 border-pink-200">
                <div className="flex items-start mb-4">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg flex-shrink-0">
                    <img 
                      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23c9a57c' width='100' height='100'/%3E%3Ctext x='50' y='50' text-anchor='middle' dy='.3em' fill='white' font-size='40' font-family='Arial'%3EA%3C/text%3E%3C/svg%3E"
                      alt="Abrielle" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-2xl font-bold text-red-600">Abrielle</h3>
                    <p className="text-sm text-gray-600">Fine Dining Experience</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">📅</span>
                    <div>
                      <p className="font-semibold text-gray-800">Saturday, February 14, 2026</p>
                      <p className="text-sm text-gray-600">Valentine's Day</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <span className="text-2xl mr-3">⏰</span>
                    <div>
                      <p className="font-semibold text-gray-800">2:15 PM</p>
                      <p className="text-sm text-gray-600">Table for 2</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <span className="text-2xl mr-3">📍</span>
                    <div>
                      <p className="font-semibold text-gray-800">355 King St W</p>
                      <p className="text-sm text-gray-600">Toronto, ON M5V 1J6</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <p className="text-xs text-gray-500 mb-2">Reservation Details</p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Yubraj Dasgupta</p>
                    <p className="text-xs text-gray-500">Confirmation #43377</p>
                  </div>
                  <a 
                    href="tel:4169153760" 
                    className="text-sm text-pink-600 hover:text-pink-700 font-medium"
                  >
                    (416) 915-3760
                  </a>
                </div>
              </div>

              <div className="text-center pt-4">
                <p className="text-gray-600 italic">
                  "Looking forward to a wonderful time together! ❤️"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-pink-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
        <div className="mb-8">
          <Heart className="w-24 h-24 text-pink-500 mx-auto mb-6 animate-bounce" fill="currentColor" />
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Will you be my
          </h1>
          <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent mb-6">
            Valentine?
          </h2>
          <p className="text-lg text-gray-600 mb-2">
            I'd love to take you to lunch on Valentine's Day! 🌹
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleYes}
            className="w-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold py-4 px-8 rounded-full text-xl shadow-lg transform transition hover:scale-105 active:scale-95"
          >
            Yes! 💖
          </button>
          
          <button
            onClick={handleNo}
            className={`w-full ${
              noClicked 
                ? 'bg-gradient-to-r from-pink-500 to-red-500 text-white' 
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
            } font-bold py-4 px-8 rounded-full text-xl shadow-lg transform transition hover:scale-105 active:scale-95`}
          >
            {noClicked ? 'Yes! 💖' : 'No'}
          </button>
        </div>

        {noClicked && (
          <p className="mt-6 text-sm text-pink-600 italic animate-pulse">
            Nice try! There's only one answer 😊
          </p>
        )}

        <div className="mt-8 flex justify-center space-x-2">
          <Heart className="w-6 h-6 text-pink-400" fill="currentColor" />
          <Heart className="w-6 h-6 text-red-400" fill="currentColor" />
          <Heart className="w-6 h-6 text-pink-400" fill="currentColor" />
        </div>
      </div>
    </div>
  );
}
