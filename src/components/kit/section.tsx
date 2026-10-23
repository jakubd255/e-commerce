interface Props {
    title: string; 
    children: React.ReactNode;
}

export default function Section({title, children}: Props) {
    return(
        <section className="flex flex-col gap-3">
            <h2 className="text-xl font-bold">
                {title}
            </h2>
            {children}
        </section>
    );
}