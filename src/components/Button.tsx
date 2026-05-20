type ButtonProps = {
  text: string;
  eventOnClick: () => void;
};

function Button({ text, eventOnClick }: ButtonProps) {
  return (
    <button className="btn btn-primary" onClick={eventOnClick}>
      {text}
    </button>
  );
}

export default Button;