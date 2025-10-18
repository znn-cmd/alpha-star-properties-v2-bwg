'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaLinkedin, FaEnvelope } from 'react-icons/fa';

interface TeamCardProps {
  member: {
    name: string;
    position: string;
    image: string;
    linkedin?: string;
    email?: string;
  };
  index: number;
}

export default function TeamCard({ member, index }: TeamCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-white b-radius overflow-hidden border border-neutral hover:border-secondary hover:shadow-xl transition-all duration-300"
    >
      <div className="relative h-80 bg-light overflow-hidden">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-6 bg-white">
        <h3 className="text-lg font-bold text-primary mb-1 uppercase tracking-wide group-hover:text-secondary transition-colors">{member.name}</h3>
        <p className="text-subtext text-sm mb-4 uppercase tracking-wider">{member.position}</p>
        <div className="flex gap-3">
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 border border-neutral hover:border-secondary hover:bg-secondary/5 rounded-full flex items-center justify-center transition-all duration-300 group/btn"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="text-primary group-hover/btn:text-secondary transition-colors" size={18} />
            </a>
          )}
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="w-11 h-11 border border-neutral hover:border-green hover:bg-green/5 rounded-full flex items-center justify-center transition-all duration-300 group/btn"
              aria-label="Email"
            >
              <FaEnvelope className="text-primary group-hover/btn:text-green transition-colors" size={18} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

