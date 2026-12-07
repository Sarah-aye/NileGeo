import Heading from "./heading";
import ContactForm from "@/components/ui/contactForm";

export default function ContactPage() {
  return (
    <div className="min-h-screen w-full bg-emerald-100 flex flex-col lg:flex-row items-stretch justify-between">
      {/* Left Column: Heading + Contact Form */}
      <div className="w-full lg:w-1/2 bg-emerald-100 flex flex-col justify-center px-6 py-12 lg:px-12">
        <Heading
          item="Let us connect"
          contactInfo="We are delighted to connect with you. Please fill the form below and we shall get back to you as soon as possible."
        />
        <ContactForm />
      </div>

      {/* Right Column: Full Viewport Height Map */}
      <div className="w-full lg:w-1/2 h-96 lg:h-screen overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3647.854101047069!2d31.59316801406069!3d4.839674366202986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x171281bacf1fa13f%3A0xcc86589d5b61e806!2sAtla-Bara%20B%2C%20Juba%2C%20South%20Sudan!5e1!3m2!1sen!2s!4v1796476118548!5m2!1sen!2s"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="NileGeo office location"
        />
      </div>
    </div>
  );
}
