import Counter from "./components/Counter";
import LoginPanel from "./components/LoginPanel";

const App = () => {
  return (
    <div className="bg-red-100 min-h-screen flex justify-center items-center">
      <LoginPanel />
      <Counter />
    </div>
  );
};

export default App;
