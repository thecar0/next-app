// type, interface
interface HelloPropsType{
    name: string;
    age: number;
}
export default function HelloProps({name, age}:HelloPropsType){
    return(
        <div>
            HelloProps.tsx Area props / {name} ({age})
        </div>
    )
}