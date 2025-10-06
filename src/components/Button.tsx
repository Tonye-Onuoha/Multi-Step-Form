type ButtonProps = {
    children: string;
    nextButton?: boolean;
    hidden?: boolean;
}

function Button(props: ButtonProps) {
    const buttonClass = props.nextButton ? "steps-button next-button" : props.hidden ? "steps-button hidden-button" : "steps-button back-button";
    return <button className={buttonClass}>{props.children}</button>;
}

export default Button;
