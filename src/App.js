// import Hello from "./1.Hello";
// import ReactComponent from "./2.ReactComponent";
// import ReactProps from "./3.ReactProps";
// import ReactEvents from "./4.ReactEvent";
// import StringReader from "./5.StringReader";
// import NumberCounter from "./6.NumberCounter";
// import ReactUseState from "./7.ReactUseState";
// import ReactContextAPI from "./11.ReactContextAPI";
import ReactReducer from "./12.ReactReducer";

function App() {
  //리턴하는 컴포넌트는 반드시 하나여야 한다.
  //<> </> : empty component, 자식 컴포넌트들을 하나로 묶기위한 빈 상위 컴포넌트 
  return (
    <>
  <ReactReducer/>
  </>
  );
}

export default App;
