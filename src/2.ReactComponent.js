//1. 함수문법 Component(권장)
export default function ReactComponent() {
    const message = 'Function문법 Component';
    //{} : Expression(표현식), 변수값, 연산식...
    return(
        <h1>{message}</h1>
    );
}

//2. 클래스문법 Component
// import { Component } from "react";
// export default class ReactComponent extends Component {
//     render() {
//         const message = 'Class문법 Component';
//         //{} : Expression(표현식), 변수값, 연산식...
//         return(
//             <h1>{message}</h1>
//         );
//     }
// }

