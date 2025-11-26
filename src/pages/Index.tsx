import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, Calendar, MapPin, Star, ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import heroDentist from "@/assets/hero-dentist.jpg";
import rootCanalDiagram from "@/assets/root-canal-diagram.jpg";
import reRootCanalDiagram from "@/assets/re-root-canal-diagram.jpg";
import dentalTeam from "@/assets/dental-team.jpg";
import sterilization from "@/assets/sterilization.jpg";
import cleanliness from "@/assets/cleanliness.jpg";
import aipsTechnology from "@/assets/aips-technology.jpg";
import clinicExterior from "@/assets/clinic-exterior.jpg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";

const Index = () => {
  const [formData, setFormData] = useState({ name: "", phone: "", captcha: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const stats = [
    { icon: MapPin, number: "600+", label: "Clinics" },
    { icon: Star, number: "1300+", label: "Dentists" },
    { icon: Star, number: "30 L+", label: "Happy Patients" },
    { icon: Calendar, number: "50K+", label: "Ortho Cases" },
    { icon: Star, number: "50K+", label: "Implants Placed" },
    { icon: MapPin, number: "600+", label: "Clinics" },
    { icon: Star, number: "1400+", label: "Dentists" },
    { icon: Star, number: "30 L+", label: "Happy Patients" },
  ];

  const cities = [
    { name: "Delhi", clinics: 190 },
    { name: "Bangalore", clinics: 110 },
    { name: "Mumbai", clinics: 40 },
    { name: "Chennai", clinics: 59 },
    { name: "Hyderabad", clinics: 76 },
    { name: "Punjab", clinics: 27 },
    { name: "Pune", clinics: 76 },
    { name: "Ahmedabad", clinics: 27 },
  ];

const testimonials = [
  { 
    name: "Avantika", location: "Indore", treatment: "Aligners", 
    video: "/testimonial/avantika.mp4", 
    thumbnail: "/testimonial/avantika.png" 
  },
  { name: "Neha", location: "Indore", treatment: "RCT", video: "/testimonial/neha.mp4", thumbnail: "/testimonial/neha.png" },
  { name: "Pulak", location: "Bangalore", treatment: "Laser Treatment", video: "/testimonial/pulak.mp4", thumbnail: "/testimonial/pulak.png" },
  { name: "Pratyush", location: "Indore", treatment: "Dentures", video: "/testimonial/pratyush.mp4", thumbnail: "/testimonial/pratyush.png" },
  { name: "Ayushi", location: "Indore", treatment: "Implant", video: "/testimonial/ayushi.mp4", thumbnail: "/testimonial/ayushi.png" },
  { name: "Gurkiran", location: "Indore", treatment: "Implant", video: "/testimonial/gurkiran.mp4", thumbnail: "/testimonial/gurkiran.png" },
];



  const faqs = [
    "Can I choose the dentist on my own for treatment?",
    "Will I get the same doctor each time I visit the same clinic?",
    "How you are able to provide less prices than other dental brands?",
    "What are your dental clinic timings?",
    "How can I book an appointment?",
    "How frequently should I visit a dentist?",
  ];

  return (
    <div className="min-h-screen bg-background">
     {/* Header */}
<header className="border-b border-border bg-background sticky top-0 z-50">
  <div className="container mx-auto px-4 py-4 flex items-center justify-between">
    
    {/* Logo */}
    <div className="flex flex-col leading-tight">
      <h1 className="text-3xl font-heading font-bold flex items-center gap-1">
        <span className="text-[#E57A1F]">clove</span>
        <span className="text-[#60330b]">:)</span>
      </h1>
      <span className="text-xs font-medium tracking-widest text-[#3A2A1A]">
        D E N T A L
      </span>
    </div>

    {/* Buttons */}
    <div className="flex items-center gap-4">

      {/* Permanent Orange Button */}
      <Button
        className="bg-[#F7931E] hover:bg-[#e68010] text-white font-medium rounded-full px-5 py-2 flex items-center gap-2 shadow-sm"
      >
        <Calendar className="w-4 h-4" />
        Book Appointment
      </Button>

      {/* Phone Button (kept simple) */}
      <Button
        variant="outline"
        size="sm"
        className="gap-2"
      >
        <Phone className="w-4 h-4" />
        985-6589-510
      </Button>

    </div>

  </div>
</header>

<section className="bg-[#FFF8F1] pt-6 pb-10">
  <div className="container mx-auto px-4">
    <div className="grid grid-cols-1 md:grid-cols-[70%_30%] gap-6 items-start">

      {/* LEFT — Image + Overlay */}
      <div className="relative overflow-visible">

        {/* Main Image */}
        <img
          src={heroDentist}
          alt="Dentist"
          className="rounded-lg w-full h-[520px] object-cover shadow-sm relative z-10"
        />

        {/* Overlay Card — NOW ABOVE IMAGE */}
        <div
          className="
            absolute
            top-[50%]            /* vertically centered-ish */
            left-[10px]          /* positioned inside left side */
            -translate-y-1/2     /* proper vertical centering */
            bg-white/30
            backdrop-blur-xl
            rounded-xl
            shadow-lg
            p-5
            z-40                 /* <<< ensures overlay is above image */
            w-[300px]
          "
        >
          <h3 className="font-semibold text-[17px] text-[#2D2D2D] mb-1">
            Painless Root Canal Treatment in Delhi
          </h3>

          <p className="text-[13px] text-[#666] leading-relaxed mb-4">
            Expert RCT. Zero Pain. Right Here in Delhi.
          </p>

          <button className="bg-[#F7931E] hover:bg-[#e68010] text-white px-5 py-2 rounded-full text-[14px] flex items-center gap-2 font-medium shadow-md">
            <Calendar className="w-4 h-4" />
            Book Appointment
          </button>
        </div>

      </div>

      {/* RIGHT — Form Sidebar */}
      <div>
        <div className="bg-white border border-[#F3E2D3] rounded-xl shadow-md p-7">

          <h2 className="text-[20px] font-bold text-[#2D2D2D] mb-2">
            Get Expert Dental Guidance in Delhi
          </h2>

          <p className="text-[13px] text-[#666] mb-6 leading-relaxed">
            Book your free consultation today and take the first step towards
            healthy, beautiful teeth.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">

            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full h-[40px] text-[14px] rounded-full border border-gray-300 px-4 focus:outline-none focus:border-[#F7931E]"
            />

            <input
              type="text"
              placeholder="Mobile Number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full h-[40px] text-[14px] rounded-full border border-gray-300 px-4 focus:outline-none focus:border-[#F7931E]"
            />

            <div className="flex">
              <input
                type="text"
                placeholder="Captcha"
                value={formData.captcha}
                onChange={(e) => setFormData({ ...formData, captcha: e.target.value })}
                className="flex-1 h-[40px] text-[14px] rounded-l-full border border-gray-300 px-4 focus:outline-none focus:border-[#F7931E]"
              />
              <div className="w-[80px] h-[40px] bg-[#4A2F07] text-white flex items-center justify-center rounded-r-full text-[15px] font-semibold">
                1514
              </div>
            </div>

            <p className="text-[11px] text-[#666] leading-snug">
              I agree to CLOVE Dental’s <b>Terms</b> and <b>Privacy Policy</b> and consent to contact
              via phone, email, or SMS.
            </p>

            <button
              type="submit"
              className="w-full h-[42px] bg-[#F7931E] hover:bg-[#e68010] text-white rounded-full text-[14px] font-semibold shadow-sm"
            >
              Book a Free Consultation
            </button>

          </form>
        </div>
      </div>

    </div>
  </div>
</section>

     
      {/* Stats Bar */}
      <section className="bg-background border-y border-border py-8 overflow-hidden">
        <div className="flex animate-scroll gap-16 items-center whitespace-nowrap">
          {stats.concat(stats).map((stat, index) => (
            <div key={index} className="flex items-center gap-3 min-w-fit">
              <stat.icon className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-heading font-bold text-foreground">{stat.number}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

{/* Root Canal Types */}
<section className="py-16 bg-background">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-heading font-bold text-center mb-4">
      Types of Root Canal Treatments
    </h2>
    <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
      In a root canal, the dentist removes infected pulp, cleans the tooth, and fills it with
      special material.
    </p>

    {/* 2 Cards in same row */}
    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

      {/* --- LEFT CARD → RE-ROOT CANAL TREATMENT --- */}
      <Card className="overflow-hidden hover:shadow-lg transition-shadow md:flex">
        {/* LEFT IMAGE */}
        <div className="bg-dental-light p-8 md:w-1/2 flex items-center justify-center">
          <img
            src={reRootCanalDiagram}
            alt="Re-root canal treatment diagram"
            className="w-full h-full object-contain"
          />
        </div>

        {/* RIGHT CONTENT */}
        <CardContent className="p-6 md:w-1/2">
          <h3 className="text-xl font-heading font-bold mb-2">Re-Root Canal Treatment</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Ideal issues that persist or recur after an initial root canal treatment
          </p>

          <div className="mb-4">
            <p className="font-semibold mb-2">Types of RCT</p>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Re-RCT with rubber dam</li>
              <li>• Re-RCT laser specialist</li>
              <li>• e-RCT with retrieval of old RCT Filling</li>
            </ul>
          </div>

          <p className="text-sm mb-2">
            <span className="text-muted-foreground">Starting Price</span>
          </p>
          <p className="text-2xl font-bold text-foreground mb-4">₹ 19,999</p>
          <Button className="w-full">Get Free Consultation</Button>
        </CardContent>
      </Card>

      {/* --- RIGHT CARD → ROOT CANAL TREATMENT --- */}
      <Card className="overflow-hidden hover:shadow-lg transition-shadow md:flex">
        {/* LEFT IMAGE */}
        <div className="bg-dental-light p-8 md:w-1/2 flex items-center justify-center">
          <img
            src={rootCanalDiagram}
            alt="Root canal treatment diagram"
            className="w-full h-full object-contain"
          />
        </div>

        {/* RIGHT CONTENT */}
        <CardContent className="p-6 md:w-1/2">
          <h3 className="text-xl font-heading font-bold mb-2">Root Canal Treatment</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Ideal for infected or damaged tooth
          </p>

          <div className="mb-4">
            <p className="font-semibold mb-2">Types of RCT</p>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Root Canal Treatment</li>
              <li>• Split RCT</li>
              <li>• Split RCT with rubber dam</li>
              <li>• Split RCT with laser</li>
            </ul>
          </div>

          <p className="text-sm mb-2">
            <span className="text-muted-foreground">Starting Price</span>
          </p>
          <p className="text-2xl font-bold text-foreground mb-4">₹ 19,999</p>
          <Button className="w-full">Get Free Consultation</Button>
        </CardContent>
      </Card>

    </div>
  </div>
</section>
 

{/* Real Transformations */}
<section className="py-16 bg-dental-light">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-heading font-bold text-center mb-4">
      Real Smiles, Real Transformations
    </h2>

    <p className="text-center text-muted-foreground mb-12">
      See the life-changing results our dental implant patients enjoy
    </p>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">

      {[
        { name: "Arjun Mehta", location: "Mumbai", img: "/transformations/Arjun mehta.avif" },
        { name: "Kavita Sharma", location: "Bangalore", img: "/transformations/kavita sharma.avif" },
        { name: "Neha Joshi", location: "Delhi", img: "/transformations/neha joshi.avif" },
        { name: "Viram Desai", location: "Chennai", img: "/transformations/viram desai.avif" },
      ].map((patient, index) => (
        <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow">

          <div className="aspect-[3/4] relative overflow-hidden">
            <img
              src={patient.img}
              alt={patient.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          <CardContent className="p-4">
            <p className="font-semibold">{patient.name}</p>
            <p className="text-sm text-primary">{patient.location}</p>
          </CardContent>

        </Card>
      ))}

    </div>
  </div>
</section>


      {/* Why Choose Clove Dental */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-center mb-4">
            Why Choose Clove Dental
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Clove Dental is India's Leading dental care brand with 600+ clinic nationwide
          </p>
          <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
            <Accordion type="single" collapsible className="space-y-2">
              <AccordionItem value="item-1" className="border rounded-lg px-4">
                <AccordionTrigger className="hover:no-underline">
                  DORI - A.I enabled Dental chair
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Advanced AI-enabled dental chair for enhanced patient comfort and precision
                  treatment.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border rounded-lg px-4">
                <AccordionTrigger className="hover:no-underline">
                  10x Safety and 4 steps sterilization process
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Rigorous 4-step sterilization protocol ensuring 10x safety standards.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border rounded-lg px-4">
                <AccordionTrigger className="hover:no-underline">
                  Experienced and Certified implantologist
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Board-certified implantologists with years of specialized experience.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="border rounded-lg px-4">
                <AccordionTrigger className="hover:no-underline">
                  Updated with world class equipments
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  State-of-the-art equipment matching international standards.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5" className="border rounded-lg px-4">
                <AccordionTrigger className="hover:no-underline">
                  Regular audits for safety protocols
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Continuous monitoring and auditing of safety procedures.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <div className="relative">
              <img
                src={dentalTeam}
                alt="Dental team"
                className="rounded-lg w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

{/* Testimonials */}
<section className="py-16 bg-dental-light">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-heading font-bold text-center mb-4">
      What Our Patients Say
    </h2>
    <p className="text-center text-muted-foreground mb-8">
      Real smiles, real stories. Here's what our patients love about their CLOVE Dental experience!
    </p>

    {/* Scrollable container */}
    <div className="relative">
      {/* Scrollable cards */}
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
        {testimonials.map((testimonial, index) => {
          const [isMuted, setIsMuted] = React.useState(true);

          return (
            <Card
              key={index}
              className="flex-none w-[18%] min-w-[200px] overflow-hidden group hover:shadow-lg transition-shadow relative"
            >
              <div className="aspect-[3/4] bg-gradient-to-br from-dental-beige to-background relative overflow-hidden">
                {/* Thumbnail */}
                <img
                  src={testimonial.thumbnail}
                  alt={testimonial.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Video */}
                <video
                  src={testimonial.video}
                  autoPlay
                  loop
                  muted={isMuted}
                  preload="auto"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Mute/Unmute button */}
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="absolute bottom-2 right-2 bg-black/50 text-white p-1 rounded-full text-xs z-10 hover:bg-black/70"
                >
                  {isMuted ? "🔇" : "🔊"}
                </button>
              </div>

              <CardContent className="p-3">
                <p className="font-semibold text-sm">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                <p className="text-xs text-primary mt-1">{testimonial.treatment}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  </div>
</section>
      {/* Safety & Innovation */}
      <section className="py-16 bg-dental-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-center mb-4">
            Safety, Precision, and Innovation
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Advanced care with top safety, sterilization, and technology
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={sterilization}
                  alt="Safety protocols"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <CardContent className="p-6 bg-dental-brown text-white">
                <h3 className="text-xl font-heading font-bold mb-2">Uncompromised Safety</h3>
                <p className="text-sm text-white/90 mb-4">
                  10X Safety Protocols for a secure and worry-free dental experience
                </p>
                <Button variant="secondary" size="sm" className="gap-2">
                  Learn More
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={cleanliness}
                  alt="Cleanliness standards"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <CardContent className="p-6 bg-dental-brown text-white">
                <h3 className="text-xl font-heading font-bold mb-2">Assuring Cleanliness</h3>
                <p className="text-sm text-white/90 mb-4">
                  Rigid 4-Step Sterilization process, assuring a safe & spotless clinic
                </p>
                <Button variant="secondary" size="sm" className="gap-2">
                  Learn More
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={aipsTechnology}
                  alt="AIPS Technology"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <CardContent className="p-6 bg-dental-brown text-white">
                <h3 className="text-xl font-heading font-bold mb-2">
                  Experience <span className="text-primary">AIPS</span>
                </h3>
                <p className="text-sm text-white/90 mb-4">
                  Our AI- Powered Sterilization (AIPS) Monitoring system from DORI, USA.
                  Exclusively at Clove.
                </p>
                <Button variant="secondary" size="sm" className="gap-2">
                  Learn More
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

{/* Google Reviews */}
<section className="py-16 bg-background">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-heading font-bold text-center mb-12">Google Reviews</h2>

    <div className="flex gap-6 overflow-x-auto scrollbar-hide max-w-6xl mx-auto">
      {/* Google rating card */}
      <Card className="flex-none flex flex-col items-center justify-center p-8 bg-gradient-to-br from-primary/10 to-background w-64 rounded-xl">
        <div className="w-16 h-16 mb-4">
          <img
            src="/public/google.png"  // replace with actual path of your uploaded PNG
            alt="Google Logo"
            className="w-full h-full object-contain"
          />
        </div>
        <p className="text-4xl font-heading font-bold mb-2">4.9</p>
        <p className="text-primary font-semibold">(1.6 Lakh +)</p>
        <p className="text-sm text-muted-foreground">Verified Google Ratings</p>
      </Card>

      {/* Individual reviews */}
      {[1, 2, 3].map((i) => (
        <Card key={i} className="flex-none p-6 w-72 rounded-xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-dental-beige flex items-center justify-center">
              <span className="text-xl">👤</span>
            </div>
            <div>
              <p className="font-semibold">Neha Singh</p>
              <div className="flex gap-1 mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-3 h-3 text-primary fill-primary" />
                ))}
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad.
          </p>
        </Card>
      ))}
    </div>
  </div>
</section>
      
{/* Find Us Across India */}
<section className="py-16 bg-dental-light">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-heading font-bold text-center mb-4">
      Find Us Across India
    </h2>

    <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
      With over 500 clinics across India, you're never too far from a Clove Dental clinic.
      Choose your preferred city to book an appointment.
    </p>

    {/* 30% LEFT — 70% RIGHT */}
    <div className="max-w-[1500px] mx-auto flex flex-col lg:flex-row gap-10">

      {/* LEFT SIDE — 30% WIDTH */}
      <div className="w-full lg:w-[30%] grid grid-cols-2 gap-6 min-w-0">
        {cities.map((city, index) => (
          <div
            key={index}
            className="bg-white border rounded-2xl px-5 py-5 shadow-sm flex items-center gap-4 box-border overflow-hidden min-w-0"
          >
            <img
              src={`/cities/${city.name.toLowerCase().replace(/[^a-z]/g, "")}.png`}
              alt={city.name}
              className="w-14 h-14 flex-shrink-0 object-contain"
            />

            {/* text container must be allowed to shrink — min-w-0 */}
            <div className="min-w-0">
              {/* responsive font sizes + allow wrapping */}
              <p className="font-semibold text-gray-800 text-sm sm:text-base whitespace-normal break-words">
                {city.name}
              </p>
              <p className="text-gray-600 text-xs sm:text-sm">{city.clinics} Clinics</p>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT SIDE — 70% WIDTH */}
      <div className="w-full lg:w-[70%] grid grid-cols-2 gap-6 min-w-0">
        {[clinicExterior, clinicExterior, clinicExterior, clinicExterior].map(
          (img, i) => (
            <div key={i} className="aspect-video rounded-xl overflow-hidden shadow min-w-0">
              <img
                src={img}
                alt="Clove Dental Clinic"
                className="w-full h-full object-cover transition-transform hover:scale-105"
              />
            </div>
          )
        )}
      </div>

    </div>
  </div>
</section>


{/* Anniversary Offer + FAQ */}
<section className="py-16 bg-background">
  <div className="container mx-auto px-4">
    <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

{/* Lead Form */}
<Card className="rounded-[24px] border border-[#F0E6DA] bg-[#FFF9F3] shadow-sm">
  <CardContent className="p-10">

    {/* Heading */}
    <h3 className="text-[22px] font-semibold text-[#333333] mb-3">
      Expert Guidance for Healthy Smiles
    </h3>

    {/* Subtext */}
    <p className="text-[14px] text-[#6B6B6B] leading-relaxed mb-6">
      Book your free consultation today and take the first step towards
      healthy, beautiful teeth.
    </p>

    {/* Form */}
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Name Input */}
      <input
        type="text"
        placeholder="Name"
        className="w-full h-[48px] px-4 rounded-full border border-[#E8DCCF] 
                   bg-white placeholder:text-[#AFAFAF] text-[14px] focus:outline-none"
      />

      {/* Mobile Number */}
      <input
        type="text"
        placeholder="Mobile Number"
        className="w-full h-[48px] px-4 rounded-full border border-[#E8DCCF] 
                   bg-white placeholder:text-[#AFAFAF] text-[14px] focus:outline-none"
      />

      {/* Checkbox */}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          className="w-4 h-4 mt-[3px] border border-gray-400 rounded"
        />

        <p className="text-[12px] text-[#777777] leading-snug">
          I agree to CLOVE Dental’s{" "}
          <span className="underline cursor-pointer">Terms</span> and{" "}
          <span className="underline cursor-pointer">Privacy Policy</span> and
          consent to contact via phone, email, or SMS.
        </p>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full h-[48px] bg-[#FF8A34] text-white rounded-full 
                   text-[15px] font-medium hover:opacity-90 transition"
      >
        Book a Free Consultation
      </button>
    </form>

  </CardContent>
</Card>


      {/* Right side FAQ remains untouched */}




            {/* Anniversary Plan + FAQ */}
            <div className="space-y-8">

{/* Anniversary Plan Section */}
<section className="py-10">
  <Card className="bg-dental-beige">
    <CardContent className="p-6">

      <h4 className="font-heading font-bold mb-4">
        Dental Health Plan–Anniversary Plan
      </h4>

      <ul className="space-y-3 text-sm">
        <li className="flex items-start gap-2">
          <span className="text-primary mt-1">•</span>
          <span>₹1,700 Treatment voucher redeemable against any dental procedure.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-primary mt-1">•</span>
          <span>₹1,000 additional voucher for any treatment (Only one voucher can be used per bill).</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-primary mt-1">•</span>
          <span>Unlimited dental consultations and 2D X-rays for an entire year.</span>
        </li>
      </ul>

      <div className="mt-6 flex items-center justify-between">
        <div>
          <p className="text-primary font-semibold text-sm mb-1">Special Offer</p>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-heading font-bold">₹ 399</span>
            <span className="text-sm line-through text-muted-foreground">₹5100</span>
          </div>
        </div>
        <Button>Buy Now</Button>
      </div>

    </CardContent>
  </Card>
</section>
  
              <div>
                <h3 className="text-2xl font-heading font-bold mb-6">
                  Frequently Asked Questions
                </h3>
                <Accordion type="single" collapsible className="space-y-2">
                  {faqs.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`faq-${index}`}
                      className="border rounded-lg px-4"
                    >
                      <AccordionTrigger className="hover:no-underline text-left text-sm">
                        {faq}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
                        tempor incididunt ut labore.
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dental-brown text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-5xl font-heading font-semibold mb-2">
                <span className="text-primary">clove</span>
                <span> :)</span>
              </h2>
              <p className="text-sm">D E N T A L</p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-sm hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm hover:text-primary transition-colors">
                Terms of service
              </a>
              <a href="#" className="text-sm hover:text-primary transition-colors">
                Accessibility
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/20 text-center text-xs text-white/70">
            All Rights Reserved - 2024, Clove Dental (a brand name of M/s. Star Dental Centre
            Private Limited). Managed by Unbxd
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Index;
