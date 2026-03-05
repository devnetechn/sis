"use client";
import { useState, useRef, useEffect } from "react";
import { FaRobot, FaTimes, FaPaperPlane } from "react-icons/fa";

const schoolData = {
  programs: [
    "Preschool",
    "Elementary",
    "Junior High School",
    "Senior High School",
    "College",
  ],
  degreePrograms: [
    "Bachelor of Elementary Education",
    "Bachelor of Secondary Education (English, Math, Filipino, Science)",
    "Bachelor of Physical Education",
    "Bachelor of Technical-Vocational Teacher Education",
    "BS Information Technology",
    "BS Criminology",
    "BS Psychology",
    "BS Social Work",
    "BS Midwifery",
    "BS Business Administration (Marketing, Financial, HR Management)",
    "BS Office Administration",
    "BS Hospitality Management",
    "BS Tourism Management",
    "Associate in Computer Technology (2-year)",
  ],
  contact: {
    phone: "09560369408",
    email: "stratford.edu.ph",
    address: "J. Catolico Avenue, Lagao 9500, General Santos City",
    facebook: "facebook.com/stratfordian",
  },
  faculty: [
    "Dr. Jose Lorde Villamor — School Director",
    "Dr. Meg Estorninos — School Dean",
    "Ms. Angelica Dela Peña — IT Department Head",
    "Mr. Norajed Maguid — Professor",
  ],
};

function getResponse(input) {
  const q = input.toLowerCase();

  if (q.match(/hi|hello|hey|kumusta|musta|good (morning|afternoon|evening)/)) {
    return "Hello! 👋 Welcome to Stratford International School! I'm SIS Bot, your virtual assistant. How can I help you today? You can ask me about our programs, admissions, contact info, faculty, or anything about SIS!";
  }

  if (q.match(/program|course|offer|strand|track|available/)) {
    if (q.match(/college|degree|bachelor|bs |associate/)) {
      return `🎓 **College Programs:**\n\n${schoolData.degreePrograms.map((p) => `• ${p}`).join("\n")}\n\nWould you like to know more about a specific program?`;
    }
    return `📚 **We offer the following programs:**\n\n${schoolData.programs.map((p) => `• ${p}`).join("\n")}\n\nOur College offers 14 degree programs and 1 associate program. Type "college programs" to see the full list!`;
  }

  if (q.match(/enroll|admission|apply|register|requirements|how to/)) {
    return `📝 **Admissions Information:**\n\nTo enroll at Stratford International School:\n\n1. Visit our campus at ${schoolData.contact.address}\n2. Call us at ${schoolData.contact.phone}\n3. Email us at ${schoolData.contact.email}\n4. Visit our Facebook page: ${schoolData.contact.facebook}\n\nEnrollment is currently open! We'd love to have you join the SIS family! 🎉`;
  }

  if (q.match(/contact|phone|number|email|address|location|where|san|asa/)) {
    return `📍 **Contact Information:**\n\n• Address: ${schoolData.contact.address}\n• Phone: ${schoolData.contact.phone}\n• Email: ${schoolData.contact.email}\n• Facebook: ${schoolData.contact.facebook}\n\nFeel free to reach out anytime!`;
  }

  if (q.match(/faculty|teacher|professor|instructor|staff|director|dean/)) {
    return `👩‍🏫 **Our Faculty:**\n\n${schoolData.faculty.map((f) => `• ${f}`).join("\n")}\n\nOur experienced educators are dedicated to providing quality education!`;
  }

  if (q.match(/tuition|fee|cost|price|magkano|pila|bayad/)) {
    return "💰 For tuition fees and payment details, please contact our Registrar's Office:\n\n• Phone: 09560369408\n• Visit us at: J. Catolico Avenue, Lagao 9500, General Santos City\n\nWe also offer scholarship programs for qualified students!";
  }

  if (q.match(/scholar|discount|promo/)) {
    return "🎓 SIS offers scholarship opportunities for academically excellent and deserving students! For details on our scholarship programs, please contact our admissions office at 09560369408.";
  }

  if (q.match(/it|information technology|computer/)) {
    return "💻 **BS Information Technology**\n\nOur BSIT program prepares students for careers in software development, network administration, database management, and more. We also offer a 2-year Associate in Computer Technology program!\n\nOur IT Department is headed by Ms. Angelica Dela Peña (Masters of Multimedia System Development).";
  }

  if (q.match(/criminology|crimin/)) {
    return "🔍 **BS Criminology**\n\nOur Criminology program prepares students for careers in law enforcement, criminal investigation, and forensic science. Graduates are eligible to take the Criminologist Licensure Examination.";
  }

  if (q.match(/business|admin|bsba|marketing|financial|hr/)) {
    return "📊 **BS Business Administration**\n\nAvailable majors:\n• Marketing Management\n• Financial Management\n• Human Resource Development Management\n\nWe also offer BS Office Administration for those interested in office management careers!";
  }

  if (q.match(/hospitality|tourism|hotel|travel/)) {
    return "🏨 **Hospitality & Tourism Programs:**\n\n• BS Hospitality Management\n• BS Tourism Management\n\nThese programs prepare students for exciting careers in the hospitality and tourism industry!";
  }

  if (q.match(/education|teacher|teaching|educ/)) {
    return "📖 **Education Programs:**\n\n• Bachelor of Elementary Education\n• Bachelor of Secondary Education (English, Math, Filipino, Science)\n• Bachelor of Physical Education\n• Bachelor of Technical-Vocational Teacher Education\n\nBecome a licensed professional teacher with SIS!";
  }

  if (q.match(/thank|salamat|thanks/)) {
    return "You're welcome! 😊 If you have more questions, feel free to ask anytime. See you at Stratford International School! 🎓";
  }

  if (q.match(/bye|goodbye|see you/)) {
    return "Goodbye! 👋 Thank you for your interest in Stratford International School. We hope to see you soon! 🎓";
  }

  return "🤔 I'm not sure about that, but I'd love to help! You can ask me about:\n\n• **Programs** — our academic offerings\n• **College** — degree programs\n• **Admissions** — how to enroll\n• **Contact** — phone, email, address\n• **Faculty** — our teachers\n• **Tuition** — fees and scholarships\n\nOr contact us directly at 09560369408!";
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi! 👋 I'm **SIS Bot**, your virtual assistant for Stratford International School. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { from: "user", text: userMsg }]);
    setTyping(true);

    setTimeout(() => {
      const response = getResponse(userMsg);
      setMessages((prev) => [...prev, { from: "bot", text: response }]);
      setTyping(false);
    }, 600 + Math.random() * 800);
  };

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 bg-primary hover:bg-dark animate-bounce"
        >
          <FaRobot className="text-secondary text-2xl" />
        </button>
      )}

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 animate-[slideUp_0.3s_ease-out]"
          style={{ height: "520px", maxHeight: "calc(100vh - 140px)" }}
        >
          {/* Header */}
          <div className="bg-primary text-white p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
              <FaRobot className="text-dark text-lg" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-sm">SIS Bot</div>
              <div className="text-xs text-white/70 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full inline-block"></span>
                Online — Ask me anything!
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white transition-colors">
              <FaTimes size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line ${
                    msg.from === "user"
                      ? "bg-primary text-white rounded-br-sm"
                      : "bg-white text-gray-700 shadow-sm border border-gray-100 rounded-bl-sm"
                  }`}
                  dangerouslySetInnerHTML={{
                    __html: msg.text
                      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                      .replace(/\n/g, "<br/>"),
                  }}
                />
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm border border-gray-100">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Type your question..."
                className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                onClick={send}
                className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-dark transition-colors"
              >
                <FaPaperPlane size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
