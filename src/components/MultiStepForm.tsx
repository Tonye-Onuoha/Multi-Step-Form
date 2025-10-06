import MobileStepHighlighter from "./MobileStepHighlighter";
import MobileFormFooter from "./MobileFormFooter";
// import PersonalInfo from "./PersonalInfo";
import PlanSelector from "./PlanSelector";

function MultiStepForm() {
    return (
        <div className="multi-step-form">
            <MobileStepHighlighter />
            <div className="background-container">
                <div className="background"></div>
                <PlanSelector />
            </div>
            <MobileFormFooter stepNumber={1} />
        </div>
    );
}

export default MultiStepForm;
