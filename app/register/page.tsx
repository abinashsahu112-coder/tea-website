'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, CreditCard, Download, CheckCircle2, 
  AlertCircle, QrCode, Building, Wallet 
} from 'lucide-react';
import Link from 'next/link';
import { jsPDF } from 'jspdf';

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    mobile: '',
    course: 'FULL_STACK'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [registeredData, setRegisteredData] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const REGISTRATION_FEE = 1000; // Registration fee of INR 1000

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.email || !formData.mobile) {
      setErrorMessage('Please fill in all required fields');
      return;
    }
    setErrorMessage('');
    setShowPaymentModal(true);
  };

  const processPaymentSimulated = async () => {
    setIsProcessingPayment(true);
    setErrorMessage('');

    try {
      // Create a transaction on our backend
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          amount: REGISTRATION_FEE,
          paymentId: 'MOCK_PAY_' + Math.random().toString(36).substring(2, 10).toUpperCase(),
          method: paymentMethod
        })
      });

      const result = await response.json();

      if (response.ok) {
        setRegisteredData(result);
        setPaymentSuccess(true);
        setShowPaymentModal(false);
      } else {
        setErrorMessage(result.error || 'Payment validation failed.');
        setShowPaymentModal(false);
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Network error while processing registration.');
      setShowPaymentModal(false);
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const downloadReceiptPDF = () => {
    if (!registeredData) return;

    const doc = new jsPDF();
    const regId = registeredData.registrationId;
    const date = new Date(registeredData.createdAt).toLocaleDateString();

    // Receipt header
    doc.setFillColor(10, 10, 10);
    doc.rect(0, 0, 210, 40, 'F');

    // Title
    doc.setTextColor(212, 175, 55); // Gold
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('THE EXECUTION ACADEMY (TEA)', 20, 25);
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('Helvetica', 'normal');
    doc.text('From Graduate to Software Engineer | Bhubaneswar, Odisha', 20, 32);

    // Bill Details
    doc.setTextColor(50, 50, 50);
    doc.setFontSize(12);
    doc.text('OFFICIAL REGISTRATION RECEIPT', 20, 55);
    
    // Line separator
    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(0.5);
    doc.line(20, 60, 190, 60);

    // Details Grid
    doc.setFont('Helvetica', 'bold');
    doc.text('Receipt Details:', 20, 72);
    
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(`Registration ID: ${regId}`, 20, 82);
    doc.text(`Payment ID: ${registeredData.paymentId}`, 20, 90);
    doc.text(`Date: ${date}`, 20, 98);
    doc.text(`Status: Paid / Successful`, 20, 106);

    // Student Details
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Student Information:', 110, 72);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(`Name: ${registeredData.studentName}`, 110, 82);
    doc.text(`Email: ${registeredData.email}`, 110, 90);
    doc.text(`Mobile: ${registeredData.mobile}`, 110, 98);
    doc.text(`Course: ${registeredData.course === 'FULL_STACK' ? 'Full Stack Web Dev' : 'QA Test Automation'}`, 110, 106);

    // Line separator
    doc.setDrawColor(220, 220, 220);
    doc.line(20, 115, 190, 115);

    // Table Header
    doc.setFillColor(240, 240, 240);
    doc.rect(20, 125, 170, 10, 'F');
    doc.setFont('Helvetica', 'bold');
    doc.text('Description', 25, 131);
    doc.text('Amount (INR)', 150, 131);

    // Table Row
    doc.setFont('Helvetica', 'normal');
    doc.text('TEA Course Seat Reservation Registration Fee', 25, 147);
    doc.text(`Rs. ${REGISTRATION_FEE.toFixed(2)}`, 150, 147);

    // Double lines for total
    doc.setDrawColor(200, 200, 200);
    doc.line(20, 155, 190, 155);
    doc.line(20, 157, 190, 157);

    doc.setFont('Helvetica', 'bold');
    doc.text('Total Paid:', 110, 168);
    doc.text(`Rs. ${REGISTRATION_FEE.toFixed(2)}`, 150, 168);

    // Footer note
    doc.setFont('Helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(120, 120, 120);
    doc.text('This is a computer generated receipt and does not require a physical signature.', 20, 195);
    doc.text('For queries, contact support: admissions@theexecutionacademy.com', 20, 200);

    // Save
    doc.save(`TEA_Receipt_${regId}.pdf`);
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] py-16 px-6 flex items-center justify-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-radial-gradient pulse-glow-gold rounded-full pointer-events-none -z-10" />

      <div className="max-w-2xl w-full">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-gold transition-colors mb-8 text-sm font-medium">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {errorMessage && (
          <div className="p-4 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center mb-6 flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {errorMessage}
          </div>
        )}

        <AnimatePresence mode="wait">
          {!paymentSuccess ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="glass-card p-8 md:p-10 rounded-2xl border-white/5 space-y-6"
            >
              <div className="text-center">
                <h1 className="font-luxury font-bold text-2xl md:text-3xl text-white mb-2">
                  Online Registration
                </h1>
                <p className="text-gray-400 text-xs md:text-sm">
                  Register online to book your seat. Complete registration by paying the processing fee.
                </p>
              </div>

              <form onSubmit={handleRegisterSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Student Name *</label>
                  <input
                    type="text"
                    name="studentName"
                    required
                    value={formData.studentName}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                      placeholder="name@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Mobile Number *</label>
                    <input
                      type="tel"
                      name="mobile"
                      required
                      value={formData.mobile}
                      onChange={handleChange}
                      className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                      placeholder="10 digit mobile"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Course Track *</label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="FULL_STACK">Full Stack Web Development Track (4 Months)</option>
                    <option value="QA_AUTOMATION">QA Test Automation Track (4 Months)</option>
                  </select>
                </div>

                <div className="bg-white/5 border border-white/10 p-4 rounded-lg flex items-center justify-between">
                  <span className="text-gray-300 text-sm font-medium">Seat Registration Fee:</span>
                  <span className="font-luxury font-bold text-gold text-lg">INR {REGISTRATION_FEE.toFixed(2)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-gold to-amber-500 text-black font-semibold py-3.5 rounded-md hover:scale-102 hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all uppercase tracking-wider text-sm"
                >
                  Proceed to Payment
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-8 md:p-12 rounded-2xl border-emerald/20 text-center space-y-6"
            >
              <div className="w-16 h-16 bg-emerald/10 border border-emerald/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="w-8 h-8 text-emerald" />
              </div>

              <h1 className="font-luxury font-bold text-2xl md:text-3xl text-white">
                Registration Successful!
              </h1>
              
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                Thank you, <strong>{registeredData.studentName}</strong>. Your seat has been reserved in the <strong>{registeredData.course === 'FULL_STACK' ? 'Full Stack Web Dev' : 'QA Test Automation'}</strong> track.
              </p>

              <div className="bg-white/5 border border-white/10 p-5 rounded-lg inline-grid grid-cols-2 gap-x-8 gap-y-2 text-left max-w-sm mx-auto">
                <span className="text-xs text-gray-500 font-semibold uppercase">Registration ID:</span>
                <span className="text-xs font-mono font-bold text-gold">{registeredData.registrationId}</span>

                <span className="text-xs text-gray-500 font-semibold uppercase">Amount Paid:</span>
                <span className="text-xs font-bold text-white">INR {registeredData.amount}</span>

                <span className="text-xs text-gray-500 font-semibold uppercase">Status:</span>
                <span className="text-xs font-bold text-emerald">SUCCESS</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center border-t border-white/5 pt-8">
                <button
                  onClick={downloadReceiptPDF}
                  className="bg-gradient-to-r from-gold to-amber-500 text-black font-semibold py-3 px-6 rounded-md hover:scale-102 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
                >
                  <Download className="w-4 h-4" />
                  Download PDF Receipt
                </button>
                <Link
                  href="/"
                  className="bg-white/5 hover:bg-white/10 text-white font-semibold py-3 px-6 rounded-md border border-white/10 hover:border-gold/30 transition-all text-sm uppercase tracking-wider"
                >
                  Back to Home
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PAYMENT MODAL (MOCK RAZORPAY) */}
        <AnimatePresence>
          {showPaymentModal && (
            <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#111827] border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
              >
                {/* Modal Header */}
                <div className="bg-[#0A0A0A] p-5 border-b border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <img 
                      src="/logo.png" 
                      alt="TEA Logo" 
                      className="h-10 w-auto object-contain"
                    />
                    <div>
                      <h4 className="font-semibold text-white text-sm">The Execution Academy</h4>
                      <p className="text-[10px] text-gray-400">Secure Payment Checkout</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowPaymentModal(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  {/* Amount banner */}
                  <div className="bg-black/40 border border-white/5 p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase font-semibold">Pay Registration Fee</span>
                      <h5 className="font-bold text-white text-sm mt-0.5">{formData.studentName}</h5>
                    </div>
                    <span className="font-luxury font-bold text-gold text-xl">INR {REGISTRATION_FEE}</span>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="space-y-3">
                    <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Select Payment Method</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: 'upi', label: 'UPI/QR', icon: QrCode },
                        { id: 'card', label: 'Card', icon: CreditCard },
                        { id: 'netbanking', label: 'NetBank', icon: Building }
                      ].map((method) => {
                        const Icon = method.icon;
                        const active = paymentMethod === method.id;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => setPaymentMethod(method.id as any)}
                            className={`p-3 rounded-lg border text-center flex flex-col items-center gap-1.5 transition-all ${
                              active 
                                ? 'bg-gold/10 border-gold text-gold' 
                                : 'bg-black/20 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                            <span className="text-[10px] font-semibold">{method.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dynamic payment info */}
                  {paymentMethod === 'upi' && (
                    <div className="bg-black/20 border border-white/5 p-4 rounded-xl text-center space-y-3">
                      <div className="w-28 h-28 bg-white p-2 rounded-lg mx-auto flex items-center justify-center">
                        {/* Mock QR representation */}
                        <div className="w-full h-full bg-[#111827] flex items-center justify-center text-gold font-mono text-[10px] border border-gold/20">
                          [ UPI QR CODE ]
                        </div>
                      </div>
                      <p className="text-[10px] text-gray-400">
                        Scan the QR code using GooglePay, PhonePe, or BHIM to pay
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="space-y-3">
                      <input 
                        type="text" 
                        placeholder="Card Number (4111 1111 1111 1111)" 
                        defaultValue="4111 1111 1111 1111"
                        className="w-full bg-black/40 border border-white/5 rounded-md py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-gold"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input 
                          type="text" 
                          placeholder="Expiry (MM/YY)" 
                          defaultValue="12/29"
                          className="bg-black/40 border border-white/5 rounded-md py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-gold"
                        />
                        <input 
                          type="password" 
                          placeholder="CVV" 
                          defaultValue="123"
                          className="bg-black/40 border border-white/5 rounded-md py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-gold"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'netbanking' && (
                    <div className="grid grid-cols-2 gap-2">
                      {['SBI', 'HDFC', 'ICICI', 'Axis'].map((bank) => (
                        <button 
                          key={bank}
                          type="button"
                          className="p-2 border border-white/5 rounded text-xs text-gray-400 hover:text-white bg-black/10 hover:border-gold/30 transition-all text-left"
                        >
                          {bank}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Action buttons */}
                  <button
                    onClick={processPaymentSimulated}
                    disabled={isProcessingPayment}
                    className="w-full bg-[#00E5A8] hover:bg-[#00E5A8]/90 text-black font-semibold py-3.5 rounded-md shadow-lg shadow-emerald/10 transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    {isProcessingPayment ? 'Processing Securely...' : `Pay INR ${REGISTRATION_FEE}`}
                  </button>
                  <p className="text-[9px] text-gray-500 text-center leading-relaxed">
                    By clicking pay, you simulate a successful Razorpay transaction. All transactions are securely logged.
                  </p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
