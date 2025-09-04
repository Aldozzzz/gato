import React from 'react';
import { motion } from 'framer-motion';
import { Play, Twitch, Youtube, Rocket } from 'lucide-react'; // Usamos Rocket para Kick, ya que no hay un icono específico de Kick

const App = () => {
  const channels = [
    {
      name: 'TikTok',
      icon: Play, // Usamos Play para TikTok
      color: 'from-black to-gray-800',
      link: 'https://www.tiktok.com/@alexamer159', // ¡Cambia esto por tu link de TikTok!
      image: 'https://share.google/images/3CwvXCeRPLyamYvuKsss', // Cambia por tu imagen de TikTok
      description: '¡Sigue mis videos cortos y divertidos!'
    },
    {
      name: 'Twitch',
      icon: Twitch,
      color: 'from-purple-600 to-indigo-700',
      link: 'https://www.twitch.tv/alexamer5', // ¡Cambia esto por tu link de Twitch!
      image: 'https://share.google/images/3CwvXCeRPLyamYvuK', // Cambia por tu imagen de Twitch
      description: '¡Directos épicos y comunidad increíble!'
    },
    {
      name: 'Kick',
      icon: Rocket, // Usamos Rocket para Kick
      color: 'from-green-500 to-emerald-600',
      link: 'https://kick.com/alexamer5', // ¡Cambia esto por tu link de Kick!
      image: 'https://share.google/images/3CwvXCeRPLyamYvuK', // Cambia por tu imagen de Kick
      description: '¡Únete a la nueva era del streaming!'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600 mb-4">
          ¡Bienvenido a mi Universo!
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-light">
          Encuéntrame en todas mis plataformas favoritas.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        {channels.map((channel, index) => (
          <motion.div
            key={channel.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className={`relative bg-gradient-to-br ${channel.color} rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-300 ease-in-out overflow-hidden`}
          >
            <div className="absolute inset-0 bg-black opacity-20 z-0"></div>
            <div className="relative z-10 flex flex-col items-center text-center">
              <motion.div
                className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-6 shadow-lg"
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img
                  src={channel.image}
                  alt={`Logo de ${channel.name}`}
                  className="w-20 h-20 rounded-full object-cover"
                />
              </motion.div>
              <h2 className="text-3xl font-bold mb-3">{channel.name}</h2>
              <p className="text-gray-200 mb-6">{channel.description}</p>
              <motion.a
                href={channel.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <channel.icon className="w-6 h-6 mr-3" />
                ¡Visitar Canal!
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: channels.length * 0.2 + 0.5 }}
        className="mt-16 text-center"
      >
        <h2 className="text-3xl font-bold text-gray-100 mb-6">
          ¡Mis Mejores Momentos!
        </h2>
        <p className="text-lg text-gray-400 mb-8">
          Aquí te dejo algunos de mis clips más épicos. ¡Prepárate para reír, emocionarte o simplemente alucinar!
        </p>
        {/* Aquí puedes incrustar tus clips. Por ejemplo, iframes de Twitch, YouTube, TikTok, etc. */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto">
          {/* Clip 1 - Ejemplo de Twitch (reemplaza el src con tu enlace de incrustación) */}
          <div className="bg-gray-800 rounded-2xl shadow-xl overflow-hidden aspect-video">
            <iframe
              src="https://www.twitch.tv/alexamer5/clip/DarlingMushyOtterPanicBasket-M2rY74eUfHA6B5eL"
              height="100%"
              width="100%"
              allowFullScreen={true}
              title="Clip de Twitch 1"
            ></iframe>
          </div>
          {/* Clip 2 - Ejemplo de YouTube (reemplaza el src con tu enlace de incrustación) */}
          <div className="bg-gray-800 rounded-2xl shadow-xl overflow-hidden aspect-video">
            <iframe
              src="https://www.youtu.be/Rics4Z5pArU?si=JyJpKC7uEC1YgLw_"
              height="100%"
              width="100%"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen={true}
              title="Clip de YouTube 1"
            ></iframe>
          </div>
          {/* Puedes añadir más clips aquí siguiendo el mismo patrón */}
        </div>
        <p className="text-sm text-gray-500 mt-4">
          (Recuerda cambiar los enlaces de los clips por los tuyos. ¡No me vayas a dejar el de Rick Astley!)
        </p>
      </motion.div>
    </div>
  );
};

export default App;