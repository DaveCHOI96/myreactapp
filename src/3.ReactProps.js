export default function ReactProps() {
    const greeting = 'Hello React!';
    const menuArr = ['Javascript', 'Typescript', 'React'];
    const menuObj = {
        '1' : 'Javascript',
        '2' : 'Typescript',
        '3' : 'React'
    };
    return(
        <>
            <h1>{greeting}</h1>
            <Article title='제목' content='내용' />
            <Menus content={menuArr} />
            <Menus2 content={menuObj} />
            <p>{1+2+3}</p>
            <p>{'123'.length}</p>
            <p>{(function() {return 100;})()}</p>
        </>
    );
}

//props : 상위 컴포넌트인 ReactProps의 프라퍼티에 접근하기 위해 전달받음
function Article(props) {
    return(
        <article>{props.title} : {props.content}</article>
    );
}

//props로 배열 전달 받음
function Menus(props) {
    return(
        <ul>
            <li key='1'>{props.content[0]}</li>
            <li key='2'>{props.content[1]}</li>
            <li key='3'>{props.content[2]}</li>
        </ul>
    );
}

//props로 객체 전달 받음
function Menus2(props) {
    return(
        <ul>
            <li key='1'>{props.content['1']}</li>
            <li key='2'>{props.content['2']}</li>
            <li key='3'>{props.content['3']}</li>
        </ul>
    );
}