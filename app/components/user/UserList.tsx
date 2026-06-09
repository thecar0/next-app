import { useState } from "react";

type UserType = {
    id: number;
    username: string;
    email: string;
}

type UserProps = {
    user : UserType
}

function User({user}:UserProps){
    const {id,username, email} = user;
    return(
        <div>
            <div>{id}. {username} / {email}</div>
        </div>
    )
}
export default function UserList(){
    const [users, setUsers] = useState([
        {
            id: 1,
            username: 'Hong',
            email: 'publicHong@naver.com',
        },
        {
            id: 2,
            username: 'Kim',
            email: 'Kimpublic@naver.com',
        },
        {
            id: 3,
            username: 'Lee',
            email: 'LeeTest@gmail.com',
        }
    ]);

    return(
        <div>
            {
                users.map((user, index) => (
                    <User user={user} key={index} />
                ))
            }
        </div>
    )
}