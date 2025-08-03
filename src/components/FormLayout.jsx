import React, { useState } from 'react';

const FormLayout = () => {
    // Initialize state to hold all form data in a single object
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        country: 'United States',
        message: '',
        interests: {
            graphicDesign: false,
            webDevelopment: false,
            marketing: false,
        },
    });

    // Handler for text inputs, textarea, and select dropdown
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Handler specifically for checkboxes
    const handleCheckboxChange = (e) => {
        const { name, checked } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            interests: {
                ...prevData.interests,
                [name]: checked,
            },
        }));
    };

    // Handler for form submission
    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent default browser refresh on submit
        console.log('Form Data Submitted:', formData);
        alert('Form data has been logged to the console!');
    };

    return (
        <div className='bg-purple-50 flex items-center justify-center min-h-screen'>
            <div className='w-full max-w-2xl mx-auto p-8 md:p-12 rounded-2xl shadow-lg relative bg-white'>
                <div>
                    <h1 className='text-3xl font-bold'>Get in touch</h1>
                    <p className='mt-5 text-gray-600'>
                        We're excited to hear from you. Fill out the form below!
                    </p>
                </div>
                <div className='mt-8'>
                    {/* Attach the submit handler to the form */}
                    <form onSubmit={handleSubmit}>
                        {/* Name Fields */}
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            <div>
                                <label className='font-semibold text-gray-700' htmlFor="firstName">First Name</label>
                                <input 
                                    className='border rounded-lg w-full mt-2 h-12 bg-gray-50 px-4' 
                                    type="text" 
                                    id="firstName" 
                                    name="firstName" 
                                    placeholder='John'
                                    value={formData.firstName} // Bind value to state
                                    onChange={handleChange} // Attach change handler
                                />
                            </div>
                            <div>
                                <label className='font-semibold text-gray-700' htmlFor="lastName">Last Name</label>
                                <input 
                                    className='border rounded-lg w-full mt-2 h-12 bg-gray-50 px-4' 
                                    type="text" 
                                    id="lastName" 
                                    name="lastName" 
                                    placeholder='Doe'
                                    value={formData.lastName}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Email and Country Fields */}
                        <div className='mt-6'>
                            <label className='font-semibold text-gray-700' htmlFor="email">Email Address</label>
                            <input 
                                className='border rounded-lg w-full mt-2 h-12 bg-gray-50 px-4' 
                                type="email" 
                                id="email" 
                                name="email" 
                                placeholder='johndoe@example.com'
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className='mt-6'>
                            <label className='font-semibold text-gray-700' htmlFor="country">Country</label>
                            <select 
                                className='border rounded-lg w-full mt-2 h-12 bg-gray-50 px-4' 
                                id="country" 
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                            >
                                <option>United States</option>
                                <option>Canada</option>
                                <option>Mexico</option>
                                <option>United Kingdom</option>
                                <option>India</option>
                            </select>
                        </div>
                        
                        {/* Message Textarea */}
                        <div className='mt-6'>
                            <label className='font-semibold text-gray-700' htmlFor="message">Message</label>
                            <textarea 
                                className='border rounded-lg w-full mt-2 bg-gray-50 p-4' 
                                id="message" 
                                name="message" 
                                rows="5" 
                                placeholder='Tell us more about your inquiry...'
                                value={formData.message}
                                onChange={handleChange}
                            ></textarea>
                        </div>

                        {/* Interests Checkboxes */}
                        <div className='mt-6'>
                            <label className='font-semibold text-gray-700'>Interests</label>
                            <div className='flex flex-wrap gap-x-6 gap-y-2 mt-2'>
                                <div className='flex items-center'>
                                    <input 
                                        className='h-5 w-5 text-purple-600 focus:ring-purple-500 border-gray-300 rounded' 
                                        type="checkbox" 
                                        id="graphicDesign" 
                                        name="graphicDesign" // Use unique name for checkbox handler
                                        checked={formData.interests.graphicDesign} // Bind checked to state
                                        onChange={handleCheckboxChange} // Use special checkbox handler
                                    />
                                    <label className='ml-2 text-gray-700' htmlFor="graphicDesign">Graphic Design</label>
                                </div>
                                <div className='flex items-center'>
                                    <input 
                                        className='h-5 w-5 text-purple-600 focus:ring-purple-500 border-gray-300 rounded' 
                                        type="checkbox" 
                                        id="webDevelopment" 
                                        name="webDevelopment"
                                        checked={formData.interests.webDevelopment}
                                        onChange={handleCheckboxChange}
                                    />
                                    <label className='ml-2 text-gray-700' htmlFor="webDevelopment">Web Development</label>
                                </div>
                                <div className='flex items-center'>
                                    <input 
                                        className='h-5 w-5 text-purple-600 focus:ring-purple-500 border-gray-300 rounded' 
                                        type="checkbox" 
                                        id="marketing" 
                                        name="marketing"
                                        checked={formData.interests.marketing}
                                        onChange={handleCheckboxChange}
                                    />
                                    <label className='ml-2 text-gray-700' htmlFor="marketing">Marketing</label>
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className='mt-8'>
                            <button type="submit" className='w-full bg-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition duration-300'>
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default FormLayout;