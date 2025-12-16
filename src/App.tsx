import React, { useState } from 'react';
import { VehicleInsuranceBasicDataPage } from './pages/VehicleInsuranceBasicDataPage';
import { VehicleInsuranceAdditionalPage } from './pages/VehicleInsuranceAdditionalPage';
import { VehicleInsuranceCalculationPage } from './pages/VehicleInsuranceCalculationPage';
import { VehicleInsuranceSummaryPage } from './pages/VehicleInsuranceSummaryPage';
import './styles/globals.css';

function App() {
  const [currentStep, setCurrentStep] = useState<number>(1);

  const handleStepChange = (step: number) => {
    setCurrentStep(step);
  };

  return (
    <>
      {currentStep === 1 && (
        <VehicleInsuranceBasicDataPage onStepChange={handleStepChange} />
      )}
      {currentStep === 2 && (
        <VehicleInsuranceAdditionalPage onStepChange={handleStepChange} />
      )}
      {currentStep === 3 && (
        <VehicleInsuranceCalculationPage onStepChange={handleStepChange} />
      )}
      {currentStep === 4 && (
        <VehicleInsuranceSummaryPage onStepChange={handleStepChange} />
      )}
    </>
  );
}

export default App;

