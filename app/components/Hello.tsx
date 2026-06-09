export default function Hello(){
    // jsx => react의 확장자(HTML+js를 혼용하는 문법)
    // jsx + typeScript => tsx / ts (타입정의)
    // typeScript => js 에서 타입을 확인하는 문법 추가(컴파일) 미리 타입을 정함.
    return(
        <div>
            hello.tsx Area
        </div>
    )
}

/* ver 2 
function Hello(){
    return(
        <div></div>
    )
}
export default Hello; */

/* ver 3
const Hello2 =()=>{
    return
}
export default Hello2; */