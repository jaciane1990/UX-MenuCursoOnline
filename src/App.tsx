import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [selectedMenu, setSelectedMenu] = useState('inicio');
  const [cursosOpen, setCursosOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 769);

  const firstSubmenuItemRef = useRef(null);

  const handleMenuClick = (menu) => {
    setSelectedMenu(menu);
    if (menu !== 'cursos') {
      setCursosOpen(false);
    } else {
      setCursosOpen(!cursosOpen);
    }
  };

  // Quando abrir submenu cursos, coloca foco no primeiro item
  useEffect(() => {
    if (cursosOpen && firstSubmenuItemRef.current) {
      firstSubmenuItemRef.current.focus();
    }
  }, [cursosOpen]);

  // Atualiza sidebar aberta/fechada quando mudar tamanho da tela
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 769) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="App">
      <button className="hamburger" onClick={toggleSidebar} aria-label="Toggle menu">
        ☰
      </button>

      <div className={`container ${sidebarOpen ? '' : 'sidebar-closed'}`}>
        <nav className="sidebar" aria-label="Menu principal">
          <ul className="menu">
            <li>
              <button
                className={selectedMenu === 'inicio' ? 'active' : ''}
                onClick={() => handleMenuClick('inicio')}
              >
                Início
              </button>
            </li>
            <li>
              <button
                className={selectedMenu === 'cursos' ? 'active' : ''}
                onClick={() => handleMenuClick('cursos')}
                aria-haspopup="true"
                aria-expanded={cursosOpen}
                aria-controls="submenu-cursos"
              >
                Cursos
              </button>
              <ul
                id="submenu-cursos"
                className={`submenu ${cursosOpen ? 'open' : ''}`}
                role="menu"
              >
                <li role="none">
                  Programação
                  <ul>
                    <li
                      role="menuitem"
                      tabIndex={cursosOpen ? 0 : -1}
                      ref={firstSubmenuItemRef}
                    >
                      Front-end → React
                    </li>
                    <li role="menuitem" tabIndex={cursosOpen ? 0 : -1}>
                      Back-end → Node
                    </li>
                    <li role="menuitem" tabIndex={cursosOpen ? 0 : -1}>
                      Back-end → Python + Django
                    </li>
                  </ul>
                </li>
                <li role="none">
                  Design
                  <ul>
                    <li role="menuitem" tabIndex={cursosOpen ? 0 : -1}>
                      UX → Prototipagem
                    </li>
                  </ul>
                </li>
                <li role="none">
                  Desenvolvimento de Jogos
                  <ul>
                    <li role="menuitem" tabIndex={cursosOpen ? 0 : -1}>
                      Unity
                    </li>
                    <li role="menuitem" tabIndex={cursosOpen ? 0 : -1}>
                      Unreal
                    </li>
                  </ul>
                </li>
                <li role="none">
                  Banco de dados
                  <ul>
                    <li role="menuitem" tabIndex={cursosOpen ? 0 : -1}>
                      MySQL
                    </li>
                    <li role="menuitem" tabIndex={cursosOpen ? 0 : -1}>
                      MongoDB
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>
              <button
                className={selectedMenu === 'blog' ? 'active' : ''}
                onClick={() => handleMenuClick('blog')}
              >
                Blog
              </button>
            </li>
            <li>
              <button
                className={selectedMenu === 'contato' ? 'active' : ''}
                onClick={() => handleMenuClick('contato')}
              >
                Contato
              </button>
            </li>
            <li>
              <button
                className={selectedMenu === 'minhaConta' ? 'active' : ''}
                onClick={() => handleMenuClick('minhaConta')}
              >
                Minha Conta
              </button>
            </li>
          </ul>
        </nav>

        <main className="content">
          {selectedMenu === 'inicio' && (
            <>
              <h1>Bem-vindo ao nosso site!</h1>
              <p>Escolha uma opção no menu à esquerda.</p>
            </>
          )}

          {selectedMenu === 'cursos' && (
            <>
              <h2>Cursos</h2>
              <p>Selecione um curso no menu para saber mais.</p>
            </>
          )}

          {selectedMenu === 'blog' && (
  <div className="blog-container">
    <h1>Nosso Blog</h1>
    <div className="blog-post">
      <h2>Como aprender React em 2025</h2>
      <p className="date">Publicado em 12/08/2025</p>
      <p>Descubra as melhores práticas para dominar o React e se destacar no mercado atual de desenvolvimento front-end.</p>
      <button>Ler mais</button>
    </div>
    <div className="blog-post">
      <h2>UX: O que muda no design moderno?</h2>
      <p className="date">Publicado em 05/08/2025</p>
      <p>Com o avanço das tecnologias, o design de interfaces está cada vez mais focado na experiência do usuário. Veja o que está em alta.</p>
      <button>Ler mais</button>
    </div>
    <div className="blog-post">
      <h2>Node.js ou Django? Qual escolher?</h2>
      <p className="date">Publicado em 28/07/2025</p>
      <p>Comparativo prático entre duas das tecnologias de back-end mais populares da atualidade. Saiba qual se encaixa melhor no seu projeto.</p>
      <button>Ler mais</button>
    </div>
  </div>
)}


          {selectedMenu === 'contato' && (
  <div className="contact-container">
    <h1>Fale Conosco</h1>
    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="name">Nome</label>
      <input type="text" id="name" name="name" placeholder="Seu nome" required />

      <label htmlFor="email">E-mail</label>
      <input type="email" id="email" name="email" placeholder="Seu e-mail" required />

      <label htmlFor="subject">Assunto</label>
      <input type="text" id="subject" name="subject" placeholder="Assunto da mensagem" required />

      <label htmlFor="message">Mensagem</label>
      <textarea id="message" name="message" rows="5" placeholder="Escreva sua mensagem..." required />

      <button type="submit">Enviar</button>
    </form>
  </div>
)}


          {selectedMenu === 'minhaConta' && (
  <div className="login-container">
    <h1>Login</h1>
    <form className="login-form" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="email">E-mail</label>
      <input type="email" id="email" name="email" required placeholder="Digite seu e-mail" />

      <label htmlFor="password">Senha</label>
      <input type="password" id="password" name="password" required placeholder="Digite sua senha" />

      <button type="submit">Entrar</button>
    </form>
  </div>
)}

        </main>
      </div>
    </div>
  );
}

export default App;
