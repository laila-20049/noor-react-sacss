import { useState } from "react";

export default function Contact() {
  const productsList = [
    "Produit 1",
    "Produit 2",
    "Produit 3",
    "Produit 4",
    "Produit 5",
    "Produit 6",
  ];

  const [selectedProduct, setSelectedProduct] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;

    if (!selectedProduct) {
      alert("Veuillez choisir un produit !");
      return;
    }

    const message = `Bonjour, je souhaite acheter le produit suivant:%0A
Nom: ${name}%0A
Email: ${email}%0A
Téléphone: ${phone}%0A
Produit: ${selectedProduct}`;

    window.open(
      `https://wa.me/212619646265?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="pt-20 pb-16 min-h-screen bg-black text-yellow-400">
      <section className="max-w-3xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold mb-8">Contactez-nous</h1>
        <p className="text-lg md:text-xl leading-relaxed mb-12">
          Remplissez le formulaire ci-dessous pour nous envoyer vos informations et le produit que vous souhaitez.
          Nous vous répondrons rapidement via WhatsApp.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 font-semibold">Nom complet</label>
            <input
              type="text"
              name="name"
              placeholder="Votre nom"
              required
              className="w-full p-3 rounded bg-gray-900 text-yellow-400 border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Votre email"
              required
              className="w-full p-3 rounded bg-gray-900 text-yellow-400 border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Téléphone</label>
            <input
              type="tel"
              name="phone"
              placeholder="Votre téléphone"
              required
              className="w-full p-3 rounded bg-gray-900 text-yellow-400 border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Produit souhaité</label>
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="w-full p-3 rounded bg-gray-900 text-yellow-400 border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            >
              <option value="">-- Choisir un produit --</option>
              {productsList.map((prod, idx) => (
                <option key={idx} value={prod}>
                  {prod}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full p-4 bg-yellow-400 text-black font-bold rounded hover:bg-yellow-500 transition duration-300"
          >
            Envoyer sur WhatsApp
          </button>
        </form>
      </section>
    </div>
  );
}
// End of file src/pages/Contact.jsx