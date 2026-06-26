
interface PropField{
    message: string;
    className?: string;
}

export default function ErrorMessage({message , className= ""}: PropField){

    return (
        <p className={`${className} 
         border border-[rgb(245,198,203)] 
        bg-[rgb(248,215,218)] text-[rgb(114,28,36)] 
        py-3 px-4 rounded-lg text-[12px]`}>
        {message}
        </p>
    )
}