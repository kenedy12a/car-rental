import Footer from './component/Footer';
import Hero from './component/Hero';
import NavBar from './component/Navbar';
import './index.css';

function App() {
  return <div className="content">
    <div className="header">
      <NavBar />
    </div>
    <main>
      <Hero />
    </main>
      
     <Footer />
      
  </div>
}
export default App;