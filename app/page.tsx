"use client";

import { useState } from "react";

export default function Home() {
  const [formStatus, setFormStatus] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormStatus("Sending...");
    
    const form = event.currentTarget;
    const formData = new FormData(form);
    
    // Your active Web3Forms Access Key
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
          <div className="flex gap-6 items-center">
            <a href="tel:+919876543210" className="hidden md:flex items-center gap-2 text-blue-900 font-bold hover:text-blue-700 transition">
              📞 +91 9876543210
            </a>
            <a href="#contact" className="hidden sm:inline-block bg-blue-900 text-white px-5 py-2.5 rounded hover:bg-blue-800 transition font-medium shadow-sm">
              Request Consultation
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="bg-blue-950 text-white py-24 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Authoritative Legal Counsel & Mediation in Wardha & Nagpur
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Leveraging decades of judicial experience to provide strategic legal representation, expert dispute resolution, and dedicated advocacy for your most critical matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="bg-white text-blue-950 px-8 py-3 rounded font-bold hover:bg-slate-100 transition shadow-lg">
              Discuss Your Case
            </a>
            <a href="#practice-areas" className="border border-blue-400 text-white px-8 py-3 rounded font-bold hover:bg-blue-900 transition">
              Our Practice Areas
            </a>
          </div>
        </div>
      </section>

      {/* 3. PROFESSIONAL HUB (ABOUT) */}
      <section className="py-24 px-6 max-w-6xl mx-auto" id="about">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* JUDGE'S PHOTO BLOCK */}
          <div className="rounded-lg overflow-hidden shadow-2xl border-4 border-white relative">
            <img 
              src="/adv-kamble.jpg" 
              alt="Adv. D. G. Kamble - Retired District Judge" 
              className="w-full h-auto object-cover aspect-square"
            />
          </div>

          {/* BIO DETAILS */}
          <div>
            <div className="mb-2 text-blue-600 font-bold tracking-widest uppercase text-sm">Kamble Law Associates</div>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-1">Adv. D. G. Kamble</h2>
            <h3 className="text-xl text-slate-500 mb-6 font-medium">(Retired District and Sessions Judge)</h3>
            
            <p className="text-slate-700 leading-relaxed mb-6 text-lg">
              Adv. D. G. Kamble brings an unparalleled perspective to Kamble Law Associates. As a former judge, he offers clients invaluable insights gained from decades of presiding over complex cases on the bench.
            </p>
            <p className="text-slate-700 leading-relaxed mb-6 text-lg">
              Holding B.Com and LL.B. degrees, and serving as a formally <strong>Trained Mediator</strong>, Adv. Kamble specializes in resolving disputes with unmatched authority, precision, and fairness—whether inside the courtroom or at the negotiation table.
            </p>
            
            <blockquote className="border-l-4 border-blue-900 pl-6 italic text-slate-700 mb-8 bg-slate-100 py-4 pr-4 rounded-r shadow-inner text-lg">
              "Having served on the bench for years, I understand exactly how the system evaluates evidence and arguments. My goal is to use that judicial experience to provide highly strategic, transparent, and effective legal counsel to every client."
            </blockquote>
            
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
              <ul className="space-y-3 text-blue-950 font-semibold text-lg">
                <li className="flex items-center gap-3"><span className="text-blue-600 text-xl">✓</span> Retired District & Sessions Judge</li>
                <li className="flex items-center gap-3"><span className="text-blue-600 text-xl">✓</span> Trained & Certified Mediator</li>
                <li className="flex items-center gap-3"><span className="text-blue-600 text-xl">✓</span> B.Com, LL.B. Credentials</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRACTICE AREAS (SERVICES) */}
      <section className="bg-slate-100 py-24 px-6 border-y border-slate-200" id="practice-areas">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-950 mb-12">Areas of Practice</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-slate-200 p-8 rounded-lg hover:shadow-lg transition bg-white">
              <h3 className="text-xl font-bold text-blue-900 mb-3">Civil Litigation</h3>
              <p className="text-slate-600 mb-4">Resolving contract disputes, property disagreements, and civil wrongs with strategic litigation.</p>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>• Property Disputes</li>
                <li>• Contract Breaches</li>
                <li>• Injunctions</li>
              </ul>
            </div>
            <div className="border border-slate-200 p-8 rounded-lg hover:shadow-lg transition bg-white">
              <h3 className="text-xl font-bold text-blue-900 mb-3">Mediation & Dispute Resolution</h3>
              <p className="text-slate-600 mb-4">Utilizing certified mediation techniques to settle complex disputes out of court efficiently.</p>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>• Arbitration</li>
                <li>• Out-of-Court Settlements</li>
                <li>• Corporate Negotiations</li>
              </ul>
            </div>
            <div className="border border-slate-200 p-8 rounded-lg hover:shadow-lg transition bg-white">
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

      {/* 5. CONTACT & LOCATION (NEW) */}
      <section className="bg-slate-900 text-slate-300 py-24 px-6" id="contact">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          
          {/* Contact Details & Address */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Contact & Location</h2>
            <p className="mb-10 text-slate-400 text-lg">Please use the secure form to briefly describe your legal issue, or contact our office directly to schedule a formal consultation.</p>
            
            <div className="space-y-8">
              {/* Phone Section */}
              <div className="flex items-start gap-4">
                <div className="bg-blue-800/50 p-3 rounded-lg text-blue-400">
                  📞
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Direct Phone</h3>
                  <a href="tel:+910000000000" className="text-lg text-blue-400 hover:text-blue-300 transition font-medium block">
                    +91 9876543210
                  </a>
                </div>
              </div>

              {/* Address Section */}
              <div className="flex items-start gap-4">
                <div className="bg-blue-800/50 p-3 rounded-lg text-blue-400">
                  📍
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Office Address</h3>
                  <p className="text-slate-300 leading-relaxed mb-3">
                    <strong>Kamble Law Associates</strong><br/>
                    Legal Services<br/>
                    Snehalnagar, Nalwadi Park<br/>
                    Wardha - Sevagram Rd, near Snehal Nagar Road<br/>
                    Snehalnagar, Nalwadi, Chichala<br/>
                    Maharashtra 442001
                  </p>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Kamble+law+associates+Snehalnagar+Nalwadi+Wardha+Maharashtra+442001" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-bold text-blue-400 hover:text-blue-300 transition"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="bg-blue-800/50 p-3 rounded-lg text-blue-400">
                  🕒
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Business Hours</h3>
                  <p className="text-slate-300">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="text-slate-300">Sat - Sun: Closed (By Appointment Only)</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Web3Forms Integration */}
          <div className="bg-white p-8 rounded-xl shadow-2xl text-slate-900 border border-slate-100">
            <h3 className="text-2xl font-bold text-blue-950 mb-6">Request a Consultation</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
                <input type="text" id="name" name="name" required className="w-full border border-slate-300 p-3 rounded-md focus:ring-2 focus:ring-blue-900 outline-none bg-slate-50" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-1">Phone Number</label>
                <input type="tel" id="phone" name="phone" required className="w-full border border-slate-300 p-3 rounded-md focus:ring-2 focus:ring-blue-900 outline-none bg-slate-50" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-1">Brief Description of Legal Issue</label>
                <textarea id="message" name="message" rows={4} required className="w-full border border-slate-300 p-3 rounded-md focus:ring-2 focus:ring-blue-900 outline-none bg-slate-50"></textarea>
              </div>
              <button type="submit" className="bg-blue-900 text-white font-bold py-4 rounded-md hover:bg-blue-800 transition shadow-md mt-2 text-lg">
                Submit Inquiry
              </button>
              {formStatus && (
                <div className="mt-4 p-4 rounded-md bg-blue-50 text-blue-900 font-bold text-center border border-blue-200">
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