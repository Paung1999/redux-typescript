'use client'
import type { Metadata } from "next";
import { Counter } from "./components/counter/Counter";
import Greet from './components/Greet';
import TodoWithReducer from "@/app/components/TodoWithReducer";
import FormDemo from "@/app/components/form/FormDemo";
import TodoList from "@/app/components/todo/TodoList";
import TodoCount from "@/app/components/todo/TodoCount";
import UserList from "@/app/components/user/UserList";

export default function IndexPage() {
  return (
      <div>
          {/*<Greet message={'Hello WOrld!'} /> */}
        {/*<TodoWithReducer/>*/}
        {/*  <FormDemo/>*/}
          <UserList />
          <TodoCount/>
          <TodoList />
      </div>
  );
}


