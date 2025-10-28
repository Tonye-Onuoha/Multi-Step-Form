import { useState } from "react";
import MobileStepHighlighter from "./MobileStepHighlighter";
import MobileFormFooter from "./MobileFormFooter";
import PersonalInfo from "./PersonalInfo";
import PlanSelector from "./PlanSelector";
import AddOns from "./AddOns";
import Confirmation from "./Confirmation";
import Success from "./Success";
import validateData from "../helpers";

function MultiStepForm() {
    const [step, setStep] = useState(1);
    const [selectedPlan, setSelectedPlan] = useState<string>("Arcade");
    const [period, setPeriod] = useState<string>("Monthly");
    const [form, setForm] = useState({
        name: { value: "", errorMessage: "" },
        email: { value: "", errorMessage: "" },
        phoneNumber: { value: "", errorMessage: "" },
    });

    const handleFormUpdate = (key: string, inputValue: string) => {
        const updatedForm = {
            ...form,
            [key]: { value: inputValue, isValid: false, errorMessage: "" },
        };
        setForm(updatedForm);
    };

    const handleChangePlan = (plan: string) => setSelectedPlan(plan);

    const handleChangePeriod = (period: string) => setPeriod(period);

    const handleIncreaseStep = () => {
        if (step === 1) {
            const { formIsValid, errorsObject } = validateData(form);
            if (formIsValid) setStep(step + 1);
            else {
                const updatedForm = {
                    name: {
                        value: form.name.value,
                        isValid: !("name" in errorsObject),
                        errorMessage: errorsObject.name || "",
                    },
                    email: {
                        value: form.email.value,
                        isValid: !("email" in errorsObject),
                        errorMessage: errorsObject.email || "",
                    },
                    phoneNumber: {
                        value: form.phoneNumber.value,
                        isValid: !("phoneNumber" in errorsObject),
                        errorMessage: errorsObject.phoneNumber || "",
                    },
                };
                setForm(updatedForm);
            }
        } else {
            setStep(step + 1);
        }
    };

    const handleDecreaseStep = () => setStep(step - 1);

    const handleStepContent = (stepNumber: number) => {
        switch (stepNumber) {
            case 1:
                return <PersonalInfo form={form} onUpdate={handleFormUpdate} />;
            case 2:
                return <PlanSelector onChangePlan={handleChangePlan} onChangePeriod={handleChangePeriod} />;
            case 3:
                return <AddOns selectedPlan={selectedPlan} period={period} />;
            case 4:
                return <Confirmation selectedPlan={selectedPlan} period={period} />;
            case 5:
                return <Success />;
            default:
                return;
        }
    };

    return (
        <div className="multi-step-form">
            <MobileStepHighlighter currentStep={step} />
            <div
                className={
                    step !== 5
                        ? "background-container"
                        : "background-container stretched"
                }
            >
                {handleStepContent(step)}
            </div>
            {step !== 5 && (
                <MobileFormFooter
                    stepNumber={step}
                    onIncreaseStep={handleIncreaseStep}
                    onDecreaseStep={handleDecreaseStep}
                />
            )}
        </div>
    );
}

export default MultiStepForm;
