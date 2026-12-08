import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { IconButton } from './IconButton';

export function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === 'dark';
    const ariaLabel = isDark ? 'Activar tema claro' : 'Activar tema oscuro';

    return (
        <IconButton
            onClick={toggleTheme}
            aria-label={ariaLabel}
        >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </IconButton>
    );
}