/**
 * Email Service (Mock)
 * Simulates sending emails by logging to console
 * In production, you would use services like SendGrid, Mailgun, etc.
 */

const sendEmail = async (to, subject, message) => {
  console.log('\n📧 ===== MOCK EMAIL SENT =====');
  console.log(`To: ${to}`);
  console.log(`Subject: ${subject}`);
  console.log(`Message: ${message}`);
  console.log('===========================\n');
  
  return { success: true, message: 'Email sent (mock)' };
};

const sendBookingConfirmation = async (userEmail, bookingDetails) => {
  const subject = 'Booking Confirmation - Bus Travel App';
  const message = `
    Dear Customer,
    
    Your booking has been confirmed!
    
    Details:
    - From: ${bookingDetails.source}
    - To: ${bookingDetails.destination}
    - Date: ${new Date(bookingDetails.travelDate).toLocaleDateString()}
    - Passengers: ${bookingDetails.passengers}
    - Total Price: ₹${bookingDetails.totalPrice}
    
    Thank you for choosing our service!
  `;
  
  return await sendEmail(userEmail, subject, message);
};

module.exports = {
  sendEmail,
  sendBookingConfirmation
};
