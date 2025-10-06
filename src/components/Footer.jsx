import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full bg-black text-white shadow-inner py-4 text-center">
      <p className="text-sm md:text-base">© 2025-10-05 MySiteWeb. All rights reserved.</p>
      <div className="mt-2 flex justify-center space-x-4">
        <a href="#" className="hover:text-yellow-400 transition-colors duration-300"><FaFacebookF /></a>
        <a href="#" className="hover:text-yellow-400 transition-colors duration-300"><FaTwitter /></a>
        <a href="#" className="hover:text-yellow-400 transition-colors duration-300"><FaInstagram /></a>
      </div>
    </footer>
  );
}
