"use client";

import { Button } from "../ui/button";
import { DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";

interface Props {
    title: string;
    description?: string | React.ReactNode[];
    children?: React.ReactNode;
}

export default function InfoDialog({title, description, children}: Props) {
    return(
        <>
            <DialogHeader>
                <DialogTitle>
                    {title}
                </DialogTitle>
                {description && (
                    <DialogDescription style={{whiteSpace: "pre-line"}}>
                        {description}
                    </DialogDescription>
                )}
            </DialogHeader>
            {children}
            <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="outline">
                        Cancel
                    </Button>
                </DialogClose>
            </DialogFooter>
        </>
    );
}