export function AsyncFetch({todos}){
    return <>
        {
            todos?.map((todo)=>{
                return <>
                    <p>{todo.id}</p>
                    <p>{todo.todo}</p>
                    <p>{todo.completed}</p>
                    <p>{todo.userId}</p>
                </>
            })
        }
    </>
}