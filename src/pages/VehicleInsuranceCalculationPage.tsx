import React, { useState } from 'react';
import { Stepper } from '../components/Stepper';
import { PrimaryButton, SecondaryButton } from '../components/ui/Button';
import { VehicleInsuranceAdditionalPage } from './VehicleInsuranceAdditionalPage';

interface VehicleInsuranceCalculationPageProps {
  onStepChange?: (step: number) => void;
}

interface InsuranceOffer {
  id: string;
  insurer: string;
  logo: string;
  totalPrice: number;
  coverages: CoverageDetail[];
  hasDiscount?: boolean;
}

interface CoverageDetail {
  name: string;
  price: number;
  details: string[];
}

export const VehicleInsuranceCalculationPage: React.FC<VehicleInsuranceCalculationPageProps> = ({ onStepChange }) => {
  const [hoveredOfferIndex, setHoveredOfferIndex] = useState<number | null>(null);
  const [hoverPosition, setHoverPosition] = useState<{ x: number; y: number } | null>(null);
  const [showDiscountModal, setShowDiscountModal] = useState<string | null>(null);
  const [showEditParametersModal, setShowEditParametersModal] = useState(false);
  const [discountValues, setDiscountValues] = useState<{
    pov: string;
    hav: string;
    marketingPov: string;
    marketingHav: string;
    voucher: string;
  }>({
    pov: '',
    hav: '',
    marketingPov: '',
    marketingHav: '',
    voucher: '',
  });

  // Mock data - v produkci by přišly z API
  const offerNumber = '1982899';
  const insuranceStartDate = '17.09.2025';
  const clientName = 'Marek Machula';
  const clientAddress = 'Machulová 198, 687 06 Brno';
  const vehicleInfo = 'VW Golf 6 WAGON III';
  const vin = 'JMZGJ537234567905';
  const spz = '6H37321';
  const vehicleValue = '295 868 Kč';
  const processedBy = 'Alena Alenová';
  const processedByEmail = 'alena.alenova@petrisk.cz';

  const offers: InsuranceOffer[] = [
    {
      id: '1',
      insurer: 'ČSOB',
      logo: 'ČSOB',
      totalPrice: 5523,
      coverages: [
        {
          name: 'PREMIANT',
          price: 2749,
          details: [
            'limit 200/200 mil. Kč',
            'základní asistence - info',
            'úraz řidiče (+ 300.000 Kč, TN 300.000 Kč)',
            'osobní věci řidiče a osob blízkých (15.000 Kč)',
            '10 tis Kč = újma na vlastním vozidle, zapůjčení náhradního vozidla',
          ],
        },
        {
          name: 'SKLA',
          price: 1103,
          details: [
            'limit 15 000 Kč, sú 10% (50% první tři měsíce)',
            'smluvní servis bez spoluúčasti',
          ],
        },
        {
          name: 'ROZŠÍŘENÁ ASISTENCE',
          price: 133,
          details: ['není pojištěno'],
        },
        {
          name: 'STŘET SE ZVĚŘÍ (připojištění)',
          price: 1127,
          details: [
            'limit 100 000 Kč, sú 500 Kč',
            'území Evropy a na území celého Turecka',
          ],
        },
        {
          name: 'ŽIVELNÍ RIZIKA (připojištění)',
          price: 544,
          details: [
            'limit 100 000 Kč, sú 500 Kč',
            'území Evropy a na území celého Turecka',
          ],
        },
      ],
    },
    {
      id: '2',
      insurer: 'CPP',
      logo: 'CPP',
      totalPrice: 6069,
      coverages: [
        {
          name: 'SPECIÁLPOV',
          price: 2579,
          details: [
            'limit 100/100 mil. Kč',
            'asistence STANDARD v ČR i Evropě - info',
            'úraz řidiče († 100.000 Kč, TN 150.000 Kč, DO 100 Kč)',
          ],
        },
        {
          name: 'VŠECHNA SKLA',
          price: 1920,
          details: [
            'limit 15 000 Kč, sú 30% první tři měsíce, následně 500 Kč',
            'sú 500 Kč ihned po prohlídce Global Expert',
            'smluvní servis',
          ],
        },
        {
          name: 'ROZŠÍŘENÁ ASISTENCE',
          price: 700,
          details: ['není pojištěno'],
        },
        {
          name: 'STŘET SE ZVĚŘÍ (připojištění)',
          price: 785,
          details: [
            'limit 100 000 Kč',
            'povinná prohlídka Global Expert',
          ],
        },
        {
          name: 'ŽIVELNÍ RIZIKA (připojištění)',
          price: 785,
          details: [
            'limit 100 000 Kč, sú 10%',
            'do 30 km vzdušnou čarou od českých hranic',
          ],
        },
      ],
    },
    {
      id: '3',
      insurer: 'Kooperativa',
      logo: 'Kooperativa',
      totalPrice: 6420,
      coverages: [
        {
          name: 'NA MÍRU 100',
          price: 2919,
          details: [
            'limit 100/100 mil. Kč',
            'základní asistence ZÁKLAD - info',
            'úraz řidiče (+ 100.000 Kč, TN 200.000 Kč)',
            'přímá likvidace',
          ],
        },
        {
          name: 'VŠECHNA SKLA',
          price: 2516,
          details: [
            'limit 15 000 Kč, sú 500 Kč',
            'prohlídka GLOBAL EXPERTS za poplatek 200Kč',
            'samoprohlídka zadarmo',
          ],
        },
        {
          name: 'ROZŠÍŘENÁ ASISTENCE',
          price: 342,
          details: ['není pojištěno'],
        },
        {
          name: 'STŘET SE ZVĚŘÍ (připojištění)',
          price: 719,
          details: [
            'limit 100 000 Kč, sú 1% min. 1000 Kč',
            'okus ANO',
          ],
        },
      ],
      hasDiscount: true,
    },
  ];

  const allOffers = [
    { insurer: 'Pillow', price: 10523 },
    { insurer: 'ČSOB', price: 5523, highlighted: true },
    { insurer: 'Generali', price: 7523 },
    { insurer: 'Generali', price: 8523 },
    { insurer: 'Pillow', price: 10533 },
    { insurer: 'CPP', price: 6069 },
    { insurer: 'Generali', price: 7523 },
    { insurer: 'Generali', price: 10500 },
    { insurer: 'Kooperativa', price: 6420 },
    { insurer: 'Generali', price: 7333 },
    { insurer: 'Generali', price: 10500 },
  ];

  const maxPrice = Math.max(...allOffers.map(o => o.price));

  // Funkce pro nalezení detailní nabídky podle indexu v allOffers
  const findOfferDetails = (index: number): InsuranceOffer | null => {
    const offer = allOffers[index];
    if (!offer) return null;
    
    // Najdeme detailní nabídku podle názvu pojišťovny a ceny
    const found = offers.find(o => o.insurer === offer.insurer && o.totalPrice === offer.price);
    if (found) return found;
    
    // Pokud není nalezeno, vytvoříme základní strukturu
    return {
      id: `mock-${offer.insurer}-${index}`,
      insurer: offer.insurer,
      logo: offer.insurer,
      totalPrice: offer.price,
      coverages: [
        {
          name: 'ZÁKLADNÍ POJIŠTĚNÍ',
          price: Math.floor(offer.price * 0.6),
          details: ['Detaily pojištění budou načteny z API'],
        },
      ],
    };
  };

  // Handler pro hover
  const handleMouseEnter = (index: number, event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const scrollY = window.scrollY || window.pageYOffset;
    const viewportWidth = window.innerWidth;
    
    setHoveredOfferIndex(index);
    
    // Vypočítat pozici modalu - uprostřed nad sloupcem
    let modalX = rect.left + rect.width / 2;
    // Pokud by modal přesahoval vpravo, posunout doleva
    if (modalX + 192 > viewportWidth) {
      modalX = viewportWidth - 192 - 10;
    }
    // Pokud by modal přesahoval vlevo, posunout doprava
    if (modalX - 192 < 0) {
      modalX = 192 + 10;
    }
    
    setHoverPosition({
      x: modalX,
      y: rect.top + scrollY - 20,
    });
  };

  const handleMouseLeave = () => {
    // Zavřít modal když myš opustí sloupec
    setHoveredOfferIndex(null);
    setHoverPosition(null);
  };

  const hoveredOfferDetails = hoveredOfferIndex !== null ? findOfferDetails(hoveredOfferIndex) : null;

  return (
    <div className="min-h-screen bg-[#F5F5F8]">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-[#A020F0]">petrisk</h1>
          </div>
          <Stepper
            currentStep={3}
            steps={[
              'Základní údaje',
              'Parametry pojištění',
              'Kalkulace',
              'Doplnění informací',
            ]}
            onStepClick={onStepChange}
          />
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-8 lg:py-10">
        {/* Header s gradientem */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-200 mb-6">
          <div className="bg-gradient-to-r from-[#A52FFF] via-[#C6347B] to-[#FF8A00] px-6 md:px-8 py-5 md:py-6">
            <h1 className="text-xl md:text-2xl font-semibold text-white">
              Pojištění vozidla
            </h1>
          </div>

          {/* Informace o nabídce */}
          <div className="px-6 md:px-8 py-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
              {/* Rámeček 1: Nabídka pojištění + číslo a Datum počátku */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 md:p-5">
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-5 h-5 text-[#A020F0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h3 className="text-sm font-semibold text-gray-700">Nabídka pojištění</h3>
                </div>
                <div className="space-y-2">
                  <div>
                    <span className="text-xs text-gray-500">Nabídka číslo:</span>
                    <span className="text-sm text-gray-600 ml-1">{offerNumber}</span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">Počátek pojištění:</span>
                    <span className="text-sm text-gray-700 font-medium ml-1">{insuranceStartDate}</span>
                  </div>
                </div>
              </div>

              {/* Rámeček 2: Informace o vozidle */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 md:p-5">
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-5 h-5 text-[#A020F0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  </svg>
                  <h3 className="text-sm font-semibold text-gray-700">Vozidlo</h3>
                </div>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm font-medium text-gray-700">{vehicleInfo}</span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">VIN:</span>
                    <span className="text-sm text-gray-600 ml-1">{vin}</span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">SPZ:</span>
                    <span className="text-sm text-gray-600 ml-1">{spz}</span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">Hodnota vozidla:</span>
                    <span className="text-sm text-gray-700 font-medium ml-1">{vehicleValue}</span>
                  </div>
                </div>
              </div>

              {/* Rámeček 3: Jméno zákazníka a adresa */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 md:p-5">
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-5 h-5 text-[#A020F0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <h3 className="text-sm font-semibold text-gray-700">Klient</h3>
                </div>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm font-medium text-gray-700">{clientName}</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">{clientAddress}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tlačítka akcí - spodní část, zarovnaná vpravo */}
            <div className="flex flex-wrap gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowEditParametersModal(true)}
                className="px-4 py-2.5 border border-[#A020F0] text-[#A020F0] rounded-lg hover:bg-purple-50 transition-colors text-sm font-medium"
              >
                Upravit parametry
              </button>
            </div>
          </div>
        </div>

        {/* Sekce Nabídky pojistitelů */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Nabídky pojistitelů
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="bg-white rounded-lg border border-[#A020F0] shadow-sm p-6 relative flex flex-col"
              >
                {/* X ikona pro zavření */}
                <button
                  type="button"
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Zavřít"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Logo a název pojišťovny v rámečku */}
                <div className="mb-4 p-4 rounded-lg border border-gray-200 bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-semibold text-gray-900">
                        {offer.insurer}
                      </div>
                    </div>
                    <div className="text-2xl font-bold bg-gradient-to-r from-[#A52FFF] via-[#C6347B] to-[#FF8A00] bg-clip-text text-transparent">
                      {offer.totalPrice.toLocaleString('cs-CZ')} Kč
                    </div>
                  </div>
                </div>

                {/* Detaily pojištění */}
                <div className="space-y-4 mb-6 flex-1">
                  {offer.coverages.map((coverage, idx) => (
                    <div key={idx} className="border-b border-gray-100 pb-3 last:border-0">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-semibold text-gray-900">
                          {coverage.name}:
                        </span>
                        <span className="text-sm font-semibold text-gray-900 ml-2">
                          {coverage.price.toLocaleString('cs-CZ')} Kč
                        </span>
                      </div>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {coverage.details.map((detail, detailIdx) => (
                          <li key={detailIdx} className="flex items-start">
                            <span className="mr-2">-</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Tlačítka */}
                <div className="flex flex-col gap-2 mt-auto">
                  <button
                    type="button"
                    onClick={() => setShowDiscountModal(offer.id)}
                    className="w-full px-4 py-2.5 border border-[#A020F0] text-[#A020F0] rounded-lg hover:bg-purple-50 transition-colors text-sm font-medium"
                  >
                    Uplatnit slevu
                  </button>
                  <PrimaryButton className="w-full">
                    Sjednat
                  </PrimaryButton>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sekce Porovnání všech nabídek */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Porovnání všech nabídek
          </h2>
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
            <div className="flex items-end gap-2 h-64 relative">
              {allOffers.map((offer, idx) => {
                const height = (offer.price / maxPrice) * 100;
                const isHovered = hoveredOfferIndex === idx;
                return (
                  <div
                    key={idx}
                    className="flex-1 flex flex-col items-center min-w-0 cursor-pointer group"
                    onMouseEnter={(e) => handleMouseEnter(idx, e)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className={`text-xs font-semibold mb-1 transition-colors ${isHovered ? 'text-[#A020F0]' : 'text-gray-700'}`}>
                      {offer.price.toLocaleString('cs-CZ')} Kč
                    </div>
                    <div
                      className={`w-full rounded-t transition-all ${
                        isHovered
                          ? 'bg-gradient-to-t from-[#A52FFF] to-[#C6347B]'
                          : 'bg-gray-300'
                      }`}
                      style={{ height: `${height}%`, minHeight: '4px' }}
                    />
                    <div className={`text-xs mt-2 text-center truncate w-full transition-colors ${isHovered ? 'text-[#A020F0] font-semibold' : 'text-gray-600'}`}>
                      {offer.insurer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer s frekvencí platby a PDF */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white rounded-lg border border-gray-200 shadow-sm p-6">
          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-gray-700">
              Frekvence platby:
            </label>
            <div className="relative">
              <select
                defaultValue="annual"
                className="block w-full appearance-none rounded-lg border border-gray-300 bg-white px-3 pr-9 py-2.5 text-sm text-gray-900 shadow-sm focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/70 focus:outline-none transition hover:border-gray-400 min-w-[150px]"
              >
                <option value="annual">Roční</option>
                <option value="semi-annual">Půlroční</option>
                <option value="quarterly">Čtvrtletní</option>
                <option value="monthly">Měsíční</option>
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                <svg
                  className="h-4 w-4 text-gray-400"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 7l5 5 5-5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              className="px-4 py-2.5 border border-[#A020F0] text-[#A020F0] rounded-lg hover:bg-purple-50 transition-colors text-sm font-medium whitespace-nowrap min-w-[160px]"
            >
              Odeslat emailem
            </button>
            <button
              type="button"
              className="px-4 py-2.5 border border-[#A020F0] text-[#A020F0] rounded-lg hover:bg-purple-50 transition-colors text-sm font-medium whitespace-nowrap min-w-[160px]"
            >
              Stáhnout PDF
            </button>
          </div>
        </div>
      </main>

      {/* Modal s detailem nabídky při hoveru */}
      {hoveredOfferDetails && hoverPosition && (
        <div
          className="fixed z-50 pointer-events-auto"
          style={{
            left: `${hoverPosition.x}px`,
            top: `${hoverPosition.y}px`,
            transform: 'translate(-50%, -100%)',
            marginTop: '-10px',
          }}
          onMouseEnter={(e) => {
            e.stopPropagation();
          }}
          onMouseLeave={handleMouseLeave}
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-96 max-h-[600px] overflow-hidden flex flex-col">
            {/* Header s X tlačítkem, logem a cenou */}
            <div className="bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 px-6 py-4 relative flex-shrink-0">
              {/* X tlačítko - bílé vlevo nahoře */}
              <button
                type="button"
                onClick={() => {
                  setHoveredOfferIndex(null);
                  setHoverPosition(null);
                }}
                className="absolute top-4 left-4 z-10 w-6 h-6 flex items-center justify-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="flex items-center justify-between w-full pl-8">
                <div className="flex-1">
                  <div className="text-lg font-semibold text-gray-900 mb-1">
                    {hoveredOfferDetails.insurer}
                  </div>
                  {(hoveredOfferDetails.insurer === 'CPP' || hoveredOfferDetails.insurer === 'ČPP') && (
                    <div className="text-xs text-gray-600">VIENNA INSURANCE GROUP</div>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold bg-gradient-to-r from-[#A52FFF] via-[#C6347B] to-[#FF8A00] bg-clip-text text-transparent">
                    {hoveredOfferDetails.totalPrice.toLocaleString('cs-CZ')}
                  </div>
                  <div className="text-sm font-semibold text-[#FF8A00]">Kč</div>
                </div>
              </div>
            </div>

            {/* Seznam pojištění - scrollovatelný */}
            <div className="px-6 py-4 flex-1 overflow-y-auto">
              <div className="space-y-4">
                {hoveredOfferDetails.coverages.map((coverage, idx) => {
                  const isDisabled = coverage.details[0] === 'není pojištěno';
                  return (
                    <div key={idx} className="border-b border-gray-100 pb-4 last:border-0">
                      <div className="flex justify-between items-start mb-2">
                        <span className={`text-sm font-bold ${isDisabled ? 'text-gray-400' : 'text-gray-900'}`}>
                          {coverage.name}
                        </span>
                        <span className={`text-sm font-bold ml-2 whitespace-nowrap ${isDisabled ? 'text-gray-400' : 'text-gray-900'}`}>
                          {coverage.price.toLocaleString('cs-CZ')} Kč
                        </span>
                      </div>
                      <ul className={`text-xs space-y-1 ${isDisabled ? 'text-gray-400' : 'text-gray-600'}`}>
                        {coverage.details.map((detail, detailIdx) => (
                          <li key={detailIdx} className="flex items-start">
                            <span className="mr-2">-</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tlačítko Přidat do nabídky - zelené */}
            <div className="px-6 py-4 border-t border-gray-200 flex-shrink-0">
              <PrimaryButton className="w-full">
                Přidat do nabídky
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}

      {/* Modální okno pro obchodní slevy */}
      {showDiscountModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#A52FFF] via-[#C6347B] to-[#FF8A00] px-6 py-4 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Obchodní slevy</h3>
                <button
                  type="button"
                  onClick={() => {
                    setShowDiscountModal(null);
                    setDiscountValues({ pov: '', hav: '', marketingPov: '', marketingHav: '', voucher: '' });
                  }}
                  className="text-white hover:text-gray-200 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  POV(max. 20%):
                </label>
                <input
                  type="number"
                  value={discountValues.pov}
                  onChange={(e) => setDiscountValues({ ...discountValues, pov: e.target.value })}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/70 focus:outline-none"
                  placeholder="0"
                  min="0"
                  max="20"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  HAV(max. 20%):
                </label>
                <input
                  type="number"
                  value={discountValues.hav}
                  onChange={(e) => setDiscountValues({ ...discountValues, hav: e.target.value })}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/70 focus:outline-none"
                  placeholder="0"
                  min="0"
                  max="20"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  Marketingová akce POV(max. 25%):
                </label>
                <input
                  type="number"
                  value={discountValues.marketingPov}
                  onChange={(e) => setDiscountValues({ ...discountValues, marketingPov: e.target.value })}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/70 focus:outline-none"
                  placeholder="0"
                  min="0"
                  max="25"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  Marketingová akce HAV(max. 25%):
                </label>
                <input
                  type="number"
                  value={discountValues.marketingHav}
                  onChange={(e) => setDiscountValues({ ...discountValues, marketingHav: e.target.value })}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/70 focus:outline-none"
                  placeholder="0"
                  min="0"
                  max="25"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">
                  Voucher:
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={discountValues.voucher}
                    onChange={(e) => setDiscountValues({ ...discountValues, voucher: e.target.value })}
                    className="rounded-lg border border-gray-300 px-3 py-2 pr-10 text-sm focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/70 focus:outline-none w-full"
                    placeholder="Zadejte kód voucheru"
                  />
                  <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                    🔍
                  </span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3 justify-end">
              <SecondaryButton
                onClick={() => {
                  setShowDiscountModal(null);
                  setDiscountValues({ pov: '', hav: '', marketingPov: '', marketingHav: '', voucher: '' });
                }}
              >
                Zrušit
              </SecondaryButton>
              <PrimaryButton
                onClick={() => {
                  // TODO: Uložit slevy
                  console.log('Slevy:', discountValues);
                  setShowDiscountModal(null);
                }}
              >
                Uložit
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}

      {/* Modální okno pro úpravu parametrů */}
      {showEditParametersModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col my-8">
            {/* Header modálního okna */}
            <div className="flex-shrink-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Upravit parametry pojištění</h2>
              <button
                type="button"
                onClick={() => setShowEditParametersModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Obsah - stránka Parametry pojištění bez headeru a stepperu */}
            <div className="flex-1 overflow-y-auto bg-[#F5F5F8]">
              <VehicleInsuranceAdditionalPage 
                hideHeader={true}
                hideStepper={true}
                onStepChange={(step) => {
                  // Pokud uživatel klikne na stepper v modálním okně, zavřeme modální okno
                  if (step !== 2) {
                    setShowEditParametersModal(false);
                    if (onStepChange) {
                      onStepChange(step);
                    }
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

