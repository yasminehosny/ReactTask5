import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "../redux/counterSlice";

export default function Counter() {
  const count = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  return (
    <div className="container text-center mt-5">
    

      <button
        className="btn btn-success me-2 "
        onClick={() => dispatch(increment())}
      >
        +
      </button>
  <span className="fs-4 mx-3">{count}</span>
      <button
        className="btn btn-danger me-2"
        onClick={() => dispatch(decrement())}
      >
        -
      </button>

      
    </div>
  );
}