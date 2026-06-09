export default function Start(){
    // 내부 변수 사용
    const name = "홍길동";

    const style ={
        fontSize: 20,
        color:'white',
        backgroundColor:'black'
    }

    return(
        <div>
            <h2 style={style}>Start.tsx Area {name} Hello</h2>
        </div>
    )
}