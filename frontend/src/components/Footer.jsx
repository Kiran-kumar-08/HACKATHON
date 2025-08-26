import React from 'react';
import { useTheme } from './ThemeContext';
import { Link } from 'react-router-dom';

// Full SVG icon components
const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);
const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);
const AutoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const Footer = () => {
    const { setTheme } = useTheme();

    return (
        <footer className="mt-auto text-gray-200 bg-gradient-to-r from-[#0f0c29] via-[#24243e] to-[#0f0c29]">
            <div className="container mx-auto px-6 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    
                    <div> {/* Column 1 */}
                        <h2 className="text-2xl font-bold uppercase tracking-wider text-white">
                            OPTIMIZER
                        </h2>
                        <p className="mt-2 text-sm text-gray-300">
                            Stock analysis and QAOA Tool
                        </p>
                        <div className="mt-4 text-xs text-gray-400 space-y-1">
                            <p>© {new Date().getFullYear()} StackZy Ltd</p>
                            <p>Made with ❤️ in SRKR.</p>
                        </div>
                    </div>

                    <div> {/* Column 2 */}
                        <h3 className="font-semibold text-white">Team</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><Link to="/about" className="text-gray-300 hover:text-pink-400">About us</Link></li>
                            <li><Link to="/support" className="text-gray-300 hover:text-pink-400">Support</Link></li>
                        </ul>
                    </div>

                    <div> {/* Column 3 */}
                        <h3 className="font-semibold text-white">Theme</h3>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li onClick={() => setTheme('light')} className="flex items-center text-gray-300 cursor-pointer hover:text-pink-400">
                                <SunIcon /> <span className="ml-2">Light</span>
                            </li>
                            <li onClick={() => setTheme('dark')} className="flex items-center text-gray-300 cursor-pointer hover:text-pink-400">
                                <MoonIcon /> <span className="ml-2">Dark</span>
                            </li>
                            <li onClick={() => setTheme('auto')} className="flex items-center text-gray-300 cursor-pointer hover:text-pink-400">
                                <AutoIcon /> <span className="ml-2">Auto</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <hr className="my-8 h-px bg-gradient-to-r from-transparent via-pink-500 to-transparent border-0" />

                <div className="flex flex-col sm:flex-row justify-center items-center text-center text-xs text-gray-400 sm:gap-6">
                    <p>
                        Data provided by StackZy Technologies Pvt Ltd
                    </p>
                    <Link to="/terms" className="underline hover:text-pink-400 mt-4 sm:mt-0">
                        Terms & Privacy.
                    </Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;