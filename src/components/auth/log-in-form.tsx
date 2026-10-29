"use client";

import { useActionState } from "react";
import logInAction from "@/actions/auth/log-in";
import FormSubmitButton from "../kit/form/form-submit-button";
import { FieldGroup, Form } from "../kit/form/form";
import { PasswordField, TextField } from "../kit/form/fields";


export default function LogInForm({redirectTo}: {redirectTo?: string}) {
    const [state, action, pending] = useActionState(logInAction, undefined);
    
    return(
        <Form action={action}>
            <FieldGroup>
                <TextField 
                    label="E-mail" 
                    type="email" 
                    name="email" 
                    defaultValue={state?.email} 
                    errors={state?.errors?.email}
                />
                <PasswordField
                    label="Password"
                    name="password"
                    errors={state?.errors?.password}
                    forgotPassword
                />
                <input 
                    type="hidden" 
                    name="redirectTo" 
                    value={redirectTo ?? "/"} 
                    hidden
                />
            </FieldGroup>
            <FormSubmitButton pending={pending}>
                Log in
            </FormSubmitButton>
        </Form>
    );
}