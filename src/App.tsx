import React from 'react';
import { Code2, MessageSquare, LayoutDashboard, ChevronRight, Send, Github, Linkedin } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Header/Nav */}
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Code2 className="h-8 w-8 text-blue-500" />
            <span className="text-2xl font-bold">NexCode</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#services" className="hover:text-blue-400 transition">Serviços</a>
            <a href="#about" className="hover:text-blue-400 transition">Sobre</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contato</a>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-full transition">
            Começar Projeto
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Transforme suas ideias em
            <span className="text-blue-500"> realidade digital</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Desenvolvemos soluções personalizadas para impulsionar seu negócio: 
            landing pages impressionantes, sistemas de gestão eficientes e chatbots inteligentes.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full text-lg font-semibold flex items-center mx-auto">
            Solicitar Orçamento
            <ChevronRight className="ml-2" />
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-16">Nossos Serviços</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-8 rounded-xl hover:transform hover:-translate-y-2 transition">
            <LayoutDashboard className="h-12 w-12 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold mb-4">Landing Pages</h3>
            <p className="text-gray-400">
              Páginas otimizadas para conversão que capturam a essência do seu negócio 
              e transformam visitantes em clientes.
            </p>
          </div>
          <div className="bg-gray-800 p-8 rounded-xl hover:transform hover:-translate-y-2 transition">
            <Code2 className="h-12 w-12 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold mb-4">Sistemas de Gestão</h3>
            <p className="text-gray-400">
              Software personalizado para otimizar seus processos e aumentar a 
              produtividade da sua empresa.
            </p>
          </div>
          <div className="bg-gray-800 p-8 rounded-xl hover:transform hover:-translate-y-2 transition">
            <MessageSquare className="h-12 w-12 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold mb-4">Chatbots</h3>
            <p className="text-gray-400">
              Automatize seu atendimento com bots inteligentes para WhatsApp, 
              Telegram e Instagram.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-6 py-20">
        <div className="bg-gray-800 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Vamos Conversar?</h2>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Nome"
                className="bg-gray-700 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Email"
                className="bg-gray-700 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <textarea
              placeholder="Mensagem"
              rows={4}
              className="bg-gray-700 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full text-lg font-semibold flex items-center mx-auto">
              Enviar Mensagem
              <Send className="ml-2 h-5 w-5" />
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Code2 className="h-6 w-6 text-blue-500" />
              <span className="text-xl font-bold">NexCode</span>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-blue-500 transition">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-blue-500 transition">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="text-center mt-8 text-gray-400">
            © 2024 NexCode. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;