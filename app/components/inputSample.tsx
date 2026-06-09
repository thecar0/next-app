import React, { useState } from "react";

export default function InputSample(){

    // input값이 변경되면 input value 속성의 값이 업데이트 되야함.
    // useState관리
    const [text, setText] = useState<string>(''); // 문자타입 초기 설정값 빈값

    // e : event발생하는 대상의 객체, target 객체 (element)
    // React.ChangeEvent<대상 element>
    const onChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
        // name = key , value = value
        setText(e.target.value);
    }
    return(
        <div className="m-5">
            <input className="border border-gray-300 p-2"
            type="text" 
            name="text" 
            value={text} 
            onChange={onChange}
            />

            <button className="px-4 py-2 ml-3 bg-blue-500 text-white hover:bg-blue-700"
            onClick={()=>setText('')}>
                reset
            </button>
            <div className="mt-4">값 : {text}</div>
        </div>
    )
}