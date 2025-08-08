"use client";

import Link from "next/link";
import { CTAButton } from "@/components/CTAButton";
import { motion } from "framer-motion";

const navItems = [
  { href: "#hero", label: "Inicio" },
  { href: "#proceso", label: "Proceso" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#formulario", label: "Formulario" },
];

export function Header() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-gold-700/30 glass"
    >
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link href="#hero" className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 shadow-gold" />
          <span className="font-bold tracking-tight text-gold-300">AI Automation Agency</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-300">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-gold-300 transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <CTAButton href="#formulario">Agenda tu consulta</CTAButton>
        </div>
      </div>
    </motion.header>
  );
}

