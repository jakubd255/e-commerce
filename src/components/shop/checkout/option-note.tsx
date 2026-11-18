export default function OptionNote({children}: {children: React.ReactNode}) {
    return(
        <p className="mt-3 rounded-md border bg-muted/50 p-4 text-sm">
            {children}
        </p>
    );
}