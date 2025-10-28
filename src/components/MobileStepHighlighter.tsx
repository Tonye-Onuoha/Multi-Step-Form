type StepHighlighterProps = {
    currentStep: number
}

function MobileStepHighlighter(props: StepHighlighterProps) {
    return (
        <div className="stephighlighter-mobile">
            <div className="steps-container">
                <div className={props.currentStep === 1 ? "step highlighted-step" : "step"}>1</div>
                <div className={props.currentStep === 2 ? "step highlighted-step" : "step"}>2</div>
                <div className={props.currentStep === 3 ? "step highlighted-step" : "step"}>3</div>
                <div className={props.currentStep === 4 ? "step highlighted-step" : "step"}>4</div>
            </div>
        </div>
    );
}

export default MobileStepHighlighter;
