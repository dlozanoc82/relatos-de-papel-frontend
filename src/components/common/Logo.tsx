import { BookOpen } from 'lucide-react';
import { Link } from 'react-router';

export function Logo() {
    return (
        <Link to="/" className="logo">
            <BookOpen size={32} aria-hidden="true" />
            <div>
                <span className="logo-title">Relatos de Papel</span>
                <span className="logo-subtitle">Tu librería online</span>
            </div>
        </Link>
    );
}