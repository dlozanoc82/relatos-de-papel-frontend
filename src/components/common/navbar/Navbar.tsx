import {useState} from 'react';
import {Menu} from 'lucide-react';
import {Container} from '../../ui/Container';
import {IconButton} from '../../ui/IconButton';
import {Logo} from '../Logo';
import {NavLinks} from './NavLinks';
import {NavActions} from './NavActions';
import {MobileMenu} from './MobileMenu';

interface MobileMenuToggleProps {
    isOpen: boolean;
    onOpen: () => void;
}

function MobileMenuToggle({isOpen, onOpen}: MobileMenuToggleProps) {
    return (
        <div className="navbar-menu-toggle">
            <IconButton
                onClick={onOpen}
                aria-label="Abrir menú"
                aria-expanded={isOpen}
                aria-haspopup="dialog"
            >
                <Menu size={24}/>
            </IconButton>
        </div>
    );
}

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <header className="navbar">
                <Container>
                    <div className="navbar-content">
                        <div className="navbar-brand">
                            <MobileMenuToggle
                                isOpen={isMenuOpen}
                                onOpen={() => setIsMenuOpen(true)}
                            />

                            <Logo/>
                        </div>

                        <NavLinks/>
                        <NavActions/>
                    </div>
                </Container>
            </header>

            <MobileMenu
                isOpen={isMenuOpen}
                onClose={() => setIsMenuOpen(false)}
            />
        </>
    );
}