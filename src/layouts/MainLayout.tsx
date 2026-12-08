import { Outlet } from 'react-router';
import { Navbar } from '../components/common/navbar/Navbar';

export default function MainLayout() {
    return (
        <div className="main-layout">
            <Navbar />

            <main className="main-content">
                <Outlet />
            </main>

            <footer>Relatos de Papel</footer>
        </div>
    );
}