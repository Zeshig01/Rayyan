import React, { useState } from 'react';
import axios from 'axios';
import { endpoints } from '../../../constraints/apiConfig';
import SuccessModal from '../../../adminComponents/globalComponents/SuccessModal';
import ButtonGradient from '../../globalComponents/ButtonGradient';
import { MdOutlineArrowForwardIos  } from "react-icons/md";
import InputField from '../../../adminComponents/globalComponents/InputField';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '', phone_number: '', message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  // const [responseMessage, setResponseMessage] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // setResponseMessage('');
  
    try {
      const response = await axios.post(endpoints.postContact, formData);
      console.log(response);
      // setResponseMessage('Message sent successfully!');
      setFormData({
        first_name: '', last_name: '', email: '', phone_number: '', message: ''
      });

      setShowSuccessModal(true);
      setTimeout(() => {
        setShowSuccessModal(false);
      }, 2000);
      
    } catch (error) {
      console.log(error);
      // setResponseMessage('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  

  return (
    <div id='contact' className=" py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-8 text-center tracking-wider">Get in Touch with Us!</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <InputField type="text" name="first_name" placeholder="Enter first name" value={formData.first_name} onChange={handleChange} className="py-4" required/>
            <InputField type="text" name="last_name" placeholder="Enter last name" value={formData.last_name} onChange={handleChange} className="py-4" required/>
            <InputField type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} className="py-4" required/>
            <InputField type="tel" name="phone_number" placeholder="+1 866 123 4567" value={formData.phone_number} onChange={handleChange} className="py-4" required/>
          </div>
          <div className='mt-10'>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              className="w-full p-4 bg-white text-gray-700 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-white transition-colors h-40 resize-none"
              required
            />
          </div>
          <ButtonGradient text="Send Message" icon={<MdOutlineArrowForwardIos />} className={`${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}/>
          {/* {responseMessage && (
            <p className={`text-center mt-4 ${responseMessage.includes('successfully') ? 'text-green-400' : 'text-red-400'}`}>
              {responseMessage}
            </p>
          )} */}
        </form>
      </div>
      {showSuccessModal && (
        <SuccessModal message="Your message has been sent successfully!" onClose={() => setShowSuccessModal(false)}/>
      )}
    </div>
  );
};

export default ContactSection;