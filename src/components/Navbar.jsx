"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaBus, FaBars, FaTimes, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { useSession, signOut } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const isLoggedIn = !!session?.user;
  const user = session?.user;
  const role = user?.role || "user";
  const profileRoute = `/dashboard/${role}/profile`;
  const avatar = user?.image || `https://ui-avatars.com/api/?background=2563eb&color=fff&name=${encodeURIComponent(user?.name || "U")}`;

  useEffect(() => {
    const close = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const closeAll = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const handleLogout = async () => {
    clearToken();
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          closeAll();
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  const links = [
    { href: "/", label: "Home" },
    { href: "/tickets", label: "All Tickets" },
    ...(isLoggedIn ? [{ href: "/dashboard", label: "Dashboard" }] : []),
  ];

  const active = (href) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4">
      <div className="relative flex h-16 w-full items-center justify-between rounded-2xl border border-gray-800 bg-gray-950 px-4 shadow-lg shadow-black/10">
        {/* Logo */}
        <Link href="/" onClick={closeAll} className="flex items-center gap-2.5">
          <div className="keep-white flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-900/40">
            <FaBus size={18} />
          </div>
          <div>
            <h1 className="text-lg font-black leading-none tracking-tight text-white">
              Ticket<span className="text-blue-500">Nest</span>
            </h1>
            <p className="mt-0.5 hidden text-[9px] font-medium uppercase tracking-widest text-gray-500 sm:block">Travel smarter</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 rounded-xl border border-gray-800 bg-gray-900 p-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
                active(l.href) ? "keep-white bg-blue-600 shadow-md shadow-blue-900/30" : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {isPending ? (
            <div className="h-10 w-24 animate-pulse rounded-xl bg-gray-900" />
          ) : !isLoggedIn ? (
            <div className="hidden items-center gap-2 md:flex">
              <Link href="/auth/login" className="rounded-xl px-4 py-2 text-sm font-semibold text-gray-300 transition hover:bg-gray-800 hover:text-white">
                Login
              </Link>
              <Link href="/auth/register" className="keep-white rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold shadow-lg shadow-blue-900/30 transition hover:bg-blue-500">
                Register
              </Link>
            </div>
          ) : (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-2 rounded-xl border border-gray-800 bg-gray-900 p-1.5 pr-3 transition hover:border-gray-700"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatar} alt={user.name} className="h-8 w-8 rounded-full object-cover" />
                <span className="hidden max-w-[110px] truncate text-xs font-bold text-white sm:block">{user.name}</span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-gray-800 bg-gray-950 shadow-2xl">
                  <div className="border-b border-gray-800 px-4 py-3">
                    <p className="truncate text-sm font-bold text-white">{user.name}</p>
                    <p className="truncate text-[11px] capitalize text-gray-500">{role} account</p>
                  </div>
                  <Link href={profileRoute} onClick={closeAll} className="flex items-center gap-2 px-4 py-3 text-sm text-gray-300 transition hover:bg-gray-900 hover:text-white">
                    <FaUserCircle size={14} /> My Profile
                  </Link>
                  <button onClick={handleLogout} className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-red-400 transition hover:bg-gray-900">
                    <FaSignOutAlt size={14} /> Logout
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-800 bg-gray-900 text-gray-300 md:hidden"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mt-2 rounded-2xl border border-gray-800 bg-gray-950 p-3 shadow-xl md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={closeAll}
              className={`block rounded-xl px-4 py-3 text-sm font-semibold ${active(l.href) ? "keep-white bg-blue-600" : "text-gray-300 hover:bg-gray-900"}`}
            >
              {l.label}
            </Link>
          ))}
          {!isLoggedIn && !isPending && (
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-gray-800 pt-3">
              <Link href="/auth/login" onClick={closeAll} className="rounded-xl border border-gray-800 py-2.5 text-center text-sm font-semibold text-gray-300">Login</Link>
              <Link href="/auth/register" onClick={closeAll} className="keep-white rounded-xl bg-blue-600 py-2.5 text-center text-sm font-semibold">Register</Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
