import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { CatalogPage } from './pages/catalog-page/catalog-page';
import { ProductDetailPage } from './pages/product-detail-page/product-detail-page';
import { LoginPage } from './pages/login-page/login-page';
import { RegisterPage } from './pages/register-page/register-page';
import { RentalCartPage } from './pages/rental-cart-page/rental-cart-page';
import { MyRentalsPage } from './pages/my-rentals-page/my-rentals-page';
import { AdminDashboardPage } from './pages/admin-dashboard-page/admin-dashboard-page';
import { AboutPage } from './pages/about-page/about-page';
import { ContactPage } from './pages/contact-page/contact-page';
import { ProfilePage } from './pages/profile-page/profile-page';
import { ConfirmationPage } from './pages/confirmation-page/confirmation-page';
import { FaqPage } from './pages/faq-page/faq-page';
import { NotFoundPage } from './pages/not-found-page/not-found-page';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'FootRent – izposoja nogometne opreme' },
  { path: 'katalog', component: CatalogPage, title: 'Katalog | FootRent' },
  { path: 'oprema', component: ProductDetailPage, title: 'Oprema | FootRent' },
  { path: 'prijava', component: LoginPage, title: 'Prijava | FootRent' },
  { path: 'registracija', component: RegisterPage, title: 'Registracija | FootRent' },
  { path: 'kosarica', component: RentalCartPage, title: 'Košarica | FootRent' },
  { path: 'moje-izposoje', component: MyRentalsPage, title: 'Moje izposoje | FootRent' },
  { path: 'profil', component: ProfilePage, title: 'Moj profil | FootRent' },
  { path: 'potrditev', component: ConfirmationPage, title: 'Rezervacija oddana | FootRent' },
  { path: 'admin', component: AdminDashboardPage, title: 'Administracija | FootRent' },
  { path: 'o-nas', component: AboutPage, title: 'O nas | FootRent' },
  { path: 'kontakt', component: ContactPage, title: 'Kontakt | FootRent' },
  { path: 'pogosta-vprasanja', component: FaqPage, title: 'Pogosta vprašanja | FootRent' },
  { path: '**', component: NotFoundPage, title: 'Stran ne obstaja | FootRent' },
];
