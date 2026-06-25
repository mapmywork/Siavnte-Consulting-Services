import React from 'react';
import { useForm } from 'react-hook-form';
import { Send } from 'lucide-react';
import Button from '../common/Button';

const ContactForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Form submitted:", data);
    alert("Thank you! Your inquiry has been submitted successfully.");
    reset();
  };

  return (
    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
      <h3 className="text-2xl font-bold text-navy mb-6">Send us a message</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              id="name"
              {...register("name", { required: "Name is required" })}
              className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-royal focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white`}
              placeholder="John Doe"
            />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
          </div>

          {/* Company */}
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
            <input
              type="text"
              id="company"
              {...register("company", { required: "Company is required" })}
              className={`w-full px-4 py-3 rounded-xl border ${errors.company ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-royal focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white`}
              placeholder="Company Inc."
            />
            {errors.company && <p className="mt-1 text-sm text-red-500">{errors.company.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              id="email"
              {...register("email", { 
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
              })}
              className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-royal focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white`}
              placeholder="john@company.com"
            />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            <input
              type="tel"
              id="phone"
              {...register("phone", { required: "Phone number is required" })}
              className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-royal focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white`}
              placeholder="+91 98765 43210"
            />
            {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
          </div>
        </div>

        {/* Requirement Dropdown */}
        <div>
          <label htmlFor="requirement" className="block text-sm font-medium text-gray-700 mb-2">Hiring Requirement</label>
          <select
            id="requirement"
            {...register("requirement", { required: "Please select a requirement" })}
            className={`w-full px-4 py-3 rounded-xl border ${errors.requirement ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-royal focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white`}
          >
            <option value="">Select an option...</option>
            <option value="IT Recruitment">IT Recruitment</option>
            <option value="BPO Recruitment">BPO Recruitment</option>
            <option value="Executive Search">Executive Search</option>
            <option value="Bulk Hiring">Bulk Hiring</option>
            <option value="General Inquiry">General Inquiry</option>
          </select>
          {errors.requirement && <p className="mt-1 text-sm text-red-500">{errors.requirement.message}</p>}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
          <textarea
            id="message"
            rows={4}
            {...register("message", { required: "Message is required" })}
            className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-royal focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white resize-none`}
            placeholder="Tell us about your hiring needs..."
          />
          {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
        </div>

        {/* Submit Button */}
        <Button 
          type="submit" 
          variant="primary" 
          className="w-full rounded-xl"
          icon={isSubmitting ? null : Send}
        >
          {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;
