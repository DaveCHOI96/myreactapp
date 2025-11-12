//5.StringOperator.js

export default function StringOperator(props) {
    return(
        <input type='text' onKeyUp={props.onChangeMode} />
    );
}