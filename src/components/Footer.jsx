import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black/40 border-t border-white/5 py-10">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">

                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-bold text-white mb-2">Rajesh Kannan T</h3>
                        <p className="text-gray-400 text-sm">
                            AI Automation Engineer & Full Stack Developer
                        </p>
                    </div>

                    <div className="flex gap-6">
                        <a
                            href="https://github.com/Rajesh4312"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-neon-blue transition-colors"
                        >
                            <Github size={20} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/rajesh-kannan-t-0b10352a8"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-neon-blue transition-colors"
                        >
                            <Linkedin size={20} />
                        </a>
                        <a
                            href="mailto:rajeshkannan1572005@gmail.com"
                            className="text-gray-400 hover:text-neon-blue transition-colors"
                        >
                            <Mail size={20} />
                        </a>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 text-center text-gray-500 text-sm flex items-center justify-center gap-1">
                    <p>© {new Date().getFullYear()} Rajesh Kannan T. All rights reserved.</p>
                    <span className="hidden sm:inline">|</span>
                    <p className="flex items-center gap-1">
                        Made with <Heart size={14} className="text-red-500 fill-red-500" /> in React & Tailwind
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
