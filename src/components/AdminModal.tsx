import { useState } from 'react';
import { Plus, RotateCcw, Save, Trash2, X } from 'lucide-react';
import { formatNaira } from '../data/dealership';
import { TransmissionType, Vehicle, VehicleCondition, VehicleStatus } from '../types/vehicle';

interface AdminModalProps {
  isOpen: boolean;
  vehicles: Vehicle[];
  onClose: () => void;
  onUpdateVehicles: (next: Vehicle[]) => void;
  onResetDefault: () => void;
}

export function AdminModal({
  isOpen,
  vehicles,
  onClose,
  onUpdateVehicles,
  onResetDefault,
}: AdminModalProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // Add/Edit form state
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [trim, setTrim] = useState('');
  const [year, setYear] = useState('2015');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState<VehicleCondition>('Foreign Used');
  const [transmission, setTransmission] = useState<TransmissionType>('Automatic');
  const [location, setLocation] = useState('Katsina State');
  const [color, setColor] = useState('');
  const [mileage, setMileage] = useState('');
  const [photoUrls, setPhotoUrls] = useState('');
  const [summary, setSummary] = useState('');

  if (!isOpen) return null;

  const startEdit = (v: Vehicle) => {
    setEditingId(v.id);
    setShowAddForm(true);
    setMake(v.make);
    setModel(v.model);
    setTrim(v.trim);
    setYear(String(v.year));
    setPrice(v.priceNaira !== null ? String(v.priceNaira) : '');
    setCondition(v.condition);
    setTransmission(v.transmission);
    setLocation(v.location);
    setColor(v.color);
    setMileage(v.mileage || '');
    setPhotoUrls(v.images.map((i) => i.url).join('\n'));
    setSummary(v.summary);
  };

  const resetForm = () => {
    setEditingId(null);
    setShowAddForm(false);
    setMake('');
    setModel('');
    setTrim('');
    setYear('2015');
    setPrice('');
    setCondition('Foreign Used');
    setTransmission('Automatic');
    setLocation('Katsina State');
    setColor('');
    setMileage('');
    setPhotoUrls('');
    setSummary('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = price.trim() ? Number(price.replace(/[^\d]/g, '')) : null;
    const parsedYear = Number(year) || new Date().getFullYear();
    const urls = photoUrls
      .split('\n')
      .map((u) => u.trim())
      .filter(Boolean);

    if (editingId) {
      const next = vehicles.map((v) => {
        if (v.id !== editingId) return v;
        return {
          ...v,
          make: make.trim() || v.make,
          model: model.trim() || v.model,
          trim: trim.trim() || v.trim,
          year: parsedYear,
          priceNaira: parsedPrice,
          priceNote: parsedPrice === null ? 'Price on Enquiry' : v.priceNote,
          condition,
          transmission,
          location: location.trim() || v.location,
          color: color.trim() || v.color,
          mileage: mileage.trim() || undefined,
          summary: summary.trim() || v.summary,
          images:
            urls.length > 0
              ? urls.map((url, idx) => ({ url, caption: `Angle ${idx + 1}` }))
              : v.images,
        };
      });
      onUpdateVehicles(next);
      resetForm();
      return;
    }

    if (!make.trim() || !model.trim() || urls.length === 0) return;

    const today = new Date();
    const newVehicle: Vehicle = {
      id: `custom-${Date.now()}`,
      slug: `${parsedYear}-${make}-${model}`.toLowerCase().replace(/\s+/g, '-'),
      make: make.trim(),
      model: model.trim(),
      trim: trim.trim() || condition,
      year: parsedYear,
      priceNaira: parsedPrice,
      priceNote: parsedPrice === null ? 'Price on Enquiry' : undefined,
      condition,
      conditionBadge: condition,
      transmission,
      mileage: mileage.trim() || undefined,
      color: color.trim() || 'Specified on Inspection',
      location: location.trim() || 'Katsina State',
      status: 'Available',
      postedDate: today.toISOString().slice(0, 10),
      postedLabel: today.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      featured: true,
      latestArrival: true,
      summary:
        summary.trim() ||
        `${parsedYear} ${make.trim()} ${model.trim()} available at S Veeta Cars (${location.trim()}).`,
      highlights: [
        `${condition} specification`,
        `${transmission} transmission`,
        `Available in ${location.trim()}`,
      ],
      images: urls.map((url, idx) => ({ url, caption: `Photo ${idx + 1}` })),
      sourceUrl: 'https://www.tiktok.com/@s_veeta_cars_',
    };

    onUpdateVehicles([newVehicle, ...vehicles]);
    resetForm();
  };

  const toggleStatus = (id: string) => {
    const next = vehicles.map((v) =>
      v.id === id
        ? { ...v, status: (v.status === 'Available' ? 'Sold' : 'Available') as VehicleStatus }
        : v
    );
    onUpdateVehicles(next);
  };

  const removeVehicle = (id: string) => {
    onUpdateVehicles(vehicles.filter((v) => v.id !== id));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Dealership Inventory Manager"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-[#111114] border border-white/15 w-full max-w-4xl max-h-[88vh] flex flex-col">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/[0.08] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F5F5F7]">
              Dealership Inventory Manager
            </h2>
            <p className="text-xs text-[#A1A1AA] mt-0.5">
              Add cars, update Naira prices, replace image URLs, or mark vehicles Sold.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inventory manager"
            className="w-10 h-10 flex items-center justify-center border border-white/15 text-[#F5F5F7] hover:border-[#D4AF37] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                if (showAddForm) {
                  resetForm();
                } else {
                  setEditingId(null);
                  setShowAddForm(true);
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{showAddForm ? 'Close Form' : 'Add New Vehicle'}</span>
            </button>

            <button
              type="button"
              onClick={onResetDefault}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#A1A1AA] border border-white/15 hover:text-[#F5F5F7] hover:border-white/30 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restore Verified Stock</span>
            </button>
          </div>

          {/* Add / Edit Form */}
          {showAddForm && (
            <form
              onSubmit={handleSave}
              className="p-5 bg-[#070708] border border-[#D4AF37]/30 space-y-4"
            >
              <h3 className="text-sm font-semibold text-[#D4AF37] uppercase tracking-wider">
                {editingId ? 'Edit Vehicle Listing' : 'Add Vehicle Listing'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  required
                  value={make}
                  onChange={(e) => setMake(e.target.value)}
                  placeholder="Make (e.g. Mercedes-Benz)"
                  className="px-3 py-2 text-sm bg-[#111114] border border-white/15 text-[#F5F5F7]"
                />
                <input
                  required
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="Model (e.g. GLK 350)"
                  className="px-3 py-2 text-sm bg-[#111114] border border-white/15 text-[#F5F5F7]"
                />
                <input
                  value={trim}
                  onChange={(e) => setTrim(e.target.value)}
                  placeholder="Trim (e.g. Fullest Option)"
                  className="px-3 py-2 text-sm bg-[#111114] border border-white/15 text-[#F5F5F7]"
                />
                <input
                  required
                  type="number"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="Year"
                  className="px-3 py-2 text-sm bg-[#111114] border border-white/15 text-[#F5F5F7]"
                />
                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Price in Naira (leave blank for Enquiry)"
                  className="px-3 py-2 text-sm bg-[#111114] border border-white/15 text-[#F5F5F7]"
                />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location (e.g. Katsina State)"
                  className="px-3 py-2 text-sm bg-[#111114] border border-white/15 text-[#F5F5F7]"
                />
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as VehicleCondition)}
                  className="px-3 py-2 text-sm bg-[#111114] border border-white/15 text-[#F5F5F7]"
                >
                  <option value="Foreign Used">Foreign Used</option>
                  <option value="Nigerian Used">Nigerian Used</option>
                  <option value="Brand New">Brand New</option>
                </select>
                <select
                  value={transmission}
                  onChange={(e) => setTransmission(e.target.value as TransmissionType)}
                  className="px-3 py-2 text-sm bg-[#111114] border border-white/15 text-[#F5F5F7]"
                >
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
                <input
                  value={mileage}
                  onChange={(e) => setMileage(e.target.value)}
                  placeholder="Mileage if verified (optional)"
                  className="px-3 py-2 text-sm bg-[#111114] border border-white/15 text-[#F5F5F7]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">
                  Photograph URLs (one per line — required for new listings)
                </label>
                <textarea
                  rows={3}
                  required={!editingId}
                  value={photoUrls}
                  onChange={(e) => setPhotoUrls(e.target.value)}
                  placeholder="/images/vehicles/glk350-2014/4.jpg"
                  className="w-full px-3 py-2 text-sm bg-[#111114] border border-white/15 text-[#F5F5F7] font-mono-tabular"
                />
              </div>

              <div>
                <textarea
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Vehicle description..."
                  className="w-full px-3 py-2 text-sm bg-[#111114] border border-white/15 text-[#F5F5F7]"
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] cursor-pointer"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>{editingId ? 'Save Changes' : 'Publish Vehicle'}</span>
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2.5 text-xs text-[#A1A1AA] border border-white/15 hover:text-[#F5F5F7] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Inventory List */}
          <div className="divide-y divide-white/[0.06] border border-white/[0.08]">
            {vehicles.map((v) => (
              <div
                key={v.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0B0B0D]"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={v.images[0]?.url || ''}
                    alt={v.model}
                    className="w-16 h-12 object-cover bg-[#18181C] shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5F7]">
                      {v.year} {v.make} {v.model}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">
                      <span className="font-mono-tabular text-[#D4AF37]">
                        {formatNaira(v.priceNaira, v.priceNote)}
                      </span>{' '}
                      · {v.location} · {v.status}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleStatus(v.id)}
                    className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                      v.status === 'Available'
                        ? 'border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070708]'
                        : 'border-white/20 text-[#F5F5F7] hover:border-[#D4AF37]'
                    }`}
                  >
                    {v.status === 'Available' ? 'Mark Sold' : 'Mark Available'}
                  </button>
                  <button
                    type="button"
                    onClick={() => startEdit(v)}
                    className="px-3 py-1.5 text-xs text-[#F5F5F7] border border-white/15 hover:border-[#D4AF37] cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${v.make} ${v.model}`}
                    onClick={() => removeVehicle(v.id)}
                    className="p-1.5 text-[#A1A1AA] border border-white/15 hover:text-red-400 hover:border-red-400/40 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
