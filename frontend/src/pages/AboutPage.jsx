// src/pages/AboutPage.jsx

import React from "react";
import { Phone, Mail } from "lucide-react"; // Icons

const teamMembers = [
  {
    name: "MURALI",
    regNo: "23B91A5435",
    phone: "+91 9063453458",
    email: "muralinaga826@gmail.com",
    avatar: "/team/face.jpeg",
    role: "Team Leader",
  },
  {
    name: "KIRAN KUMAR",
    regNo: "23B91A5457",
    phone: "+91 7993282746",
    email: "gottakirankumar@gmail.com",
    avatar: "/team/face.jpeg",
    role: "",
  },
  {
    name: "MANU SAVIOUR",
    regNo: "23B91A5456",
    phone: "+91 6305748682",
    email: "manusaviour5@gmail.com",
    avatar: "/team/face.jpeg",
    role: "",
  },
  {
    name: "CHARITHA",
    regNo: "23B91A5441",
    phone: "+91 9963407459",
    email: "saicharitha483@gmail.com",
    avatar: "/images/team/ghibli_boy_glasses.png",
    role: "",
  },
  {
    name: "NIKITHA",
    regNo: "23B91A5420",
    phone: "+91 8919997426",
    email: "nikithabodda367@gmail.com",
    avatar: "/images/team/ghibli_boy_1.png",
    role: "",
  },
  {
    name: "SHARMILA",
    regNo: "23B91A5446",
    phone: "+91 8247726059",
    email: "sharmiladoddipatla@gmail.com",
    avatar: "/images/team/ghibli_boy_2.png",
    role: "",
  },
];

const AboutPage = () => {
  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 md:p-8 text-gray-300">
      <h1 className="text-4xl sm:text-5xl font-bold text-center mb-8 text-white drop-shadow-[0_0_8px_rgba(236,72,153,0.5)]">
        Meet Our StackZy Partners
      </h1>
      <p className="text-center text-gray-400 mb-12 max-w-3xl mx-auto">
        Our diverse team from S.R.K.R.E.C,Bhimavaram, A.P, brings
        together expertise in quantum computing, finance, and software
        development to power the Portfolio Optimizer.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 hover:border-pink-500 transition-colors duration-300 text-center"
          >
            <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 border-2 border-pink-400">
              <img
                src={member.avatar}
                alt={member.name}
                className="object-cover w-full h-full"
              />
            </div>
            <h3 className="text-xl font-bold text-white mb-1">
              {member.name}
            </h3>
            {member.role && (
              <p className="text-pink-400 font-medium mb-2">{member.role}</p>
            )}
            <p className="text-sm text-gray-400 mb-1">Reg No: {member.regNo}</p>

            {/* Phone with clickable link */}
            <p className="flex items-center justify-center gap-2 text-sm text-gray-300 mb-1">
              <Phone size={16} className="text-pink-400" />
              <a
                href={`tel:${member.phone}`}
                className="hover:text-pink-400 transition"
              >
                {member.phone}
              </a>
            </p>

            {/* Email with clickable link */}
            <p className="flex items-center justify-center gap-2 text-sm text-gray-300">
              <Mail size={16} className="text-pink-400" />
              <a
                href={`mailto:${member.email}`}
                className="hover:text-pink-400 transition"
              >
                {member.email}
              </a>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutPage;
