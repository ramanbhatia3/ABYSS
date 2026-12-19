import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const Navbar = ({ isDark, onToggleTheme }) => {
    const { pathname } = useLocation();

    const navLinkClass = (isActive) =>
        `text-sm font-medium transition-colors ${
            isActive
                ? 'text-neutral-900 dark:text-neutral-100'
                : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
        }`;

    return (
        <nav className='sticky top-0 z-50 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-lg py-2 border-b border-black/5 dark:border-white/5 transition-colors duration-300'>
            <div className="max-w-[750px] mx-auto w-[92%] px-2 flex items-center justify-between">
                <div className='flex items-center gap-6'>
                    <Link to="/" className='flex items-center'>
                        <img src="/logo.png" alt="Raman" className='w-10 h-10 rounded-full object-cover border border-black/10 dark:border-white/10 transition-transform hover:scale-95' />
                    </Link>

                    <div className='flex gap-5'>
                        <Link to="/projects" className={navLinkClass(pathname.startsWith('/projects'))}>Projects</Link>
                        <Link to="/blogs" className={navLinkClass(pathname.startsWith('/blogs'))}>Blogs</Link>
                    </div>
                </div>

                <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            </div>
        </nav>
    );
};

export default Navbar;