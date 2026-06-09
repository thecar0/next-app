"use client"
import Counter from "./components/Counter";
import Counter2 from "./components/Counter2";
import Hello from "./components/Hello";
import HelloProps from "./components/HelloProps";
import InputSample from "./components/inputSample";
import InputSample2 from "./components/inputSample2";
import Start from "./components/Start";
import UserList from "./components/user/UserList";
import UserList2 from "./components/user/UserList2";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center bg-white dark:bg-black sm:items-start">
        <h1 className="text-3xl font-bold">Hello Next.js</h1>
       
        <Hello />

        <Start />

        <Counter />

        <Counter2 num={100} />

        <HelloProps name={"홍길동"} age={20} />

        <InputSample />

        <InputSample2 />

        <UserList />

        <UserList2 />

      </main>
    </div>
  );
}
