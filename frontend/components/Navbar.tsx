'use client';

import Link from "next/link";
import { useState } from "react";
import Button from "@/components/Button";
import { ROUTES } from "@/lib/config/constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { Menu, X, LogOut } from "lucide-react";
import Logo from "@/components/Logo";

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: ROUTES.home, label: "Inicio" },
    { href: ROUTES.pets, label: "Mascotas" },
    { href: ROUTES.appointments, label: "Citas" },
  ];

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="font-sans sticky top-0 z-50 w-full border-b border-foreground/10 bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 font-sans">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <div className="text-base flex items-center gap-8 font-medium">
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground hover:text-primary transition"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Call to Action - Desktop */}
          <div className="hidden md:flex items-center">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-foreground">
                  Hola, <span className="text-primary font-bold">{user?.username}</span>
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={logout}
                  icon={LogOut}
                >
                  Salir
                </Button>
              </div>
            ) : (
              <Link href={ROUTES.login}>
                <Button variant="primary" size="sm">
                  Iniciar Sesión
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            icon={isMobileMenuOpen ? X : Menu}
            iconOnly
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden"
            aria-label="Toggle menu"
          />
        </div>

      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`
          fixed top-0 right-0 bottom-0 w-[280px] bg-white z-50
          md:hidden transform transition-transform duration-300 ease-in-out
          shadow-2xl
          ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">

          {/* Header del menú mobile */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Logo textSize="text-lg" iconSize={20} />
            </div>
            <Button
              variant="ghost"
              size="sm"
              icon={X}
              iconOnly
              onClick={closeMobileMenu}
              aria-label="Cerrar menú"
            />
          </div>

          {/* User Info (Mobile) */}
          {isAuthenticated && (
            <div className="px-6 py-4 bg-bg-soft border-b border-gray-100">
              <p className="text-sm text-foreground/60 mb-1">Bienvenido</p>
              <p className="text-base font-semibold text-primary">{user?.username}</p>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="flex-1 px-4 py-6 overflow-y-auto">
            <div className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="block px-4 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Mobile Auth Button */}
          <div className="p-6 border-t border-gray-100">
            {isAuthenticated ? (
              <Button
                variant="secondary"
                size="md"
                icon={LogOut}
                className="w-full"
                onClick={() => {
                  logout();
                  closeMobileMenu();
                }}
              >
                Cerrar Sesión
              </Button>
            ) : (
              <Link href={ROUTES.login} onClick={closeMobileMenu}>
                <Button variant="primary" size="md" className="w-full">
                  Iniciar Sesión
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}