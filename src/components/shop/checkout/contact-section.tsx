"use client";

import { TextField } from "@/components/kit/form/fields";
import Section from "@/components/kit/section";
import { useSession } from "@/components/providers/session-provider";
import { useFormValues } from "@/lib/hooks/use-form-values";
import { FieldErrors } from "@/lib/validation/checkout";

interface Props {
    errors?: FieldErrors;
}

export default function ContactSection({errors}: Props) {
    const {user} = useSession();
    const {bind} = useFormValues({email: user?.email ?? ""});

    return(
        <Section title="Contact">
            <TextField 
                label="E-mail" 
                {...bind("email")}
                errors={errors?.email}
            />
        </Section>
    );
}