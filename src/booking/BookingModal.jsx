import { useState } from "react";
import BookingForm from "./BookingForm";
import PaymentStep from "./PaymentStep";
import SuccessStep from "./SuccessStep";


export default function BookingModal({ room, onClose }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({});

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        {step === 1 && (
          <BookingForm
            form={form}
            setForm={setForm}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <PaymentStep
            room={room}
            onBack={() => setStep(1)}
            onSuccess={() => setStep(3)}
          />
        )}
        {step === 3 && <SuccessStep room={room} onClose={onClose} />}
      </div>
    </div>
  );
}