import { BrowserRouter, Routes, Route } from 'react-router';
import MainLayout from '../layouts/MainLayout';
import {LandingPage} from "../pages/LandingPage.tsx";
import {LoginPage} from "../pages/LoginPage.tsx";
import {CatalogPage} from "../pages/CatalogPage.tsx";
import {BookDetailPage} from "../pages/BookDetailPage.tsx";
import {CheckoutPage} from "../pages/CheckoutPage.tsx";
import {ProfilePage} from "../pages/ProfilePage.tsx";
import {NotFoundPage} from "../pages/NotFoundPage.tsx";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route index element={<LandingPage />} />
                    <Route path="login" element={<LoginPage />} />
                    <Route path="books" element={<CatalogPage />} />
                    <Route
                        path="books/:id"
                        element={<BookDetailPage />}
                    />
                    <Route
                        path="checkout"
                        element={<CheckoutPage />}
                    />
                    <Route
                        path="profile"
                        element={<ProfilePage />}
                    />
                    <Route path="*" element={<NotFoundPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}