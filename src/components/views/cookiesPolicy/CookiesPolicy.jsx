import Footer from "../../globalComponents/Footer";
import Navbar from "../../globalComponents/Navbar";

const CookiesPolicy = () => {
  return (
    <>
      <Navbar />
      <div id="cookies-policy" className="max-w-7xl px-10 py-10 mx-auto p-6 bg-white shadow-md rounded-lg my-10">
        <h1 className="text-3xl font-bold mb-4">Cookies Policy</h1>
        <p className="text-sm text-gray-600 mb-6">Last updated: April 23, 2025</p>

        <p className="mb-4">
          This Cookies Policy explains how Prediction Web ("we", "our", or "us") uses cookies and similar technologies on our website 
          <a href="https://PredictionWeb.io" className="text-blue-600 hover:underline mx-1">https://PredictionWeb.io</a> 
          ("Service").
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-4">1. What Are Cookies?</h2>
        <p className="mb-4">
          Cookies are small text files placed on your device when you visit a website. They help enhance your experience by remembering preferences and enabling certain functionalities.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-4">2. How We Use Cookies</h2>
        <p className="mb-4">We use cookies to:</p>
        <ul className="list-disc pl-6 mb-4">
          <li>Ensure website functionality and performance</li>
          <li>Understand how visitors interact with our website</li>
          <li>Store user preferences for a better experience</li>
          <li>Provide relevant advertisements and content</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-6 mb-4">3. Types of Cookies We Use</h2>
        <ul className="list-disc pl-6 mb-4">
          <li><span className="font-semibold">Essential Cookies</span> – Necessary for the website to function (e.g., login sessions).</li>
          <li><span className="font-semibold">Analytics Cookies</span> – Used to track website traffic and usage statistics.</li>
          <li><span className="font-semibold">Functionality Cookies</span> – Help remember user choices and settings.</li>
          <li><span className="font-semibold">Advertising Cookies</span> – Deliver ads tailored to your interests.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-6 mb-4">4. Managing Cookies</h2>
        <p className="mb-4">
          Most browsers allow you to manage your cookie preferences. You can block or delete cookies, but please note that some parts of our site may not work correctly if cookies are disabled.
        </p>
        <p className="mb-4">For browser-specific instructions:</p>
        <ul className="list-disc pl-6 mb-4">
          <li><a href="https://support.google.com/chrome/answer/95647" className="text-blue-600 hover:underline">Chrome</a></li>
          <li><a href="https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences" className="text-blue-600 hover:underline">Firefox</a></li>
          <li><a href="https://support.apple.com/en-us/HT201265" className="text-blue-600 hover:underline">Safari</a></li>
        </ul>

        <h2 className="text-2xl font-semibold mt-6 mb-4">5. Third-Party Cookies</h2>
        <p className="mb-4">
          Some content or applications on the website may be served by third parties (e.g., analytics or ad providers). These third parties may use cookies to collect information about you when you use our website.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-4">6. Changes to This Policy</h2>
        <p className="mb-4">
          We may update our Cookies Policy from time to time. Any changes will be posted on this page with an updated revision date.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-4">7. Contact Us</h2>
        <p className="mb-4">
          If you have any questions about our use of cookies, feel free to contact us at: 
          <a href="mailto:help@PredictionWeb.io" className="text-blue-600 hover:underline ml-1">help@PredictionWeb.io</a>
        </p>
      </div>
      <Footer />
    </>
  );
};

export default CookiesPolicy;