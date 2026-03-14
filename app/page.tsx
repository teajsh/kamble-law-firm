"use client";

import { useState } from "react";

export default function Home() {
  const [formStatus, setFormStatus] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormStatus("Sending...");
    
    const form = event.currentTarget;
    const formData = new FormData(form);
    
    // IMPORTANT: Get your free key from https://web3forms.com/ and paste it below
    formData.append("access_key", "3ca8b41d-fd2b-4d8c-a51b-f1deff698acf");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setFormStatus("Message sent securely. We will contact you shortly.");
        form.reset();
      } else {
        setFormStatus("Something went wrong. Please try calling us instead.");
      }
    } catch (error) {
      setFormStatus("Error sending message. Please check your connection.");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-900 selection:text-white">
      
      {/* 1. STICKY HEADER & INTAKE */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tight text-blue-950">
            Kamble Law Associates
          </div>
          <a href="#contact" className="hidden sm:inline-block bg-blue-900 text-white px-5 py-2.5 rounded hover:bg-blue-800 transition font-medium">
            Request Consultation
          </a>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="bg-blue-950 text-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Dedicated Legal Representation in Wardha & Nagpur
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Providing aggressive advocacy and strategic legal counsel to protect your rights, your family, and your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="bg-white text-blue-950 px-8 py-3 rounded font-bold hover:bg-slate-100 transition">
              Discuss Your Case
            </a>
            <a href="#practice-areas" className="border border-blue-400 text-white px-8 py-3 rounded font-bold hover:bg-blue-900 transition">
              Our Practice Areas
            </a>
          </div>
        </div>
      </section>

      {/* 3. PROFESSIONAL HUB (ABOUT) */}
      <section className="py-20 px-6 max-w-6xl mx-auto" id="about">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-slate-200 rounded-lg aspect-square flex items-center justify-center text-slate-400 text-lg">
            [Insert Professional Headshot Here]
          </div>
          <div>
            <h2 className="text-3xl font-bold text-blue-950 mb-6">About the Principal Attorney</h2>
            <p className="text-slate-700 leading-relaxed mb-6">
              With decades of experience navigating complex legal systems, our principal attorney established Kamble Law Associates to bring high-caliber legal defense to the Wardha and Nagpur regions. 
            </p>
            <blockquote className="border-l-4 border-blue-900 pl-4 italic text-slate-600 mb-6 bg-slate-100 py-3 pr-3 rounded-r">
              "I believe in transparent communication and relentless representation. When you hire this firm, you get an advocate who treats your case with the gravity it deserves."
            </blockquote>
            <ul className="space-y-2 text-slate-700 font-medium">
              <li>✓ Admitted to the Bar</li>
              <li>✓ Extensive Courtroom Experience</li>
              <li>✓ Personalized Legal Strategies</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. PRACTICE AREAS (SERVICES) */}
      <section className="bg-white py-20 px-6 border-y border-slate-200" id="practice-areas">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-950 mb-12">Areas of Practice</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Practice Area 1 */}
            <div className="border border-slate-200 p-8 rounded-lg hover:shadow-lg transition bg-slate-50">
              <h3 className="text-xl font-bold text-blue-900 mb-3">Civil Litigation</h3>
              <p className="text-slate-600 mb-4">Resolving contract disputes, property disagreements, and civil wrongs with strategic litigation.</p>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>• Property Disputes</li>
                <li>• Contract Breaches</li>
                <li>• Injunctions</li>
              </ul>
            </div>
            {/* Practice Area 2 */}
            <div className="border border-slate-200 p-8 rounded-lg hover:shadow-lg transition bg-slate-50">
              <h3 className="text-xl font-bold text-blue-900 mb-3">Family Law</h3>
              <p className="text-slate-600 mb-4">Navigating sensitive domestic matters with discretion, compassion, and legal precision.</p>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>• Divorce & Separation</li>
                <li>• Child Custody</li>
                <li>• Alimony Claims</li>
              </ul>
            </div>
            {/* Practice Area 3 */}
            <div className="border border-slate-200 p-8 rounded-lg hover:shadow-lg transition bg-slate-50">
              <h3 className="text-xl font-bold text-blue-900 mb-3">Corporate & Real Estate</h3>
              <p className="text-slate-600 mb-4">Advising businesses and individuals on compliance, transactions, and real estate acquisitions.</p>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>• Title Verification</li>
                <li>• Business Incorporation</li>
                <li>• Lease Agreements</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SOCIAL PROOF (TESTIMONIALS) */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-blue-950 mb-10">Client Success & Trust</h2>
        <div className="bg-blue-50 p-8 rounded-xl border border-blue-100">
          <p className="text-lg text-slate-700 italic mb-6">
            "Mr. Kamble provided exceptional guidance during a highly stressful property dispute in Nagpur. His knowledge of the local courts and clear communication gave our family peace of mind. Highly recommended."
          </p>
          <div className="font-bold text-blue-900">- S. Deshmukh</div>
          <div className="text-sm text-slate-500 mt-4 text-left border-t border-blue-200 pt-4">
            *Disclaimer: Prior results do not guarantee a similar outcome.
          </div>
        </div>
      </section>

      {/* 6. STREAMLINED CLIENT INTAKE (CONTACT) */}
      <section className="bg-slate-900 text-slate-300 py-20 px-6" id="contact">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Request a Consultation</h2>
            <p className="mb-6">Please use this secure form to briefly describe your legal issue. Our office will contact you to schedule a formal consultation.</p>
            <div className="space-y-4">
              <p><strong>Office Locations:</strong> Wardha & Nagpur</p>
              <p><strong>Hours:</strong> Mon - Fri, 9:00 AM - 6:00 PM</p>
            </div>
          </div>
          
          {/* Web3Forms Integration */}
          <div className="bg-white p-6 rounded-lg shadow-xl text-slate-900">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1">Full Name</label>
                <input type="text" id="name" name="name" required className="w-full border border-slate-300 p-2.5 rounded focus:ring-2 focus:ring-blue-900 outline-none" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-1">Phone Number</label>
                <input type="tel" id="phone" name="phone" required className="w-full border border-slate-300 p-2.5 rounded focus:ring-2 focus:ring-blue-900 outline-none" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1">Brief Description of Legal Issue</label>
                <textarea id="message" name="message" rows={4} required className="w-full border border-slate-300 p-2.5 rounded focus:ring-2 focus:ring-blue-900 outline-none"></textarea>
              </div>
              <button type="submit" className="bg-blue-900 text-white font-bold py-3 rounded hover:bg-blue-800 transition">
                Submit Inquiry
              </button>
              {formStatus && (
                <div className="mt-4 p-3 rounded bg-blue-50 text-blue-900 font-medium text-center border border-blue-200">
                  {formStatus}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-500 py-8 text-center text-sm border-t border-slate-800">
        <p>© {new Date().getFullYear()} Kamble Law Associates. All Rights Reserved.</p>
        <p className="mt-2">The information on this website is for general information purposes only. Nothing on this site should be taken as legal advice for any individual case or situation.</p>
      </footer>
    </div>
  );
}