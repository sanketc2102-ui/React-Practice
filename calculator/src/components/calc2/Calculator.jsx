import { useReducer } from "react";
import DigitBtn from "./DigitBtn";
import OperationBtn from "./OperationBtn";

export const Actions = {
  ADD_DIGIT: "add_digit",
  DELETE_DIGIT: "delete_digit",
  EVALUATE: "evaluate",
  OPERATION: "operation",
  RESET: "reset",
};

const initialState = {
  currentOperand: null,
  previousOperand: null,
  operation: null,
};

function reducer(state, { type, payload }) {
  switch (type) {
    case Actions.ADD_DIGIT:
      if (payload === "." && state.currentOperand?.includes(".")) return state;

      return {
        ...state,
        currentOperand: `${state.currentOperand || ""}${payload}`,
      };
    case Actions.OPERATION:
      return {
        ...state,
        previousOperand: state.currentOperand,
        operation: payload,
        currentOperand: null,
      };
    case Actions.DELETE_DIGIT:
      return {
        ...state,
        currentOperand: state.currentOperand.slice(0, -1),
      };
    case Actions.EVALUATE:
      return {
        ...state,
        currentOperand: evaluate(state),
        previousOperand: null,
        operation: null,
      };
    case Actions.RESET:
      return {
        currentOperand: null,
        previousOperand: null,
        operation: null,
      };
  }
}

function evaluate({ currentOperand, previousOperand, operation }) {
  const prev = +previousOperand;
  const curr = +currentOperand;

  if (isNaN(prev) || isNaN(curr)) return;

  let result;

  switch (operation) {
    case "+":
      result = prev + curr;
      break;
    case "-":
      result = prev - curr;
      break;
    case "*":
      result = prev * curr;
      break;
    case "/":
      result = prev / curr;
      break;
  }

  return result.toString();
}

export default function Calculator() {
  const [{ currentOperand, previousOperand, operation }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  return (
    <div className="calc">
      <div className="ouputs">
        <div className="previous">
          {previousOperand} {operation}
        </div>
        <div className="current">{currentOperand}</div>
      </div>

      <button
        className="span-two"
        onClick={() => dispatch({ type: Actions.RESET })}
      >
        AC
      </button>
      <button onClick={() => dispatch({ type: Actions.DELETE_DIGIT })}>
        Del
      </button>
      <OperationBtn operation={"/"} dispatch={dispatch} />

      <DigitBtn digit={"1"} dispatch={dispatch} />
      <DigitBtn digit={"2"} dispatch={dispatch} />
      <DigitBtn digit={"3"} dispatch={dispatch} />
      <OperationBtn operation={"*"} dispatch={dispatch} />

      <DigitBtn digit={"4"} dispatch={dispatch} />
      <DigitBtn digit={"5"} dispatch={dispatch} />
      <DigitBtn digit={"6"} dispatch={dispatch} />
      <OperationBtn operation={"+"} dispatch={dispatch} />

      <DigitBtn digit={"7"} dispatch={dispatch} />
      <DigitBtn digit={"8"} dispatch={dispatch} />
      <DigitBtn digit={"9"} dispatch={dispatch} />
      <OperationBtn operation={"-"} dispatch={dispatch} />

      <DigitBtn digit={"."} dispatch={dispatch} />
      <DigitBtn digit={"0"} dispatch={dispatch} />
      <button
        className="span-two"
        onClick={() => dispatch({ type: Actions.EVALUATE })}
      >
        =
      </button>
    </div>
  );
}
