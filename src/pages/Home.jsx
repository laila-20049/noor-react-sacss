// src/pages/Home.jsx
export default function Home() {
  return (
    <div className="pt-20 pb-16 min-h-screen bg-black text-yellow-400">
      {/* Hero / Présentation */}
      <section className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
        {/* Texte */}
        <div className="md:w-1/2">
          <h1 className="text-5xl font-bold mb-8">Bienvenue à Noortomark</h1>
          <p className="text-lg md:text-xl leading-relaxed">
            Bienvenue sur <strong>Noortomark</strong>, votre destination privilégiée pour l'achat en ligne 
            d'accessoires de mode, où nous offrons des produits et services de qualité pour hommes, femmes et couples 
            à des prix abordables. Nous nous engageons à fournir une expérience professionnelle et agréable à tous nos clients, 
            en veillant à chaque détail, de la conception à la livraison, pour garantir votre entière satisfaction.
          </p>
        </div>

        {/* Image Placeholder */}
        <div className="md:w-1/2">
          <div className="bg-gray-800 h-96 rounded-lg shadow-lg flex items-center justify-center">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRYR59RXWUbikY1ICMHKGpfoVo2M3ZmB8gSw&s" 
              alt="Illustration" 
              className="rounded-lg object-cover h-full w-full"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
// End of file src/pages/Home.jsx