type StepHighlighterProps = {
    currentStep: number
}

function StepHighlighter(props: StepHighlighterProps) {
    return (
        <>
            <div className="stephighlighter-mobile">
                <div className="steps-container">
                    <div className={props.currentStep === 1 ? "step highlighted-step" : "step"}>1</div>
                    <div className={props.currentStep === 2 ? "step highlighted-step" : "step"}>2</div>
                    <div className={props.currentStep === 3 ? "step highlighted-step" : "step"}>3</div>
                    <div className={props.currentStep === 4 ? "step highlighted-step" : "step"}>4</div>
                </div>
            </div>
            <div className="stephighlighter-desktop">
                <div className="step-container">
                    <div className={props.currentStep === 1 ? "step highlighted-step" : "step"}>1</div>
                    <div className="step-details">
                        <p>STEP 1</p>
                        <p>YOUR INFO</p>
                    </div>
                </div>
                <div className="step-container">
                    <div className={props.currentStep === 2 ? "step highlighted-step" : "step"}>2</div>
                    <div className="step-details">
                        <p>STEP 2</p>
                        <p>SELECT PLAN</p>
                    </div>
                </div>
                <div className="step-container">
                    <div className={props.currentStep === 3 ? "step highlighted-step" : "step"}>3</div>
                    <div className="step-details">
                        <p>STEP 3</p>
                        <p>ADD-ONS</p>
                    </div>
                </div>
                <div className="step-container">
                    <div className={props.currentStep === 4 ? "step highlighted-step" : "step"}>4</div>
                    <div className="step-details">
                        <p>STEP 4</p>
                        <p>SUMMARY</p>
                    </div>
                </div>
            </div>
        </>

    );
}

export default StepHighlighter;
