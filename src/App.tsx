import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AdminModal } from './components/AdminModal';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HomeSections } from './components/HomeSections';
import { InventoryPage } from './components/InventoryPage';
import { Navbar } from './components/Navbar';
import { VehicleDetailPage } from './components/VehicleDetailPage';
import { INITIAL_VEHICLES } from './data/vehicles';
import { PageRoute, Vehicle } from './types/vehicle';

const STORAGE_KEY = 'sveeta_cars_inventory_v1';

export default function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to verified initial inventory
    }
    return INITIAL_VEHICLES;
  });

  const [route, setRoute] = useState<PageRoute>('home');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);

  const updateVehicles = (next: Vehicle[]) => {
    setVehicles(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const resetVehicles = () => {
    setVehicles(INITIAL_VEHICLES);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const selectedVehicle =
    vehicles.find((v) => v.id === selectedVehicleId) || vehicles[0];

  useEffect(() => {
    if (route === 'home') {
      document.title = 'S Veeta Cars — Luxury & Foreign-Used Cars in Katsina, Nigeria';
    } else if (route === 'inventory') {
      document.title = 'Browse Cars — S Veeta Cars | Katsina & Nationwide';
    } else if (route === 'about') {
      document.title = 'About Us — S Veeta Cars | Katsina, Nigeria';
    } else if (route === 'contact') {
      document.title = 'Contact S Veeta Cars — 09117073677 | Katsina State';
    } else if (route === 'vehicle' && selectedVehicle) {
      document.title = `${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model} — S Veeta Cars`;
    }
  }, [route, selectedVehicle]);

  const handleNavigate = (nextRoute: PageRoute, sectionId?: string) => {
    setRoute(nextRoute);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectVehicle = (vehicle: Vehicle) => {
    setSelectedVehicleId(vehicle.id);
    setRoute('vehicle');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070708] text-[#F5F5F7]">
      <Navbar currentRoute={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route === 'home' && (
          <>
            <Hero onExploreCars={() => handleNavigate('inventory')} />
            <HomeSections
              vehicles={vehicles}
              onSelectVehicle={handleSelectVehicle}
              onBrowseAll={() => handleNavigate('inventory')}
            />
          </>
        )}

        {route === 'inventory' && (
          <InventoryPage
            vehicles={vehicles}
            onSelectVehicle={handleSelectVehicle}
          />
        )}

        {route === 'vehicle' && selectedVehicle && (
          <VehicleDetailPage
            vehicle={selectedVehicle}
            allVehicles={vehicles}
            onBack={() => handleNavigate('inventory')}
            onSelectVehicle={handleSelectVehicle}
          />
        )}

        {route === 'about' && (
          <AboutPage
            onBrowseCars={() => handleNavigate('inventory')}
            onContact={() => handleNavigate('contact')}
          />
        )}

        {route === 'contact' && <ContactPage />}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <AdminModal
        isOpen={adminOpen}
        vehicles={vehicles}
        onClose={() => setAdminOpen(false)}
        onUpdateVehicles={updateVehicles}
        onResetDefault={resetVehicles}
      />
    </div>
  );
}
