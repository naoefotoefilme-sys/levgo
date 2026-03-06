import React, { useState } from 'react';
import { MapPin, Clock, Phone, Instagram, Facebook, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '../components/ui/accordion';
import { menuData, testimonialsData, otherItemsData } from '../data/mockData';

const Home = () => {
  const [activeDay, setActiveDay] = useState('segunda');

  const heroImages = [
    "https://customer-assets.emergentagent.com/job_levgo-urban/artifacts/wtwyi96i_almondega.jpeg",
    "https://customer-assets.emergentagent.com/job_levgo-urban/artifacts/8j27yipw_LevGo%20RS-25.jpg",
    "https://customer-assets.emergentagent.com/job_levgo-urban/artifacts/34kikyvw_LevGo%20RS-30.jpg"
  ];

  const galleryImages = [
    "https://customer-assets.emergentagent.com/job_levgo-urban/artifacts/b7l1271k_WhatsApp%20Image%202026-02-09%20at%2015.22.20.jpeg",
    "https://customer-assets.emergentagent.com/job_levgo-urban/artifacts/fxz5dh69_5.jpeg",
    "https://customer-assets.emergentagent.com/job_levgo-urban/artifacts/wtwyi96i_almondega.jpeg",
    "https://customer-assets.emergentagent.com/job_levgo-urban/artifacts/8j27yipw_LevGo%20RS-25.jpg"
  ];

  const scrollToMenu = () => {
    document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home-container">
      {/* Fixed CTAs */}
      <div className="fixed-ctas">
        <Button 
          className="cta-ifood"
          onClick={() => window.open('https://www.ifood.com.br/delivery/barra-mansa-rj/levgo-alimentacao-natural-centro/0450fc2c-f896-4d3b-8267-ac37e63820df', '_blank')}
        >
          Pedir pelo iFood
        </Button>
        <Button 
          className="cta-maps"
          onClick={() => window.open('https://maps.app.goo.gl/QgseLXyw1i3ZYqzn8', '_blank')}
        >
          <MapPin className="icon" />
          Como Chegar
        </Button>
      </div>

      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo-container">
            <img 
              src="/logo.svg" 
              alt="LevGo" 
              className="logo"
            />
          </div>
          <nav className="nav">
            <a href="#sobre" className="nav-link">Sobre</a>
            <a href="#cardapio" className="nav-link">Cardápio</a>
            <a href="#contato" className="nav-link">Contato</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Seu Refúgio no Centro
            </h1>
            <p className="hero-subtitle">Comida de verdade. Pra vida de verdade.</p>
            <p className="hero-description">
              Escape da correria e saboreie pratos frescos e nutritivos, 
              desenvolvidos por chef e nutricionista. Almoço servido das 11h às 14h.
            </p>
            <div className="hero-buttons">
              <Button 
                size="lg" 
                className="btn-primary-hero"
                onClick={scrollToMenu}
              >
                Ver Cardápio
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="btn-secondary-hero"
                onClick={() => window.open('https://www.ifood.com.br/delivery/barra-mansa-rj/levgo-alimentacao-natural-centro/0450fc2c-f896-4d3b-8267-ac37e63820df', '_blank')}
              >
                Pedir Agora
              </Button>
            </div>
          </div>
          <div className="hero-images">
            {heroImages.map((img, idx) => (
              <div key={idx} className="hero-image-card">
                <img src={img} alt={`Prato ${idx + 1}`} />
              </div>
            ))}
          </div>
        </div>
        <div className="plant-decoration plant-left"></div>
        <div className="plant-decoration plant-right"></div>
      </section>

      {/* About Section */}
      <section id="sobre" className="about">
        <div className="section-container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">Alimentação Natural no Coração de Barra Mansa</h2>
              <p className="about-description">
                No LevGo, acreditamos que comida de verdade transforma vidas. 
                Cada prato é cuidadosamente desenvolvido por nosso chef e nutricionista, 
                combinando sabor autêntico com ingredientes frescos e nutritivos.
              </p>
              <p className="about-description">
                Localizado no Centro de Barra Mansa, somos o destino perfeito para 
                quem busca uma pausa saudável na rotina agitada. Nosso ambiente 
                industrial chic com parede de plantas traz o aconchego que você merece.
              </p>
              <div className="about-features">
                <div className="feature-item">
                  <div className="feature-icon">🌿</div>
                  <div>
                    <h3>Ingredientes Frescos</h3>
                    <p>Selecionados diariamente</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">👨‍🍳</div>
                  <div>
                    <h3>Chef + Nutricionista</h3>
                    <p>Sabor e saúde em harmonia</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🕐</div>
                  <div>
                    <h3>Aberto 24h</h3>
                    <p>Autoatendimento sempre disponível</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img 
                src="https://customer-assets.emergentagent.com/job_levgo-urban/artifacts/34kikyvw_LevGo%20RS-30.jpg" 
                alt="Ambiente LevGo" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="cardapio" className="menu">
        <div className="section-container">
          <div className="menu-header">
            <h2 className="section-title">Cardápio da Semana</h2>
            <p className="menu-subtitle">
              Pratos especiais de segunda a sexta, das 11h às 14h
            </p>
          </div>

          {/* Day Selector */}
          <div className="day-selector">
            {Object.keys(menuData).map((day) => (
              <button
                key={day}
                className={`day-button ${activeDay === day ? 'active' : ''}`}
                onClick={() => setActiveDay(day)}
              >
                {menuData[day].label}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <div className="menu-grid">
            {menuData[activeDay].dishes.map((dish, idx) => (
              <Card key={idx} className="menu-card">
                {dish.image && (
                  <div className="menu-card-image">
                    <img src={dish.image} alt={dish.name} />
                    {dish.badge && (
                      <span className="dish-badge-overlay">{dish.badge}</span>
                    )}
                  </div>
                )}
                <CardContent className="menu-card-content">
                  <h3 className="dish-name">{dish.name}</h3>
                  <p className="dish-description">{dish.description}</p>
                  <div className="dish-footer">
                    <span className="dish-price">R$ {dish.price}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Daily Vegetarian Option */}
          <div className="vegetarian-banner">
            <div className="vegetarian-content">
              <h3>Opção Vegetariana Diária</h3>
              <p>Hambúrguer de lentilha, ovos mexidos ou falafel</p>
              <span className="price-tag">R$ 21,90</span>
            </div>
          </div>
        </div>
      </section>

      {/* Other Items Section */}
      <section className="other-items">
        <div className="section-container">
          <h2 className="section-title">Outras Delícias</h2>
          <p className="other-items-subtitle">
            Disponível o dia todo! Café da manhã, lanches, sobremesas e muito mais
          </p>
          <div className="other-items-grid">
            {otherItemsData.map((item, idx) => (
              <Card key={idx} className="other-item-card">
                <div className="other-item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <CardContent className="other-item-content">
                  <h3 className="other-item-name">{item.name}</h3>
                  <p className="other-item-description">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="other-items-cta">
            <p className="other-items-cta-text">
              Consulte disponibilidade e preços no local ou pelo iFood
            </p>
            <Button 
              size="lg" 
              className="other-items-button"
              onClick={() => window.open('https://www.ifood.com.br/delivery/barra-mansa-rj/levgo-alimentacao-natural-centro/0450fc2c-f896-4d3b-8267-ac37e63820df', '_blank')}
            >
              Ver Cardápio Completo no iFood
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="section-container">
          <h2 className="section-title">O Que Dizem Nossos Clientes</h2>
          <p className="testimonials-subtitle">
            Experiências reais de quem já provou nosso cardápio
          </p>
          <div className="testimonials-grid">
            {testimonialsData.map((testimonial, idx) => (
              <Card key={idx} className="testimonial-card">
                <CardContent className="testimonial-content">
                  <div className="testimonial-header">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="testimonial-avatar"
                    />
                    <div className="testimonial-info">
                      <h3 className="testimonial-name">{testimonial.name}</h3>
                      <p className="testimonial-role">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="testimonial-stars">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="star-icon" fill="#22c55e" stroke="#22c55e" size={18} />
                    ))}
                  </div>
                  <p className="testimonial-comment">{testimonial.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section id="contato" className="info">
        <div className="section-container">
          <div className="info-grid">
            <Card className="info-card">
              <CardContent className="info-card-content">
                <Clock className="info-icon" />
                <h3>Horários</h3>
                <div className="info-details">
                  <p><strong>Autoatendimento:</strong> 24 horas</p>
                  <p><strong>Atendimento:</strong> 7h às 20h</p>
                  <p className="highlight"><strong>Almoço:</strong> 11h às 14h</p>
                </div>
              </CardContent>
            </Card>

            <Card className="info-card">
              <CardContent className="info-card-content">
                <MapPin className="info-icon" />
                <h3>Localização</h3>
                <div className="info-details">
                  <p>Centro, Barra Mansa - RJ</p>
                  <Button 
                    variant="outline" 
                    className="location-button"
                    onClick={() => window.open('https://maps.app.goo.gl/QgseLXyw1i3ZYqzn8', '_blank')}
                  >
                    Ver no Mapa
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="info-card">
              <CardContent className="info-card-content">
                <Phone className="info-icon" />
                <h3>Contato</h3>
                <div className="info-details">
                  <p>Pedidos pelo iFood</p>
                  <Button 
                    className="ifood-button"
                    onClick={() => window.open('https://www.ifood.com.br/delivery/barra-mansa-rj/levgo-alimentacao-natural-centro/0450fc2c-f896-4d3b-8267-ac37e63820df', '_blank')}
                  >
                    Fazer Pedido
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <div className="section-container">
          <h2 className="section-title">Perguntas Frequentes</h2>
          <Accordion type="single" collapsible className="faq-accordion">
            <AccordionItem value="item-1">
              <AccordionTrigger>Vocês atendem restrições alimentares?</AccordionTrigger>
              <AccordionContent>
                Sim! Temos opções sem glúten, sem lactose e vegetarianas todos os dias. 
                Nossos pratos são desenvolvidos por nutricionista para atender diversas necessidades.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>O cardápio muda toda semana?</AccordionTrigger>
              <AccordionContent>
                Sim, oferecemos pratos diferentes de segunda a sexta-feira, garantindo 
                variedade e frescor. A opção vegetariana está disponível todos os dias.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Posso comer no local?</AccordionTrigger>
              <AccordionContent>
                Com certeza! Nosso ambiente industrial chic com parede de plantas foi 
                pensado para você fazer uma pausa relaxante no meio do dia. 
                Também oferecemos autoatendimento 24h.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Fazem entregas?</AccordionTrigger>
              <AccordionContent>
                Sim! Você pode fazer seu pedido pelo iFood e receber no conforto 
                da sua casa ou escritório.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <img 
              src="/logo.svg" 
              alt="LevGo" 
              className="footer-logo"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
            <p className="footer-tagline">Comida de verdade. Pra vida de verdade.</p>
          </div>
          <div className="footer-section">
            <h4>Horários</h4>
            <p>Autoatendimento: 24h</p>
            <p>Atendimento: 7h às 20h</p>
            <p>Almoço: 11h às 14h</p>
          </div>
          <div className="footer-section">
            <h4>Siga-nos</h4>
            <div className="social-links">
              <a href="#" className="social-link">
                <Instagram size={24} />
              </a>
              <a href="#" className="social-link">
                <Facebook size={24} />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 LevGo - Alimentação Natural. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
