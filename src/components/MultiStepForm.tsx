import MobileStepHighlighter from "./MobileStepHighlighter";
import MobileFormFooter from "./MobileFormFooter";
// import PersonalInfo from "./PersonalInfo";
// import PlanSelector from "./PlanSelector";
// import AddOns from "./AddOns";
import Confirmation from "./Confirmation";

function MultiStepForm() {
    return (
        <div className="multi-step-form">
            <MobileStepHighlighter />
            <div className="background-container">
                <div className="background"></div>
                <Confirmation />
            </div>
            <MobileFormFooter stepNumber={2} />
        </div>
    );
}

export default MultiStepForm;
