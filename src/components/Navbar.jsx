import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Experience', href: '#internship' }, // Updated to point to Internship/Experience
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed top-4 left-0 w-full z-50 transition-all duration-300 px-4 flex justify-center`}>
            <div className={`w-full max-w-5xl glass rounded-full px-6 py-3 flex justify-between items-center border border-white/10 shadow-lg ${scrolled ? 'bg-deep-dark/80 backdrop-blur-xl' : 'bg-white/5 backdrop-blur-md'}`}>

                {/* Logo */}
                <a href="#" className="text-2xl font-bold tracking-tighter">
                    <span className="text-white">RK</span><span className="text-neon-blue">T</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-gray-300 hover:text-white hover:text-shadow-neon transition-all duration-300 text-sm font-medium"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Right Side (Theme Toggle / Mobile Menu) */}
                <div className="flex items-center gap-4">
                    <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors">
                        <Moon size={20} />
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white focus:outline-none"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="absolute top-20 left-4 right-4 glass rounded-2xl p-5 flex flex-col space-y-4 animate-fade-in-down md:hidden border border-white/10">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-gray-300 hover:text-neon-blue block py-2 text-center font-medium"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
