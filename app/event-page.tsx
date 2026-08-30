'use client';

import Image from 'next/image';
import { useState, type SyntheticEvent } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Asterisk,
  Check,
  CircleCheck,
  CalendarDays,
  Clock3,
  MapPin,
  MoveUpRight,
  Sparkles,
  Ticket,
  Users,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { Field, FieldLabel, FieldGroup } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { agenda, speakers, tickets, faqs, assetPath } from '@/lib/event';

export default function EventPage() {
  const [selectedTicket, setSelectedTicket] = useState<
    (typeof tickets)[number] | null
  >(null);
  const [confirmed, setConfirmed] = useState(false);

  function chooseTicket(ticket: (typeof tickets)[number]) {
    setConfirmed(false);
    setSelectedTicket(ticket);
  }

  function simulateRegistration(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    // This demo deliberately makes no request and stores no personal data.
    setConfirmed(true);
  }

  return (
    <>
      <a className="skip-link" href="#inicio">
        Pular para o conteúdo
      </a>
      <div className="demo-banner">
        PROJETO DEMONSTRATIVO · UM EVENTO FICTÍCIO, UMA EXPERIÊNCIA REAL DE
        DESIGN.
      </div>
      <header className="site-header wrap">
        <a href="#inicio" className="wordmark" aria-label="Pulso, início">
          pulso
          <Asterisk aria-hidden="true" />
        </a>
        <nav aria-label="Navegação principal">
          <a href="#evento">O evento</a>
          <a href="#programacao">Programação</a>
          <a href="#convidados">Convidados</a>
          <a href="#local">Local</a>
        </nav>
        <a href="#ingressos" className="cta cta-small">
          Quero fazer parte <ArrowUpRight size={17} />
        </a>
      </header>
      <main id="inicio">
        <section className="hero wrap">
          <div className="hero-top">
            <span className="eyebrow">
              <span className="status-dot" /> CRIATIVIDADE. TECNOLOGIA.
              CONEXÕES.
            </span>
            <span className="edition">SÃO PAULO / 1ª EDIÇÃO</span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy">
              <h1>
                Boas ideias
                <br />
                precisam de
                <br />
                <em>encontros.</em>
              </h1>
              <p>
                Um dia para sair do automático. Conectar pessoas, provocar
                ideias e criar o que vem a seguir.
              </p>
              <a className="cta" href="#ingressos">
                Encontre seu lugar <ArrowUpRight size={20} />
              </a>
              <div className="hero-date">
                <time dateTime="2026-11-14">14 NOVEMBRO 2026</time>{' '}
                <span>·</span> SÃO PAULO, SP
              </div>
            </div>
            <div className="hero-visual">
              <Image
                src={assetPath('/hero.webp')}
                alt="Imagem ilustrativa gerada por IA: conferência em um galpão com palco iluminado em laranja e público reunido."
                fill
                priority
                unoptimized
                sizes="(max-width: 580px) 100vw, 50vw"
                className="hero-photo"
              />
              <div className="date-stamp" aria-hidden="true">
                <strong>14</strong>
                <span>NOV / 2026</span>
              </div>
              <div className="photo-label">
                <span>UM DIA. MUITAS POSSIBILIDADES.</span>
                <ArrowUpRight size={24} />
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <span>IDEIAS QUE PROVOCAM.</span>
            <span>PESSOAS QUE TRANSFORMAM.</span>
            <span>CONEXÕES QUE FICAM.</span>
          </div>
        </section>

        <section
          className="intro wrap section"
          id="evento"
          aria-labelledby="event-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / O ENCONTRO</p>
              <h2 id="event-title">
                Não é só sobre assistir.
                <br />É sobre <em>fazer parte.</em>
              </h2>
            </div>
            <p className="section-description">
              Designers, criadores e pessoas curiosas reunidas para explorar
              novas perspectivas. Uma programação pensada para quem quer colocar
              boas ideias em movimento.
            </p>
          </div>
          <div className="highlights">
            <article>
              <Sparkles />
              <h3>Ideias fora da bolha</h3>
              <p>
                Conversas sobre design, inteligência artificial e o lado humano
                da inovação.
              </p>
            </article>
            <article>
              <Users />
              <h3>Conexões de verdade</h3>
              <p>
                Trocas sem roteiro com gente de diferentes áreas. Seu próximo
                projeto pode começar aqui.
              </p>
            </article>
            <article>
              <MoveUpRight />
              <h3>Da conversa à prática</h3>
              <p>
                Oficinas para experimentar novos caminhos e sair com mais do que
                anotações.
              </p>
            </article>
          </div>
          <div className="stats">
            <p>
              <strong>01</strong>
              <span>DIA DE IMERSÃO</span>
            </p>
            <p>
              <strong>08</strong>
              <span>MOMENTOS NA PROGRAMAÇÃO</span>
            </p>
            <p>
              <strong>300</strong>
              <span>CONEXÕES POSSÍVEIS*</span>
            </p>
            <small>*Capacidade ilustrativa do evento fictício.</small>
          </div>
        </section>

        <section
          className="schedule section"
          id="programacao"
          aria-labelledby="schedule-title"
        >
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">02 / PROGRAMAÇÃO</p>
                <h2 id="schedule-title">
                  Uma pausa na rotina.
                  <br />
                  <em>Um salto nas ideias.</em>
                </h2>
              </div>
              <p className="section-description">
                Sábado, 14 de novembro.
                <br />
                Das 9h às 19h · horário de Brasília.
                <br />
                <span className="muted">
                  Programação inteiramente demonstrativa.
                </span>
              </p>
            </div>
            <Tabs defaultValue="morning" className="agenda-tabs">
              <TabsList
                className="agenda-tab-list"
                aria-label="Período da programação"
              >
                <TabsTrigger value="morning" className="agenda-tab">
                  Manhã <span>09h — 13h</span>
                </TabsTrigger>
                <TabsTrigger value="afternoon" className="agenda-tab">
                  Tarde <span>14h — 19h</span>
                </TabsTrigger>
              </TabsList>
              {(['morning', 'afternoon'] as const).map((period) => (
                <TabsContent
                  key={period}
                  value={period}
                  className="agenda-panel"
                >
                  <ol className="agenda-list">
                    {agenda
                      .filter((item) => item.period === period)
                      .map((item) => (
                        <li key={item.time}>
                          <time dateTime={`2026-11-14T${item.time}:00-03:00`}>
                            {item.time.replace(':', 'h')}
                          </time>
                          <div>
                            <span className="session-type">{item.type}</span>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                          </div>
                          <span className="session-location">
                            {item.location}
                            <ArrowUpRight size={16} />
                          </span>
                        </li>
                      ))}
                  </ol>
                </TabsContent>
              ))}
            </Tabs>
            <div className="schedule-footer">
              <span>
                <Clock3 size={15} /> Intervalo para almoço: 13h às 14h.
              </span>
              <a href={assetPath('/pulso-demo.ics')} download>
                Salvar data de exemplo <CalendarDays size={16} />
              </a>
            </div>
          </div>
        </section>

        <section
          className="speakers wrap section"
          id="convidados"
          aria-labelledby="speakers-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / QUEM MOVE A CONVERSA</p>
              <h2 id="speakers-title">
                Olhares diferentes.
                <br />
                <em>A mesma inquietude.</em>
              </h2>
            </div>
            <p className="section-description">
              Conheça as vozes da nossa programação.
              <br />
              Personagens e trajetórias criados exclusivamente para esta
              demonstração.
            </p>
          </div>
          <div className="speaker-list">
            {speakers.map((speaker, index) => (
              <article key={speaker.name}>
                <span className="speaker-number">0{index + 1}</span>
                <div>
                  <p className="eyebrow">{speaker.area}</p>
                  <h3>{speaker.name}</h3>
                  <p className="speaker-role">{speaker.role}</p>
                </div>
                <p className="speaker-bio">{speaker.bio}</p>
                <Asterisk aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section
          className="ticket-section section"
          id="ingressos"
          aria-labelledby="tickets-title"
        >
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">04 / SEU PRÓXIMO ENCONTRO</p>
                <h2 id="tickets-title">
                  Tem um lugar aqui
                  <br />
                  <em>para a sua curiosidade.</em>
                </h2>
              </div>
              <p className="section-description">
                Escolha uma experiência e explore o fluxo de inscrição. Nenhuma
                compra, cobrança ou reserva será realizada.
              </p>
            </div>
            <div className="tickets">
              {tickets.map((ticket) => (
                <article
                  className={`ticket-card ${ticket.featured ? 'featured' : ''}`}
                  key={ticket.id}
                >
                  <div className="ticket-top">
                    <span className="eyebrow">{ticket.label}</span>
                    <Ticket size={24} />
                  </div>
                  <h3>{ticket.name}</h3>
                  <p className="ticket-description">{ticket.description}</p>
                  <p className="ticket-price">
                    <span>R$</span> {ticket.price}
                    <small>/ pessoa</small>
                  </p>
                  <p className="price-note">
                    Valor fictício · apenas para demonstração
                  </p>
                  <ul>
                    {ticket.benefits.map((benefit) => (
                      <li key={benefit}>
                        <Check size={17} />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="cta ticket-button"
                    onClick={() => chooseTicket(ticket)}
                  >
                    Simular inscrição <ArrowUpRight size={18} />
                  </Button>
                </article>
              ))}
            </div>
            <p className="ticket-disclaimer">
              <CircleCheck size={16} /> Sem pagamento e sem envio de dados.
              Experimente à vontade.
            </p>
            <noscript>
              <p className="noscript-note">
                Ative o JavaScript para experimentar a inscrição demonstrativa e
                alternar os períodos da programação.
              </p>
            </noscript>
          </div>
        </section>

        <section
          className="venue wrap section"
          id="local"
          aria-labelledby="venue-title"
        >
          <div className="venue-info">
            <p className="eyebrow">05 / O PONTO DE ENCONTRO</p>
            <h2 id="venue-title">
              A energia de São Paulo.
              <br />
              <em>Espaço para o novo.</em>
            </h2>
            <p>
              O cenário imaginado para o PULSO é um antigo galpão reinventado:
              arquitetura aberta, luz natural e espaço para circular, conversar
              e descobrir.
            </p>
            <div className="venue-details">
              <MapPin />
              <div>
                <h3>Galpão Horizonte</h3>
                <p>
                  Vila Leopoldina · São Paulo, SP
                  <br />
                  <span>Local fictício. Não há endereço de realização.</span>
                </p>
              </div>
            </div>
            <div className="venue-details">
              <CalendarDays />
              <div>
                <h3>14 de novembro de 2026</h3>
                <p>Sábado · 9h às 19h · horário de Brasília</p>
              </div>
            </div>
            <a className="text-link" href="#duvidas">
              Dúvidas sobre a experiência <ArrowDown size={16} />
            </a>
          </div>
          <aside
            className="venue-poster"
            aria-label="Informações ilustrativas do evento"
          >
            <span className="eyebrow">NOS ENCONTRAMOS NO</span>
            <strong>
              mesmo
              <br />
              pulso
              <Asterisk aria-hidden="true" />.
            </strong>
            <div className="venue-poster-bottom">
              <span>
                SÃO PAULO
                <br />
                23°33′ S · 46°38′ O
              </span>
              <span>
                14 NOV
                <br />
                2026
              </span>
            </div>
            <p>
              Uma cidade de possibilidades.
              <br />
              Um evento para conectá-las.
            </p>
          </aside>
        </section>

        <section
          className="faq wrap section"
          id="duvidas"
          aria-labelledby="faq-title"
        >
          <div>
            <p className="eyebrow">06 / BOM SABER</p>
            <h2 id="faq-title">
              Antes de
              <br />
              <em>nos encontrar.</em>
            </h2>
            <p>
              As respostas para você explorar
              <br />
              esta experiência com tranquilidade.
            </p>
          </div>
          <Accordion defaultValue={['real-event']} className="faq-list">
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="faq-trigger">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="faq-answer">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="closing">
          <div className="wrap">
            <Asterisk aria-hidden="true" />
            <h2>
              O próximo movimento
              <br />
              começa <em>com você.</em>
            </h2>
            <a href="#ingressos" className="cta">
              Faça parte dessa ideia <ArrowUpRight size={19} />
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer wrap">
        <div className="footer-top">
          <a
            href="#inicio"
            className="wordmark"
            aria-label="Pulso, voltar ao início"
          >
            pulso
            <Asterisk aria-hidden="true" />
          </a>
          <p>
            Criatividade encontra tecnologia.
            <br />
            Pessoas encontram possibilidades.
          </p>
          <a
            className="text-link"
            href="https://github.com/erwinklein94/Exemplo-Pagina-Eventos"
            target="_blank"
            rel="noreferrer"
          >
            Conheça o projeto <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="footer-bottom">
          <p>© 2026 PULSO · Projeto de demonstração por Erwin Klein.</p>
          <p>
            Evento, local, convidados e valores fictícios. Imagem criada com IA.
          </p>
        </div>
      </footer>

      <Dialog
        open={selectedTicket !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedTicket(null);
        }}
      >
        <DialogContent className="registration-dialog" showCloseButton={false}>
          <DialogClose
            render={
              <Button
                variant="ghost"
                size="icon"
                className="dialog-close"
                aria-label="Fechar inscrição"
              />
            }
          >
            <X size={20} />
          </DialogClose>
          <p className="eyebrow">PULSO 2026 / MODO DEMONSTRAÇÃO</p>
          <DialogTitle className="registration-title">
            {confirmed
              ? 'Pronto. Você sentiu o pulso!'
              : 'Experimente fazer parte.'}
          </DialogTitle>
          <DialogDescription className="registration-description">
            {confirmed
              ? 'Sua simulação foi concluída. Este não é um ingresso válido.'
              : 'Veja como seria a inscrição em uma página de evento. Use os dados de exemplo já preenchidos.'}
          </DialogDescription>
          {confirmed ? (
            <div className="registration-success">
              <CircleCheck size={42} />
              <output aria-live="polite">Simulação concluída</output>
              <div className="demo-ticket">
                <span className="eyebrow">EXPERIÊNCIA SELECIONADA</span>
                <strong>{selectedTicket?.name}</strong>
                <span>14 NOV 2026 · SÃO PAULO</span>
                <b>DEMONSTRAÇÃO · SEM VALIDADE</b>
              </div>
              <p>
                Nenhum dado foi enviado ou armazenado. Nenhuma cobrança foi
                feita e nenhum e-mail será enviado.
              </p>
              <DialogClose render={<Button className="cta" />}>
                Voltar ao evento <ArrowUpRight size={17} />
              </DialogClose>
            </div>
          ) : (
            <form onSubmit={simulateRegistration} className="registration-form">
              <div className="selection-summary">
                <span>{selectedTicket?.name}</span>
                <strong>
                  R$ {selectedTicket?.price}
                  <small>valor fictício</small>
                </strong>
              </div>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="demo-name">
                    Nome para a simulação
                  </FieldLabel>
                  <Input
                    id="demo-name"
                    autoComplete="off"
                    defaultValue="Pessoa Exemplo"
                    maxLength={80}
                    minLength={2}
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="demo-email">
                    E-mail de exemplo
                  </FieldLabel>
                  <Input
                    id="demo-email"
                    autoComplete="off"
                    type="email"
                    defaultValue="visitante@example.com"
                    maxLength={120}
                    required
                  />
                </Field>
              </FieldGroup>
              <p className="form-privacy">
                Não informe dados reais. Os campos existem apenas para
                demonstrar a experiência e não são transmitidos nem salvos.
              </p>
              <Button className="cta" type="submit">
                Concluir simulação gratuita <ArrowUpRight size={18} />
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
