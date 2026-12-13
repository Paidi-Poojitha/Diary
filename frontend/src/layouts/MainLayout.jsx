import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";

function MainLayout({ children, onNewEntry }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf7f0]">
      <Navbar onNewEntry={onNewEntry} />
      <div className="flex-1 [&>main]:min-h-0">
        {children}
      </div>
      <Footer />
    </div>
  );
}

export default MainLayout;
