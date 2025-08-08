"use client";

import { useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="grid md:grid-cols-2 gap-10">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-balance">
          Agenda una consultoría gratuita y descubre el 20% que genera el 80% del ROI.
        </h2>
        <p className="mt-4 text-zinc-300">
          Nos enfocamos en implementaciones de alto impacto: Lead Gen Agents, Customer Support Agents y
          automatizaciones con n8n. Respuesta en 24h.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="p-6 rounded-2xl border border-gold-700/30 bg-night/40">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="nombre" className="text-sm text-zinc-300">Nombre</label>
            <input id="nombre" name="nombre" required className="px-4 py-3 rounded-lg bg-onyx/70 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-gold-400" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm text-zinc-300">Email</label>
            <input id="email" name="email" type="email" required className="px-4 py-3 rounded-lg bg-onyx/70 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-gold-400" />
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="empresa" className="text-sm text-zinc-300">Empresa (opcional)</label>
            <input id="empresa" name="empresa" className="px-4 py-3 rounded-lg bg-onyx/70 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-gold-400" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="interes" className="text-sm text-zinc-300">Interés</label>
            <select id="interes" name="interes" className="px-4 py-3 rounded-lg bg-onyx/70 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-gold-400">
              <option>Lead Gen Agents</option>
              <option>Customer Support Agents</option>
              <option>Automatizaciones con n8n</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="presupuesto" className="text-sm text-zinc-300">Presupuesto</label>
            <select id="presupuesto" name="presupuesto" className="px-4 py-3 rounded-lg bg-onyx/70 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-gold-400">
              <option>USD 2k - 5k</option>
              <option>USD 5k - 15k</option>
              <option>USD 15k+</option>
            </select>
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="mensaje" className="text-sm text-zinc-300">Mensaje</label>
            <textarea id="mensaje" name="mensaje" rows={4} className="px-4 py-3 rounded-lg bg-onyx/70 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-gold-400" />
          </div>
        </div>
        <button type="submit" className="mt-6 gold-cta relative inline-flex items-center justify-center px-6 py-3 rounded-full text-black font-semibold bg-gold-400 hover:bg-gold-300 transition-colors shadow-gold">
          <span className="shine" aria-hidden />
          Enviar solicitud
        </button>
        <p className="mt-3 text-xs text-zinc-400">Al enviar aceptas nuestro uso de tus datos para contactarte.</p>
        {submitted && (
          <p role="status" className="mt-4 text-sm text-gold-300">¡Gracias! Te contactaremos muy pronto.</p>
        )}
      </form>
    </div>
  );
}

