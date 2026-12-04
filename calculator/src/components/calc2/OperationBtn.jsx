import { Actions } from "./Calculator";

export default function OperationBtn({ operation, dispatch }) {
  return (
    <button
      onClick={() => dispatch({ type: Actions.OPERATION, payload: operation })}
    >
      {operation}
    </button>
  );
}
