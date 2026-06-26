
interface PropsT{
    className?: string;
    message: string;    
}

export default function ErrorField({className="" , message}: PropsT){

    return (
        <div className={className}>
            <div className="text-[red] text-[13px]">{message}</div>
        </div>
    )
}