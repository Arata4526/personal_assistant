import React from 'react';
import { RESUME_CONTENT } from '../constants';
import { Mail, Phone, MapPin, Briefcase, GraduationCap, Globe, Zap, Music, FileText } from 'lucide-react';

interface ResumeProps {
  language: 'en' | 'fr';
}

const Resume: React.FC<ResumeProps> = ({ language }) => {
  const data = RESUME_CONTENT[language];

  return (
    <div className="bg-white shadow-2xl overflow-hidden max-w-4xl mx-auto min-h-screen flex flex-col font-sans mb-10">
      
      {/* Main Content Area */}
      <div className="flex flex-col md:flex-row flex-grow">
        {/* Left Column - Teal Background */}
        <div className="md:w-1/3 bg-[#2ebea4] text-white p-8 flex flex-col gap-8 relative overflow-hidden">
          
          {/* Decorative Circle for Photo */}
          <div className="relative z-10 flex justify-center mb-4">
               <div className="w-40 h-40 rounded-full bg-gray-200 border-4 border-white overflow-hidden shadow-lg">
                  <img 
                      src="https://picsum.photos/400/400" 
                      alt="Alexis Bousquet" 
                      className="w-full h-full object-cover"
                  />
               </div>
          </div>

          {/* Header */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold uppercase leading-tight mb-2 tracking-wider">
              {data.name.split(' ')[0]}<br/>
              {data.name.split(' ')[1]}
            </h1>
            <div className="w-20 h-1 bg-white mx-auto md:mx-0 mb-4 opacity-80"></div>
          </div>

          {/* Intro */}
          <p className="text-sm leading-relaxed opacity-95">
              {data.summary}
          </p>

          {/* Contact Info (Sidebar) */}
          <div className="space-y-4 text-sm mt-4">
              <h3 className="text-xl font-bold uppercase tracking-widest mb-4 border-b border-white/30 pb-2">{data.labels.contact}</h3>
              
              <div className="flex items-center gap-3">
                  <Phone size={18} />
                  <span>{data.contact.phone}</span>
              </div>
               <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 flex-shrink-0" />
                  <span>{data.contact.address}</span>
              </div>
               <div className="flex items-center gap-3">
                  <Mail size={18} />
                  <span className="break-all text-xs">{data.contact.email}</span>
              </div>
          </div>

          {/* Competences */}
          <div className="mt-4">
               <h3 className="text-xl font-bold uppercase tracking-widest mb-4 border-b border-white/30 pb-2">{data.labels.skills}</h3>
               <ul className="list-disc list-inside space-y-2 text-sm">
                  {data.skills.map((skill, idx) => (
                      <li key={idx}>{skill}</li>
                  ))}
               </ul>
          </div>

          {/* Languages */}
          <div className="mt-4">
               <h3 className="text-xl font-bold uppercase tracking-widest mb-4 border-b border-white/30 pb-2">{data.labels.languages}</h3>
               <ul className="space-y-2 text-sm">
                  {data.languages.map((lang, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                          <Globe size={14} />
                          {lang}
                      </li>
                  ))}
               </ul>
          </div>

           {/* Interests */}
           <div className="mt-4">
               <h3 className="text-xl font-bold uppercase tracking-widest mb-4 border-b border-white/30 pb-2">{data.labels.interests}</h3>
               {data.interests.map((interest, idx) => (
                   <div key={idx} className="mb-4">
                       <div className="font-bold uppercase text-sm mb-1">{interest.title}</div>
                       {interest.period && <div className="text-xs opacity-75 mb-2">{interest.period}</div>}
                       <ul className="list-disc list-inside text-xs opacity-90 space-y-1">
                           {interest.details.map((detail, dIdx) => (
                               <li key={dIdx}>{detail}</li>
                           ))}
                       </ul>
                   </div>
               ))}
          </div>

        </div>

        {/* Right Column - White Background */}
        <div className="md:w-2/3 bg-gray-50 p-8 md:p-12 text-gray-800 flex flex-col">
          
          {/* Formations */}
          <section className="mb-10">
              <h2 className="text-2xl font-bold uppercase tracking-widest text-gray-700 mb-6 flex items-center gap-2">
                  <GraduationCap className="text-[#2ebea4]" />
                  {data.labels.education}
              </h2>
              <hr className="border-gray-300 mb-6" />

              <div className="space-y-6">
                  {data.education.map((edu, idx) => (
                      <div key={idx}>
                          <h3 className="font-bold text-lg text-gray-800">{edu.degree}</h3>
                          <div className="text-[#2ebea4] font-semibold text-sm uppercase tracking-wide mb-1">
                              {edu.institution}, {edu.period}
                          </div>
                          {edu.details.length > 0 && (
                              <ul className="list-disc list-inside text-gray-600 text-sm mt-2">
                                  {edu.details.map((d, i) => <li key={i}>{d}</li>)}
                              </ul>
                          )}
                      </div>
                  ))}
              </div>
          </section>

          {/* Experiences */}
          <section className="mb-10">
              <h2 className="text-2xl font-bold uppercase tracking-widest text-gray-700 mb-6 flex items-center gap-2">
                  <Briefcase className="text-[#2ebea4]" />
                  {data.labels.experience}
              </h2>
              <hr className="border-gray-300 mb-6" />

              <div className="space-y-8">
                  {data.experience.map((exp, idx) => (
                      <div key={idx}>
                          <h3 className="font-bold text-lg text-gray-800">{exp.role}</h3>
                          <div className="text-[#2ebea4] font-semibold text-sm uppercase tracking-wide mb-1">
                              {exp.company}, {exp.period}
                          </div>
                          {exp.details.length > 0 && (
                              <ul className="list-disc list-inside text-gray-600 text-sm mt-2 space-y-1">
                                  {exp.details.map((d, i) => <li key={i}>{d}</li>)}
                              </ul>
                          )}
                      </div>
                  ))}
              </div>
          </section>

          {/* Hobbies Footer */}
          <section className="mt-auto pt-6 border-t border-gray-300">
              <div className="flex items-center gap-2 text-gray-700 font-bold uppercase tracking-widest">
                  <Music size={20} className="text-[#2ebea4]" />
                  {data.labels.hobbies} : 
                  <span className="font-normal normal-case text-gray-600 ml-2">
                      Guitare / Triathlon / Voyages
                  </span>
              </div>
          </section>
        </div>
      </div>

      {/* Cover Letter Section */}
      <div className="bg-gray-100 p-8 md:p-12 border-t border-gray-200">
        <h2 className="text-2xl font-bold uppercase tracking-widest text-gray-700 mb-6 flex items-center gap-2">
             <FileText className="text-[#2ebea4]" />
             {data.labels.coverLetter}
        </h2>
        <div className="bg-white p-8 rounded-lg shadow-sm text-gray-700 leading-relaxed whitespace-pre-line border border-gray-200">
             {data.coverLetter.content.join('\n')}
        </div>
      </div>

      {/* Footer Contact Info */}
      <div className="bg-[#2a2a2a] text-white p-8 md:p-12">
           <h2 className="text-xl font-bold uppercase tracking-widest mb-6 border-b border-gray-600 pb-4 text-[#2ebea4]">
               {data.labels.contact}
           </h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#2ebea4]">
                        <Phone size={20} />
                    </div>
                    <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wide">Phone</div>
                        <div className="font-medium">{data.contact.phone}</div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#2ebea4]">
                        <Mail size={20} />
                    </div>
                    <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wide">Email</div>
                        <div className="font-medium">{data.contact.email}</div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#2ebea4]">
                        <MapPin size={20} />
                    </div>
                    <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wide">Address</div>
                        <div className="font-medium">{data.contact.address}</div>
                    </div>
                </div>
           </div>
      </div>
    </div>
  );
};

export default Resume;
