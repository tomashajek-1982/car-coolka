import React, { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Stepper } from '../components/Stepper';
import { Input } from '../components/ui/Input';
import { RadioGroup } from '../components/ui/RadioGroup';
import { Checkbox } from '../components/ui/Checkbox';
import { PrimaryButton, SecondaryButton } from '../components/ui/Button';

interface VehicleInsuranceSummaryPageProps {
  onStepChange?: (step: number) => void;
}

interface SummaryFormData {
  discrepancies: string;
  reasons: {
    selectAll: boolean;
    clientRequested: boolean;
    recommendationMeets: boolean;
    [key: string]: boolean;
  };
  impacts: {
    selectAll: boolean;
    clientWarned: boolean;
    [key: string]: boolean;
  };
  customerRefusesAdditional: boolean;
  hasOtherContract: boolean;
  noDiscrepancies: boolean;
  contractLocation: string;
  contractType: 'new' | 'replacement';
  contractMethod: 'signature' | 'payment' | 'digital';
  paymentReminder: {
    agent: boolean;
    customer: boolean;
  };
  firstPaymentMethod: 'gateway' | 'transfer';
  contractSigned: 'inPerson' | 'remote';
}

export const VehicleInsuranceSummaryPage: React.FC<VehicleInsuranceSummaryPageProps> = ({ onStepChange }) => {
  const form = useForm<SummaryFormData>({
    defaultValues: {
      discrepancies: '',
      reasons: {
        selectAll: false,
        clientRequested: false,
        recommendationMeets: false,
      },
      impacts: {
        selectAll: false,
        clientWarned: false,
      },
      customerRefusesAdditional: false,
      hasOtherContract: false,
      noDiscrepancies: false,
      contractLocation: '',
      contractType: 'new',
      contractMethod: 'signature',
      paymentReminder: {
        agent: true,
        customer: true,
      },
      firstPaymentMethod: 'gateway',
      contractSigned: 'inPerson',
    },
  });

  const { register, watch, setValue } = form;
  const customerRefusesAdditional = watch('customerRefusesAdditional');
  const hasOtherContract = watch('hasOtherContract');
  const paymentReminderAgent = useWatch({ control: form.control, name: 'paymentReminder.agent' });
  const paymentReminderCustomer = useWatch({ control: form.control, name: 'paymentReminder.customer' });

  // Mock data
  const offerNumber = '1982899';
  const insuranceStartDate = '17.09.2025';
  const clientName = 'Marek Machula';
  const clientAddress = 'Machulová 108, 687 06 Brno';
  const vehicleInfo = 'VW Golf 6 WAGON';
  const vin = 'JMZGJ537234567905';
  const spz = '0H37321';
  const vehicleValue = '295 808 Kč';

  const handleSelectAllReasons = (checked: boolean) => {
    setValue('reasons.selectAll', checked);
    setValue('reasons.clientRequested', checked);
    setValue('reasons.recommendationMeets', checked);
  };

  const handleSelectAllImpacts = (checked: boolean) => {
    setValue('impacts.selectAll', checked);
    setValue('impacts.clientWarned', checked);
  };

  const onSubmit = (data: SummaryFormData) => {
    console.log('Form data:', data);
    // TODO: Save to backend / finalize insurance
  };

  return (
    <div className="min-h-screen bg-[#F5F5F8]">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-[#A020F0]">petrisk</h1>
          </div>
          <Stepper
            currentStep={4}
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

              {/* Rámeček 2: Informace o klientovi */}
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

              {/* Rámeček 3: Informace o vozidle */}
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
                    <span className="text-xs text-gray-500 ml-3">SPZ:</span>
                    <span className="text-sm text-gray-600 ml-1">{spz}</span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500">Hodnota vozidla:</span>
                    <span className="text-sm text-gray-700 font-medium ml-1">{vehicleValue}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tlačítko Upravit parametry */}
            <div className="flex flex-wrap gap-3 justify-end">
              <button
                type="button"
                className="px-4 py-2.5 border border-[#A020F0] text-[#A020F0] rounded-lg hover:bg-purple-50 transition-colors text-sm font-medium"
              >
                Upravit parametry
              </button>
            </div>
          </div>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 md:space-y-8">
          {/* Rekapitulace pojištění */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 md:p-8">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="text-2xl font-bold text-gray-900">ČSOB</div>
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">POV:</span>
                  <span className="text-sm font-medium text-gray-900">Balíček pojištění Max</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">HAV:</span>
                  <span className="text-sm font-medium text-gray-900">Balíček pojištění Max, Spoluúčast fixní 5000 Kč</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Připojištění:</span>
                  <span className="text-sm font-medium text-gray-900">Skla (spoluúčast 1000 Kč)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Počátek pojištění:</span>
                  <span className="text-sm font-medium text-gray-900">18. 9. 2025 00:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Splátky pojistného:</span>
                  <span className="text-sm font-medium text-gray-900">Roční</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Splátka:</span>
                  <span className="text-sm font-medium text-gray-900">1380,75 Kč</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200">
                  <span className="text-base font-semibold text-gray-900">Celkem:</span>
                  <span className="text-lg font-bold text-gray-900">5 523 Kč</span>
                </div>
              </div>
            </div>
          </div>

          {/* Záznam z jednání */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 md:p-8">
            <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-6">Záznam z jednání</h2>
            
            {/* Textarea pro nesrovnalosti */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Případné nesrovnalosti mezi požadavky Zákazníka a sjednávaným pojištěním nebo jeho podstatnou změnou
              </label>
              <textarea
                {...register('discrepancies')}
                rows={4}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-[#A020F0] focus:ring-2 focus:ring-[#A020F0]/70 focus:outline-none transition hover:border-gray-400"
                placeholder="Zadejte případné nesrovnalosti..."
              />
            </div>

            {/* Důvody */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">
                Důvody, na kterých je doporučení založeno
              </h3>
              <div className="space-y-2">
                <div>
                  <input
                    type="checkbox"
                    {...register('reasons.selectAll')}
                    onChange={(e) => handleSelectAllReasons(e.target.checked)}
                    className="sr-only peer"
                    id="reasons-select-all"
                  />
                  <label htmlFor="reasons-select-all" className="flex items-center gap-2 cursor-pointer">
                    <div className="h-4 w-4 rounded border-2 border-gray-400 flex items-center justify-center peer-checked:border-[#A020F0] peer-checked:bg-[#A020F0] transition-colors flex-shrink-0">
                      <svg
                        className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-800">Vybrat vše</span>
                  </label>
                </div>
                <div className="space-y-2">
                  <Checkbox
                    label="Klient požadoval sjednat pojištění odpovědnosti podle zákona č. 30/2024 Sb., které splňuje zákonné normy a současně nabízí konkurenceschopné pojistné."
                    register={register('reasons.clientRequested')}
                  />
                  <Checkbox
                    label="Doporučená nabídka splňuje požadavky klienta."
                    register={register('reasons.recommendationMeets')}
                  />
                </div>
              </div>
            </div>

            {/* Popis dopadů */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">
                Popis dopadů sjednání/změny ukončení pojištění, včetně souvisejících rizik
              </h3>
              <div className="space-y-2">
                <div>
                  <input
                    type="checkbox"
                    {...register('impacts.selectAll')}
                    onChange={(e) => handleSelectAllImpacts(e.target.checked)}
                    className="sr-only peer"
                    id="impacts-select-all"
                  />
                  <label htmlFor="impacts-select-all" className="flex items-center gap-2 cursor-pointer">
                    <div className="h-4 w-4 rounded border-2 border-gray-400 flex items-center justify-center peer-checked:border-[#A020F0] peer-checked:bg-[#A020F0] transition-colors flex-shrink-0">
                      <svg
                        className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-800">Vybrat vše</span>
                  </label>
                </div>
                <div className="space-y-2">
                  <Checkbox
                    label="Klient byl upozorněn, že povinné ručení kryje pouze škody způsobené jiným osobám, nikoli škody na vlastním vozidle."
                    register={register('impacts.clientWarned')}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Formulářové prvky */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 md:p-8 space-y-6 md:space-y-8">
            {/* Toggle switches */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  Zákazník odmítá sdělit další požadavky?
                </label>
                <div className="inline-flex rounded-full bg-gray-100 p-1">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="radio"
                      {...register('customerRefusesAdditional')}
                      checked={customerRefusesAdditional === false}
                      onChange={() => setValue('customerRefusesAdditional', false)}
                      className="sr-only peer"
                    />
                    <span className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                      customerRefusesAdditional === false
                        ? 'bg-white text-[#C6347B] border border-[#C6347B] shadow-sm'
                        : 'text-gray-600'
                    }`}>
                      Ne
                    </span>
                  </label>
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="radio"
                      {...register('customerRefusesAdditional')}
                      checked={customerRefusesAdditional === true}
                      onChange={() => setValue('customerRefusesAdditional', true)}
                      className="sr-only peer"
                    />
                    <span className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                      customerRefusesAdditional === true
                        ? 'bg-white text-[#C6347B] border border-[#C6347B] shadow-sm'
                        : 'text-gray-600'
                    }`}>
                      Ano
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  Zákazník má vedle této pojistné smlouvy uzavřenou další se stejným krytím
                </label>
                <div className="inline-flex rounded-full bg-gray-100 p-1">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="radio"
                      {...register('hasOtherContract')}
                      checked={hasOtherContract === false}
                      onChange={() => setValue('hasOtherContract', false)}
                      className="sr-only peer"
                    />
                    <span className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                      hasOtherContract === false
                        ? 'bg-white text-[#C6347B] border border-[#C6347B] shadow-sm'
                        : 'text-gray-600'
                    }`}>
                      Ne
                    </span>
                  </label>
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="radio"
                      {...register('hasOtherContract')}
                      checked={hasOtherContract === true}
                      onChange={() => setValue('hasOtherContract', true)}
                      className="sr-only peer"
                    />
                    <span className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                      hasOtherContract === true
                        ? 'bg-white text-[#C6347B] border border-[#C6347B] shadow-sm'
                        : 'text-gray-600'
                    }`}>
                      Ano
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Checkbox */}
            <Checkbox
              label="Zákazník ani Zprostředkovatel si nejsou vědomí žádných nesrovnalostí mezi požadavky Zákazníka a nabízeným pojištěním."
              register={register('noDiscrepancies')}
            />

            {/* Místo sjednání */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Místo sjednání
              </label>
              <Input
                register={register('contractLocation')}
                placeholder="Např. Praha"
                className="max-w-md w-full"
              />
            </div>

            {/* Druh smlouvy */}
            <div>
              <RadioGroup
                label="Druh smlouvy"
                name="contractType"
                register={register('contractType')}
                options={[
                  { value: 'new', label: 'Nová smlouva' },
                  { value: 'replacement', label: 'Náhrada stávající' },
                ]}
                defaultValue="new"
                horizontal={true}
                control={form.control}
              />
            </div>

            {/* Způsob sjednání */}
            <div>
              <RadioGroup
                label="Způsob sjednání"
                name="contractMethod"
                register={register('contractMethod')}
                options={[
                  { value: 'signature', label: 'Podpisem' },
                  { value: 'payment', label: 'Zaplacením' },
                  { value: 'digital', label: 'Digitálním podpisem' },
                ]}
                defaultValue="signature"
                horizontal={true}
                control={form.control}
              />
            </div>

            {/* Upozornění na splatnost */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Upozornění na blížící se datum splatnosti prvního pojistného
              </label>
              <div className="inline-flex flex-wrap gap-2 rounded-full bg-gray-100 px-1.5 py-1.5">
                <label className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs md:text-sm cursor-pointer transition-all border ${
                  paymentReminderAgent
                    ? 'bg-white border-[#A020F0] text-[#A020F0] font-semibold shadow-sm'
                    : 'border-transparent text-gray-700 hover:bg-white/50'
                }`}>
                  <input
                    type="checkbox"
                    {...register('paymentReminder.agent')}
                    className="sr-only"
                    checked={!!paymentReminderAgent}
                  />
                  <span>Sjednatel</span>
                </label>
                <label className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs md:text-sm cursor-pointer transition-all border ${
                  paymentReminderCustomer
                    ? 'bg-white border-[#A020F0] text-[#A020F0] font-semibold shadow-sm'
                    : 'border-transparent text-gray-700 hover:bg-white/50'
                }`}>
                  <input
                    type="checkbox"
                    {...register('paymentReminder.customer')}
                    className="sr-only"
                    checked={!!paymentReminderCustomer}
                  />
                  <span>Zákazník</span>
                </label>
              </div>
            </div>

            {/* Způsob první platby */}
            <div>
              <RadioGroup
                label="Způsob první platby"
                name="firstPaymentMethod"
                register={register('firstPaymentMethod')}
                options={[
                  { value: 'gateway', label: 'Platební brána' },
                  { value: 'transfer', label: 'Převodem z účtu' },
                ]}
                defaultValue="gateway"
                horizontal={true}
                control={form.control}
              />
            </div>

            {/* Smlouva je sjednána */}
            <div>
              <RadioGroup
                label="Smlouva je sjednána"
                name="contractSigned"
                register={register('contractSigned')}
                options={[
                  { value: 'inPerson', label: 'Osobně' },
                  { value: 'remote', label: 'Na dálku' },
                ]}
                defaultValue="inPerson"
                horizontal={true}
                control={form.control}
              />
            </div>
          </div>

          {/* Footer tlačítko */}
          <div className="flex justify-end">
            <PrimaryButton type="submit" className="px-8 py-3 text-base">
              Sjednat pojištění
            </PrimaryButton>
          </div>
        </form>
      </main>
    </div>
  );
};

