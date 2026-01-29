import { useState } from "react";
import StepHighlighter from "./StepHighlighter";
import FormFooter from "./FormFooter";
import PersonalInfo from "./PersonalInfo";
import PlanSelector from "./PlanSelector";
import AddOns from "./AddOns";
import Confirmation from "./Confirmation";
import Success from "./Success";
import validateData from "../helpers";

function MultiStepForm() {
    const [step, setStep] = useState(1);
    const [selectedPlan, setSelectedPlan] = useState<string>("Arcade");
    const [isChecked, setIsChecked] = useState<boolean>(false);
    const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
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

    const handleSwitch = () => setIsChecked(!isChecked);

    const handleSelectPlan = (plan: string) => setSelectedPlan(plan);

    const handleSelectAddOns = (addOn: string) =>
        setSelectedAddOns([...selectedAddOns, addOn]);

    const handleRemoveAddOns = (addOn: string) => {
        const filteredAddOns = selectedAddOns.filter((item) => item !== addOn);
        setSelectedAddOns(filteredAddOns);
    };

    const handleChangePlan = () => setStep(2);

    const handleIncreaseStep = () => {
        if (step === 1) {
            const { formIsValid, errorsObject } = validateData(form);
            if (formIsValid) setStep(step + 1);
            else {
                const updatedForm = {
                    name: {
                        value: form.name.value,
                        errorMessage: errorsObject.name || "",
                    },
                    email: {
                        value: form.email.value,
                        errorMessage: errorsObject.email || "",
                    },
                    phoneNumber: {
                        value: form.phoneNumber.value,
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
                return (
                    <PersonalInfo form={form} onUpdateForm={handleFormUpdate} />
                );
            case 2:
                return (
                    <PlanSelector
                        selectedPlan={selectedPlan}
                        isChecked={isChecked}
                        onSelectPlan={handleSelectPlan}
                        onHandleSwitch={handleSwitch}
                    />
                );
            case 3:
                return (
                    <AddOns
                        selectedPlan={selectedPlan}
                        selectedAddOns={selectedAddOns}
                        isChecked={isChecked}
                        onSelectAddOn={handleSelectAddOns}
                        onRemoveAddOn={handleRemoveAddOns}
                    />
                );
            case 4:
                return (
                    <Confirmation
                        selectedPlan={selectedPlan}
                        selectedAddOns={selectedAddOns}
                        isChecked={isChecked}
                        onChangePlan={handleChangePlan}
                    />
                );
            case 5:
                return <Success />;
            default:
                return;
        }
    };

    return (
        <>
            <div className="multi-step-form__mobile">
                <StepHighlighter currentStep={step} />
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
                    <FormFooter
                        stepNumber={step}
                        onIncreaseStep={handleIncreaseStep}
                        onDecreaseStep={handleDecreaseStep}
                    />
                )}
            </div>
            <div className="multi-step-form__desktop">
                <StepHighlighter currentStep={step} />
                <div className="container">
                    {handleStepContent(step)}
                    {step !== 5 && (
                    <FormFooter
                        stepNumber={step}
                        onIncreaseStep={handleIncreaseStep}
                        onDecreaseStep={handleDecreaseStep}
                    />
                )}
                </div>
            </div>
        </>
    );
}

export default MultiStepForm;
