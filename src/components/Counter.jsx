import useCounterStore from "../store/counterStore";

const Counter = () => {
  const { count, increase, decrease } = useCounterStore();

  return (
    <div>
      <h2>카운터: {count}</h2>
      <button onClick={increase}>증가</button>
      <button onClick={decrease}>감소</button>
    </div>
  );
};

export default Counter;
