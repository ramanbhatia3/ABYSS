import { useState, useEffect, useCallback } from 'react';
import { FiFileText, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { GitHubCalendar } from 'react-github-calendar';
import SkillItem from './SkillItem';
import { heroSkills } from '../data/projects';

const getCalendarConfig = () => {
    if (typeof window === 'undefined') {
        return { days: 300, blockSize: 10, blockMargin: 5 };
    }
    if (window.innerWidth < 640) {
        return { days: 150, blockSize: 8, blockMargin: 5 };
    }
    if (window.innerWidth < 768) {
        return { days: 240, blockSize: 9, blockMargin: 4 };
    }
    return { days: 300, blockSize: 10, blockMargin: 5 };
};

const Hero = ({ isDark }) => {
    const [calendarConfig, setCalendarConfig] = useState(getCalendarConfig);

    useEffect(() => {
        const handleResize = () => setCalendarConfig(getCalendarConfig());
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const transformCalendarData = useCallback(
        (data) => data.slice(-calendarConfig.days),
        [calendarConfig.days]
    );

    return (
        <header className='mt-4 sm:mt-8'>
            <div className='flex flex-col gap-5'>
                <div className='flex items-center gap-5'>
                    <img
                        src="/logo.png"
                        alt="Raman"
                        className="w-24 h-24 rounded-full border border-black/10 dark:border-white/10 shrink-0 bg-[#fde047] dark:bg-blue-300 object-cover"
                    />

                    <div className='flex flex-col gap-1'>
                        <h1 className='text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight'>
                            Ramandeep Bhatia
                        </h1>
                        <p className='text-sm font-semibold sm:text-base text-neutral-500 dark:text-neutral-400'>
                            Full Stack Developer · Engineer
                        </p>
                    </div>
                </div>

                <p className='text-[14px] font-medium text-neutral-600 dark:text-neutral-400 leading-relaxed mt-2 max-w-[600px]'>
                    Hey there. I'm a final year Computer Science student and I love building interactive web apps using MERN Stack along with Tailwind CSS. Always eager to learn more.
                </p>

                <div className='flex flex-col sm:flex-row gap-3 mt-2'>
                    <a
                        href="#"
                        className='inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs font-semibold border border-black/10 dark:border-white/10 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-[#1a1a1a] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:-translate-y-0.5 transition-all duration-300'
                    >
                        <FiFileText size={14} />
                        Resume
                    </a>
                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=bhatia3r@gmail.com"
                        target="_blank"
                        rel="noreferrer"
                        className='inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs font-semibold border border-transparent bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-85 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:-translate-y-0.5 transition-all duration-300'
                    >
                        <FiMail size={14} />
                        Get in touch
                    </a>
                </div>

                <div className='flex gap-4 mt-2 text-neutral-500 dark:text-neutral-400'>
                    <a
                        href="https://www.github.com/ramanbhatia3"
                        target='_blank'
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-all hover:-translate-y-1"
                    >
                        <FiGithub size={18} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/ramandeep-bhatia-78b792287/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                        className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-all hover:-translate-y-1"
                    >
                        <FiLinkedin size={18} />
                    </a>
                    <a
                        href="#"
                        aria-label="X (Twitter)"
                        className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-all hover:-translate-y-1"
                    >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 4.076H5.022z" />
                        </svg>
                    </a>
                </div>
            </div>

            <div className='mt-10 pt-8 border-t border-black/10 dark:border-white/10'>
                <p className='text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-widest mb-6'>
                    Skills
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                    {heroSkills.map((skill) => (
                        <SkillItem
                            key={skill.name}
                            color={skill.color}
                            colorClass={skill.colorClass}
                            name={skill.name}
                        />
                    ))}
                </div>
            </div>

            <div className='mt-8 py-8 border-t border-b border-black/10 dark:border-white/10'>
                <p className='text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-widest mb-6'>
                    GitHub Contributions
                </p>

                <div className='w-full flex justify-center'>
                    <GitHubCalendar
                        username="ramanbhatia3"
                        colorScheme={isDark ? 'dark' : 'light'}
                        blockSize={calendarConfig.blockSize}
                        blockMargin={calendarConfig.blockMargin}
                        fontSize={10}
                        transformData={transformCalendarData}
                    />
                </div>
            </div>
        </header>
    );
};

export default Hero;