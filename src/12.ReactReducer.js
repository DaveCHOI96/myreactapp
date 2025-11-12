//12.ReactReducer.js
//상태를 별도로 관리
import { useReducer } from "react";

export default function ReactReducer() {
    //useReducer 훅 사용
    //count : 상태변수
    //dispatcher : 명령(action)  분배자
    //reducer : 상태처리함수
    //0 : 상태변수의 기본값
    const [count, dispatcher] = useReducer(reducer, 0);

    function decrement() {dispatcher('decrement');};
    function increment() {dispatcher('increment');};
    function initialize() {dispatcher('initialize');};

    return (
        <div>
            <p>
                <button value='-' onClick={decrement}>감소</button>&nbsp;
                <button value='0' onClick={initialize}>초기화</button>&nbsp;
                <button value='+' onClick={increment}>증가</button>&nbsp;
                <span>{count}</span>
            </p>
        </div>
    );
}

//reducer는 상태변수와 명령을 전달 받아서
//명령에 따라서 상태변수의 값을 변경시킴 > 상태변수에 해당하는 UI가 자동 갱신
function reducer(count, action) {
    switch (action) {
        case 'decrement':
            return count -1;
        case 'initialize':
            return 0;
        case 'increment':
            return count +1;
    }
}