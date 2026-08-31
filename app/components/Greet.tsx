interface GreetProp{
    message: string;
}

export default function Greet({message}: GreetProp){
    return (
        <div>
            {message.toUpperCase()}
        </div>
    )
}