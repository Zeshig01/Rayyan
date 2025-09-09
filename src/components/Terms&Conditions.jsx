    import React from 'react'
    import Navbar from './globalComponents/Navbar'
    import Footer from './globalComponents/Footer'

    const TermsandConditions = () => {
    return (
        <>
        <Navbar />
        <div id='TermsandConditions' className="max-w-7xl px-10 py-10 mx-auto p-6 bg-white shadow-md rounded-lg my-10">
            <h1 className="text-3xl font-bold mb-4">Terms and Conditions</h1>
            <p className="text-sm text-gray-600 mb-6">Last updated: April 23, 2025</p>

            <p className="mb-4">
            Welcome to Prediction Web ("we", "our", or "us"). By accessing or using our website 
            <a href="https://PredictionWeb.io" className="text-blue-600 hover:underline mx-1">https://PredictionWeb.io</a> 
            ("Service"), you agree to be bound by the following Terms and Conditions. If you do not agree with any part of these terms, please do not use our website.
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-4">1. Use of Our Website</h2>
            <p className="mb-4">
            You agree to use Prediction Web only for lawful purposes. You must not use the website in any way that causes, or may cause, damage to the website or impair its availability or accessibility.
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-4">2. Ownership and Intellectual Property</h2>
            <p className="mb-4">
            All content on this website, including but not limited to logos, text, graphics, images, and software, is the property of Prediction Web and is protected by copyright and intellectual property laws. You may not reproduce or redistribute any part of the website without our express written permission.
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-4">3. No Government Affiliation</h2>
            <p className="mb-4">
            Prediction Web is an independent platform and is not affiliated with or endorsed by any government body or organization.
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-4">4. No Third-Party Representation</h2>
            <p className="mb-4">
            We do not act as a representative or agent of any third-party service provider. Any external links or references on our site are provided for informational purposes only, and we are not responsible for the content or services of those third-party websites.
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-4">5. User Responsibilities</h2>
            <ul className="list-disc pl-6 mb-4">
            <li>Misuse the website or its features</li>
            <li>Attempt unauthorized access to the site or any related systems</li>
            <li>Use our site for unlawful or fraudulent purposes</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-6 mb-4">6. Disclaimer of Warranties</h2>
            <p className="mb-4">
            The website is provided on an "as is" and "as available" basis. We make no guarantees that the website will be uninterrupted or error-free. All content is for general informational purposes only and should not be considered financial or professional advice.
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-4">7. Limitation of Liability</h2>
            <p className="mb-4">
            Prediction Web, its founders, or affiliates will not be liable for any indirect, incidental, or consequential damages arising from your use of the website or inability to access it.
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-4">8. Changes to the Terms</h2>
            <p className="mb-4">
            We reserve the right to update or revise these Terms at any time. Any changes will be posted on this page, and your continued use of the website constitutes your acceptance of the revised terms.
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-4">9. Governing Law</h2>
            <p className="mb-4">
            These Terms and your use of the website shall be governed by and construed in accordance with the laws of Pakistan.
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-4">10. Contact Us</h2>
            <p className="mb-4">
            If you have any questions or concerns about these Terms, feel free to contact us at: 
            <a href="mailto:help@PredictionWeb.io" className="text-blue-600 hover:underline ml-1">help@PredictionWeb.io</a>
            </p>
        </div>
        <Footer />
        </>
    )
    }

    export default TermsandConditions
