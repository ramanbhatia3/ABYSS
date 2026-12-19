import { FiSun, FiMoon } from 'react-icons/fi';

const ThemeToggle = ({ isDark, onToggle }) => {
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className='p-2 font-medium text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-[#1a1a1a] rounded-full cursor-pointer hover:bg-neutral-200 dark:hover:bg-[#222] transition-colors border border-black/10 dark:border-white/10'
        >
            {isDark ? <FiSun size={15} /> : <FiMoon size={15} />}
        </button>
    );
};

export default ThemeToggle;