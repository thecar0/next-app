type CreateUserProps = {
    username:string;
    email:string;
    onChange: (e:React.ChangeEvent<HTMLInputElement>) => void;
    onCreate: () => void;
}
export default function CreateUser({username, email, onChange, onCreate}:CreateUserProps){
    return(
        <div>
            <hr className="my-6 border-gray-300" />
            
            <input className="border border-gray-300 p-2 mb-2"
            type="text"
            name="username"
            value={username}
            placeholder="username..."
            onChange={onChange}
            />
            
            <input className="border border-gray-300 p-2"
            type="text"
            name="email"
            value={email}
            placeholder="email..."
            onChange={onChange}
            />

            <button className="px-2 py-1 ml-3 text-sm bg-purple-200 text-white rounded hover:bg-purple-500"
            onClick={onCreate}>
                create
            </button>
        </div>
    )
}