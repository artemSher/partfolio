import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-32 px-6 bg-black">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-light text-white mb-6 hover:text-gray-300 transition-colors duration-500">Контакты</h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed hover:text-gray-300 transition-colors duration-300">
            Готов обсудить ваш проект и найти лучшее решение
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="group">
                <div className="flex items-center space-x-4 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/20">
                    <i className="ri-mail-line text-xl text-white group-hover:text-blue-300 transition-colors duration-300"></i>
                  </div>
                  <div>
                    <div className="text-white font-light group-hover:text-gray-300 transition-colors duration-300">Email</div>
                    <div className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">sher@example.com</div>
                  </div>
                </div>
              </div>

              <div className="group">
                <div className="flex items-center space-x-4 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/20">
                    <i className="ri-telegram-line text-xl text-white group-hover:text-blue-300 transition-colors duration-300"></i>
                  </div>
                  <div>
                    <div className="text-white font-light group-hover:text-gray-300 transition-colors duration-300">Telegram</div>
                    <div className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">@sher_dev</div>
                  </div>
                </div>
              </div>

              <div className="group">
                <div className="flex items-center space-x-4 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/20">
                    <i className="ri-github-line text-xl text-white group-hover:text-blue-300 transition-colors duration-300"></i>
                  </div>
                  <div>
                    <div className="text-white font-light group-hover:text-gray-300 transition-colors duration-300">GitHub</div>
                    <div className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">github.com/sher</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="group">
              <input
                type="text"
                name="name"
                placeholder="Ваше имя"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all duration-300 group-hover:border-white/20"
              />
            </div>
            
            <div className="group">
              <input
                type="email"
                name="email"
                placeholder="Ваш email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all duration-300 group-hover:border-white/20"
              />
            </div>
            
            <div className="group">
              <textarea
                name="message"
                placeholder="Расскажите о вашем проекте"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                maxLength={500}
                className="w-full px-6 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all duration-300 resize-none group-hover:border-white/20"
              />
              <div className="text-right text-xs text-gray-500 mt-2">
                {formData.message.length}/500
              </div>
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 px-8 rounded-2xl font-light hover:from-blue-600 hover:to-purple-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 hover:shadow-2xl whitespace-nowrap"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Отправляю...</span>
                </div>
              ) : (
                'Отправить сообщение'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}