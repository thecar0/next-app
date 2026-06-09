import { userType } from "@/app/type/user"
import User from "./User"

type userProps = {
    users: userType[];
    onRemove:(id:number)=>void;
    onToggle:()=>void;
}

export default function UserList1({users, onRemove, onToggle}:userProps){
    return(
        <div>
            <hr className="my-6 border-gray-300" />
            {
                users.map(user => (
                    <User user={user} key={user.id} onRemove={onRemove} onToggle={onToggle}/>
                ))
            }
        </div>
    )
}