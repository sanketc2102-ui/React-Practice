import { Actions } from "./Calculator";

export default function DigitBtn({ digit, dispatch }) {
  return (
    <button
      onClick={() => dispatch({ type: Actions.ADD_DIGIT, payload: digit })}
    >
      {" "}
      {digit}{" "}
    </button>
  );
}
