import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarDays, CheckCircle2, Clock, Users } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const HORARIOS_RESERVA = [
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
  '22:30',
];

export const Reservas: React.FC = () => {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [data, setData] = useState('');
  const [horario, setHorario] = useState('19:30');
  const [pessoas, setPessoas] = useState('2');
  const [observacoes, setObservacoes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !telefone.trim() || !data) {
      setErrorMsg('Preencha nome, telefone e data para continuar com a prévia da reserva.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setNome('');
    setTelefone('');
    setData('');
    setHorario('19:30');
    setPessoas('2');
    setObservacoes('');
  };

  return (
    <section
      id="reservas"
      className="bg-[#FBF7F0] text-[#140507] py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Coluna de Informações */}
        <div className="lg:col-span-5 space-y-5">
          <p className="font-script text-3xl text-[#6B0F1A] leading-none">
            Benvenuti a tavola
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#140507] leading-tight">
            Garanta sua mesa na BIBI – PIZZA
          </h2>
          <p className="text-sm sm:text-base text-[#140507]/75 leading-relaxed">
            Ideal para jantares a dois, aniversários e confraternizações no nosso salão em Santa Mônica. Atendemos com rodízio e à la carte.
          </p>

          <div className="space-y-3 pt-2 text-sm text-[#140507]/80">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#50040F]/10 text-[#50040F] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <span>{SITE_CONFIG.hours}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#50040F]/10 text-[#50040F] flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <span>Mesas para casais, famílias e grupos especiais</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#50040F]/10 text-[#50040F] flex items-center justify-center shrink-0">
                <CalendarDays className="w-4 h-4" />
              </div>
              <span>Tolerância de 15 minutos após o horário reservado</span>
            </div>
          </div>
        </div>

        {/* Coluna do Formulário */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 rounded-3xl bg-white border border-[#140507]/10 p-6 sm:p-8 lg:p-10 shadow-[0_14px_40px_rgba(20,5,7,0.06)]"
        >
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#2E5E2E]/10 text-[#2E5E2E] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl font-semibold text-[#140507]">
                Solicitação de reserva registrada!
              </h3>
              <p className="text-sm text-[#140507]/75 max-w-md mx-auto leading-relaxed">
                Obrigado, <strong className="text-[#50040F]">{nome}</strong>. Prévia da reserva para{' '}
                <strong className="tabular-nums">{pessoas}</strong> pessoa(s) no dia{' '}
                <strong className="tabular-nums">{data}</strong> às{' '}
                <strong className="tabular-nums">{horario}</strong> confirmada visualmente.
              </p>
              {observacoes && (
                <p className="text-xs text-[#140507]/60 italic">
                  Observações: “{observacoes}”
                </p>
              )}
              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#50040F] text-[#FBF7F0] text-sm font-medium hover:bg-[#6B0F1A] transition-colors cursor-pointer"
                >
                  Fazer outra reserva
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="res-nome" className="block text-xs font-semibold text-[#140507]/80 mb-1.5">
                    Nome completo
                  </label>
                  <input
                    id="res-nome"
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl bg-[#FBF7F0] border border-[#140507]/12 text-sm text-[#140507] placeholder:text-[#140507]/40 focus:outline-none focus:ring-2 focus:ring-[#50040F]"
                  />
                </div>

                <div>
                  <label htmlFor="res-tel" className="block text-xs font-semibold text-[#140507]/80 mb-1.5">
                    Telefone / WhatsApp
                  </label>
                  <input
                    id="res-tel"
                    type="tel"
                    required
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                    placeholder="(48) 99999-9999"
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl bg-[#FBF7F0] border border-[#140507]/12 text-sm text-[#140507] placeholder:text-[#140507]/40 focus:outline-none focus:ring-2 focus:ring-[#50040F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="res-data" className="block text-xs font-semibold text-[#140507]/80 mb-1.5">
                    Data
                  </label>
                  <input
                    id="res-data"
                    type="date"
                    required
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl bg-[#FBF7F0] border border-[#140507]/12 text-sm text-[#140507] focus:outline-none focus:ring-2 focus:ring-[#50040F]"
                  />
                </div>

                <div>
                  <label htmlFor="res-horario" className="block text-xs font-semibold text-[#140507]/80 mb-1.5">
                    Horário
                  </label>
                  <select
                    id="res-horario"
                    value={horario}
                    onChange={(e) => setHorario(e.target.value)}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl bg-[#FBF7F0] border border-[#140507]/12 text-sm text-[#140507] focus:outline-none focus:ring-2 focus:ring-[#50040F]"
                  >
                    {HORARIOS_RESERVA.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="res-pessoas" className="block text-xs font-semibold text-[#140507]/80 mb-1.5">
                    Nº de pessoas
                  </label>
                  <select
                    id="res-pessoas"
                    value={pessoas}
                    onChange={(e) => setPessoas(e.target.value)}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl bg-[#FBF7F0] border border-[#140507]/12 text-sm text-[#140507] focus:outline-none focus:ring-2 focus:ring-[#50040F]"
                  >
                    {['1', '2', '3', '4', '5', '6', '8', '10+'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'pessoa' : 'pessoas'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="res-obs" className="block text-xs font-semibold text-[#140507]/80 mb-1.5">
                  Observações (opcional)
                </label>
                <textarea
                  id="res-obs"
                  rows={3}
                  value={observacoes}
                  onChange={(e) => setObservacoes(e.target.value)}
                  placeholder="Aniversário, preferência de mesa, cadeirinha infantil ou restrições..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#FBF7F0] border border-[#140507]/12 text-sm text-[#140507] placeholder:text-[#140507]/40 focus:outline-none focus:ring-2 focus:ring-[#50040F] resize-none"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-[#6B0F1A]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] px-6 py-3 rounded-full bg-[#E8B04B] text-[#140507] font-semibold text-sm sm:text-base hover:bg-[#F0C26E] active:scale-[0.99] transition-all cursor-pointer shadow-md"
              >
                Reservar
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
